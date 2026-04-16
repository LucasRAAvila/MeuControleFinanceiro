'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getSavingsBoxes() {
  return await prisma.savingsBox.findMany({
    orderBy: { createdAt: 'asc' },
    include: {
      transactions: {
        orderBy: { date: 'desc' },
        take: 10
      }
    }
  });
}

export async function createSavingsBox(name: string, color: string, target?: number) {
  const box = await prisma.savingsBox.create({
    data: {
      name,
      color,
      target,
      balance: 0
    }
  });
  revalidatePath('/');
  revalidatePath('/caixinhas');
  return box;
}

export async function addSavingsTransaction(
  boxId: string, 
  amount: number, 
  type: 'DEPOSIT' | 'WITHDRAW', 
  accountId?: string, 
  description?: string
) {
  // 1. Criar a transação da caixinha
  const transaction = await prisma.$transaction(async (tx) => {
    const boxTrans = await tx.savingsBoxTransaction.create({
      data: {
        amount,
        type,
        description,
        savingsBoxId: boxId,
        accountId
      }
    });

    // 2. Atualizar saldo da caixinha
    const balanceChange = type === 'DEPOSIT' ? amount : -amount;
    await tx.savingsBox.update({
      where: { id: boxId },
      data: {
        balance: {
          increment: balanceChange
        }
      }
    });

    // 3. Se houver conta vinculada, atualizar o saldo da conta
    if (accountId) {
      const accountChange = type === 'DEPOSIT' ? -amount : amount;
      await tx.account.update({
        where: { id: accountId },
        data: {
          balance: {
            increment: accountChange
          }
        }
      });
    }

    return boxTrans;
  });

  revalidatePath('/');
  revalidatePath('/caixinhas');
  return transaction;
}

export async function deleteSavingsBox(id: string) {
  // As transações são deletadas automaticamente devido ao onDelete: Cascade no schema
  const deleted = await prisma.savingsBox.delete({
    where: { id }
  });
  revalidatePath('/');
  revalidatePath('/caixinhas');
  return deleted;
}
