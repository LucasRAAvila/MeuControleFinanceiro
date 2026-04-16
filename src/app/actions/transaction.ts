'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createTransaction(data: { amount: number; description: string; type: string; accountId: string; date?: Date; installments?: number; categoryId?: string }) {
  let finalCategoryId = data.categoryId;

  if (!finalCategoryId) {
    // --- Smart Logic: AI Auto Categorization ---
    const existingCategoriesObjs = await prisma.category.findMany({ select: { name: true } });
    const existingCategories = existingCategoriesObjs.map(c => c.name);

    const { categorizeTransaction } = await import('@/lib/ai');
    const suggestedCategory = await categorizeTransaction(
      data.description,
      data.amount,
      data.type,
      existingCategories
    );
    
    let categoryObj = await prisma.category.findFirst({ where: { name: suggestedCategory } });
    if (!categoryObj) {
      categoryObj = await prisma.category.findFirst({ where: { name: 'Outros' } });
      if (!categoryObj) {
        categoryObj = await prisma.category.create({ data: { name: 'Outros', color: '#6b7280' } });
      }
    }
    finalCategoryId = categoryObj?.id;
  }

  const installmentsCount = data.installments && data.installments > 0 ? data.installments : 1;
  const installmentAmount = installmentsCount > 1 ? data.amount / installmentsCount : data.amount;
  const baseDate = data.date || new Date();

  const createdTransactions = [];

  for (let i = 0; i < installmentsCount; i++) {
    const installmentDate = new Date(baseDate);
    installmentDate.setMonth(installmentDate.getMonth() + i);

    const descriptionSuffix = installmentsCount > 1 ? ` (${i + 1}/${installmentsCount})` : '';

    const transaction = await prisma.transaction.create({
      data: {
        amount: installmentAmount,
        description: `${data.description}${descriptionSuffix}`,
        type: data.type,
        accountId: data.accountId,
        categoryId: finalCategoryId,
        date: installmentDate,
      }
    });

    createdTransactions.push(transaction);
  }

  // Atualizar saldo da conta com o valor TOTAL para cartões ou apenas das prestações?
  // O padrão para saldo bancário é consumir o valor total de uma vez ou mês a mês?
  // Como o usuário quer controle mensal, vamos aplicar o valor TOTAL no patrimônio imediatamente para refletir o débito de longo prazo/limite do cartão.
  const account = await prisma.account.findUnique({ where: { id: data.accountId } });
  if (account) {
    const amountMod = data.type === 'INCOME' ? data.amount : -data.amount;
    await prisma.account.update({
      where: { id: data.accountId },
      data: { balance: account.balance + amountMod }
    });
  }

  revalidatePath('/');
  revalidatePath('/caixinhas');
  return createdTransactions[0];
}


export async function getDashboardMetrics(month?: number, year?: number) {
  let accounts = await prisma.account.findMany();
  
  if (accounts.length === 0) {
    let user = await prisma.user.findFirst();
    if (!user) {
      user = await prisma.user.create({ data: { email: 'demo@demo.com', name: 'User Demo' }});
    }
    await prisma.account.create({
      data: { name: 'Conta Principal', type: 'CHECKING', balance: 0, userId: user.id }
    });
    accounts = await prisma.account.findMany();
  }

  // Calculate date boundaries if month and year are provided
  const whereClause: any = {};
  if (month !== undefined && year !== undefined) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);
    whereClause.date = {
      gte: startDate,
      lt: endDate
    };
  }

  const transactions = await prisma.transaction.findMany({
    where: whereClause,
    orderBy: { date: 'desc' },
    include: { 
      category: {
        include: { parent: true }
      } 
    }
  });

  const totalIncome = transactions
    .filter(t => t.type === 'INCOME')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((acc, t) => acc + t.amount, 0);

  // Mapeamento de grupos de despesas
  const expenseMap: Record<string, { id: string; name: string; color: string; amount: number; limitPercentage: number }> = {};
  
  transactions.filter(t => t.type === 'EXPENSE').forEach(t => {
    let groupPrefix = 'Outros';
    let groupColor = '#6b7280';
    let groupId = 'other';
    let groupLimit = 0;

    if (t.category) {
      if (t.category.parent) {
        groupId = t.category.parent.id;
        groupPrefix = t.category.parent.name;
        groupColor = t.category.parent.color || groupColor;
        groupLimit = t.category.parent.limitPercentage || 0;
      } else {
        groupId = t.category.id;
        groupPrefix = t.category.name;
        groupColor = t.category.color || groupColor;
        groupLimit = t.category.limitPercentage || 0;
      }
    }

    if (!expenseMap[groupId]) {
      expenseMap[groupId] = { id: groupId, name: groupPrefix, color: groupColor, amount: 0, limitPercentage: groupLimit };
    }
    expenseMap[groupId].amount += t.amount;
  });

  const expensesByCategory = Object.values(expenseMap).sort((a, b) => b.amount - a.amount);

  const allAccounts = await prisma.account.findMany();
  const totalBalance = allAccounts.reduce((acc, a) => acc + a.balance, 0);

  // --- Savings Boxes Data ---
  const savingsBoxes = await prisma.savingsBox.findMany({
    orderBy: { createdAt: 'asc' }
  });
  const savingsTotalBalance = savingsBoxes.reduce((acc, b) => acc + b.balance, 0);

  return {
    totalBalance,
    totalIncome,
    totalExpense,
    expensesByCategory,
    transactions: transactions.slice(0, 10), // últimas 10 transações do período
    savingsTotalBalance,
    savingsBoxes
  };
}

export async function deleteTransaction(id: string) {
  const transaction = await prisma.transaction.findUnique({ where: { id } });
  if (!transaction) return null;

  // Reverter saldo
  const account = await prisma.account.findUnique({ where: { id: transaction.accountId } });
  if (account) {
    const amountMod = transaction.type === 'INCOME' ? -transaction.amount : transaction.amount;
    await prisma.account.update({
      where: { id: transaction.accountId },
      data: { balance: account.balance + amountMod }
    });
  }

  const deleted = await prisma.transaction.delete({ where: { id } });
  revalidatePath('/');
  revalidatePath('/caixinhas');
  return deleted;
}

export async function updateTransaction(id: string, data: { amount?: number; description?: string; date?: Date; categoryId?: string }) {
  const transaction = await prisma.transaction.findUnique({ where: { id } });
  if (!transaction) return null;

  // Se o valor ou tipo mudou, ajustar o saldo (simplificado para apenas valor por enquanto)
  if (data.amount !== undefined && data.amount !== transaction.amount) {
    const account = await prisma.account.findUnique({ where: { id: transaction.accountId } });
    if (account) {
      // Reverte o antigo
      const revertMod = transaction.type === 'INCOME' ? -transaction.amount : transaction.amount;
      // Aplica o novo
      const newMod = transaction.type === 'INCOME' ? data.amount : -data.amount;
      
      await prisma.account.update({
        where: { id: transaction.accountId },
        data: { balance: account.balance + revertMod + newMod }
      });
    }
  }

  const updated = await prisma.transaction.update({
    where: { id },
    data: {
      amount: data.amount !== undefined ? data.amount : undefined,
      description: data.description !== undefined ? data.description : undefined,
      date: data.date !== undefined ? data.date : undefined,
      categoryId: data.categoryId !== undefined ? (data.categoryId === '' ? null : data.categoryId) : undefined,
    }
  });

  revalidatePath('/');
  revalidatePath('/caixinhas');
  return updated;
}
