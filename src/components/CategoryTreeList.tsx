'use client';

import { useState } from 'react';
import { deleteCategory } from '@/app/actions/category';

function CategoryNode({ 
  category, 
  isChild = false, 
  onEdit 
}: { 
  category: any, 
  isChild?: boolean,
  onEdit: (cat: any) => void
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    let msg = isChild 
      ? `Excluir a subcategoria "${category.name}"?` 
      : `Excluir o grupo "${category.name}" vai EXCLUIR TODAS AS SUBCATEGORIAS DELE. Você tem certeza?`;
      
    if (confirm(msg)) {
      setIsDeleting(true);
      await deleteCategory(category.id);
    }
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: isChild ? '0.5rem 1rem' : '1rem',
      backgroundColor: isChild ? 'var(--background)' : 'var(--surface)',
      borderLeft: isChild ? `4px solid ${category.color || 'var(--primary)'}` : 'none',
      borderBottom: '1px solid var(--border)',
      marginLeft: isChild ? '1rem' : '0'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {!isChild && (
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: category.color || 'var(--primary)' }} />
        )}
        <span style={{ fontWeight: isChild ? 400 : 600 }}>{category.name}</span>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button 
          onClick={() => onEdit(category)}
          style={{ padding: '0.25rem', opacity: 0.7, cursor: 'pointer' }}
          title="Editar"
        >
          ✏️
        </button>
        <button 
          onClick={handleDelete}
          disabled={isDeleting}
          style={{ color: 'var(--danger)', opacity: isDeleting ? 0.5 : 1, padding: '0.25rem' }}
          title="Excluir"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default function CategoryTreeList({ 
  groups, 
  onEdit 
}: { 
  groups: any[], 
  onEdit: (cat: any) => void 
}) {
  if (groups.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
        <p style={{ color: 'var(--foreground-muted)' }}>Você ainda não criou nenhum grupo ou categoria.</p>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: '0', overflow: 'hidden', marginTop: '1rem' }}>
      {groups.map((g) => (
        <div key={g.id}>
          <CategoryNode category={g} onEdit={onEdit} />
          {g.children && g.children.map((child: any) => (
            <CategoryNode key={child.id} category={child} isChild={true} onEdit={onEdit} />
          ))}
        </div>
      ))}
    </div>
  );
}
