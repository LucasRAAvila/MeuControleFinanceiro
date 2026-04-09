'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createAccount(data: { name: string; type: string; balance: number }) {
  // Para fins do MVP, vamos criar uma conta sem usuário associado se não tivermos auth ainda,
  // ou criar um usuário "mock" caso não exista.
  
  let user = await prisma.user.findFirst();
  if (!user) {
    user = await prisma.user.create({
      data: { email: 'demo@demo.com', name: 'User Demo' }
    });
  }

  const account = await prisma.account.create({
    data: {
      ...data,
      userId: user.id
    }
  });

  revalidatePath('/');
  return account;
}

export async function getAccounts() {
  return prisma.account.findMany();
}

export async function updateAccount(id: string, data: { name: string; type: string; balance: number }) {
  const account = await prisma.account.update({
    where: { id },
    data
  });
  revalidatePath('/carteiras');
  revalidatePath('/');
  return account;
}

export async function deleteAccount(id: string) {
  // Option 1: Delete all related transactions first, or we can handle it carefully.
  // Actually, we must delete related transactions to avoid constraint failures.
  await prisma.transaction.deleteMany({
    where: { accountId: id }
  });

  const account = await prisma.account.delete({
    where: { id }
  });
  revalidatePath('/carteiras');
  revalidatePath('/');
  return account;
}
