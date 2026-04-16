'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

// Obtém as categorias em formato de árvore
export async function getCategoryTree() {
  const categories = await prisma.category.findMany({
    where: { parentId: null },
    include: {
      children: true
    }
  });
  return categories;
}

export async function createCategoryGroup(name: string, color: string, limitPercentage: number = 0) {
  const group = await prisma.category.create({
    data: { name, color, limitPercentage }
  });
  revalidatePath('/categorias');
  return group;
}

export async function createSubCategory(name: string, parentId: string, limitPercentage: number = 0) {
  // A subcategoria herda a cor do pai
  const parent = await prisma.category.findUnique({ where: { id: parentId } });
  
  const subCategory = await prisma.category.create({
    data: { 
      name, 
      color: parent?.color || '#cccccc',
      parentId,
      limitPercentage
    }
  });
  revalidatePath('/categorias');
  return subCategory;
}

export async function deleteCategory(id: string) {
  // O Prisma pode causar erro se houver transacoes associadas,
  // ou se houver filhos. Precisamos ser cuidadosos.
  // Vamos primeiro pegar os possiveis filhos.
  const children = await prisma.category.findMany({ where: { parentId: id } });
  
  // Limpar a referencia da categoria nas transacoes antes de excluir
  await prisma.transaction.updateMany({
    where: { categoryId: id },
    data: { categoryId: null }
  });

  for (const child of children) {
    await prisma.transaction.updateMany({
      where: { categoryId: child.id },
      data: { categoryId: null }
    });
    await prisma.category.delete({ where: { id: child.id } });
  }

  const deleted = await prisma.category.delete({ where: { id } });
  
  revalidatePath('/categorias');
  return deleted;
}

export async function updateCategory(id: string, data: { name?: string; color?: string; limitPercentage?: number }) {
  const updated = await prisma.category.update({
    where: { id },
    data: {
      name: data.name,
      color: data.color,
      limitPercentage: data.limitPercentage
    }
  });
  
  revalidatePath('/categorias');
  return updated;
}
