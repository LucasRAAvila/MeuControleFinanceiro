'use client';

import { useState } from 'react';
import CategoryForm from './CategoryForm';
import CategoryTreeList from './CategoryTreeList';

export default function CategoryManager({ groups }: { groups: any[] }) {
  const [editingCategory, setEditingCategory] = useState<any>(null);

  function handleEdit(category: any) {
    setEditingCategory(category);
    // Scroll to top to show form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleCancel() {
    setEditingCategory(null);
  }

  return (
    <>
      <CategoryForm 
        groups={groups} 
        editingCategory={editingCategory} 
        onCancel={handleCancel} 
      />

      <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginTop: '3rem', marginBottom: '1rem' }}>Sua Árvore de Custos</h2>
      <CategoryTreeList groups={groups} onEdit={handleEdit} />
    </>
  );
}
