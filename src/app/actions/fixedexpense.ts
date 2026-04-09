'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getFixedExpenses() {
  return prisma.fixedExpense.findMany({
    orderBy: { createdAt: 'desc' }
  });
}

export async function createFixedExpense(data: { 
  amount: number; 
  description: string; 
  type: string; 
  accountId: string; 
  startDate: Date; 
  monthsDuration: number;
}) {
  const existingCategoriesObjs = await prisma.category.findMany({ select: { name: true } });
  const existingCategories = existingCategoriesObjs.map(c => c.name);

  // Use AI to suggest a category
  const { categorizeTransaction } = await import('@/lib/ai');
  const suggestedCategory = await categorizeTransaction(
    data.description,
    data.amount,
    data.type,
    existingCategories
  );
  
  let categoryStr = await prisma.category.findFirst({ where: { name: suggestedCategory } });
  if (!categoryStr) {
    categoryStr = await prisma.category.findFirst({ where: { name: 'Outros' } });
    if (!categoryStr) {
      categoryStr = await prisma.category.create({ data: { name: 'Outros', color: '#6b7280' } });
    }
  }

  // Criar o contrato de despesa fixa
  const fixedExpense = await prisma.fixedExpense.create({
    data: {
      amount: data.amount,
      description: data.description,
      type: data.type,
      accountId: data.accountId,
      startDate: data.startDate,
      monthsDuration: data.monthsDuration
    }
  });

  // Pre-gerar todas as transacoes ate o fim da vigencia
  const createdTransactions = [];
  for (let i = 0; i < data.monthsDuration; i++) {
    const installmentDate = new Date(data.startDate);
    installmentDate.setMonth(installmentDate.getMonth() + i);

    const transaction = await prisma.transaction.create({
      data: {
        amount: data.amount, // Valor não dilui, é sempre o total na conta fixa!
        description: data.description,
        type: data.type,
        accountId: data.accountId,
        categoryId: categoryStr?.id,
        fixedExpenseId: fixedExpense.id,
        date: installmentDate,
      }
    });

    createdTransactions.push(transaction);
  }

  revalidatePath('/fixas');
  revalidatePath('/');
  return fixedExpense;
}

export async function deleteFixedExpense(id: string) {
  // O Prisma Schema tem onDelete: Cascade nas Transactions
  const deleted = await prisma.fixedExpense.delete({
    where: { id }
  });

  revalidatePath('/fixas');
  revalidatePath('/');
  
  return deleted;
}
