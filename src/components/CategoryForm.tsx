'use client';

import { useState, useEffect } from 'react';
import { createCategoryGroup, createSubCategory, updateCategory } from '@/app/actions/category';

export default function CategoryForm({ 
  groups, 
  editingCategory, 
  onCancel 
}: { 
  groups: any[], 
  editingCategory?: any, 
  onCancel?: () => void 
}) {
  const [isGroup, setIsGroup] = useState(true);
  const [name, setName] = useState('');
  const [parentId, setParentId] = useState('');
  const [color, setColor] = useState('#8b5cf6');
  const [limitPercentage, setLimitPercentage] = useState<number | ''>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingCategory) {
      setName(editingCategory.name);
      setLimitPercentage(editingCategory.limitPercentage || '');
      setIsGroup(!editingCategory.parentId);
      if (editingCategory.parentId) {
        setParentId(editingCategory.parentId);
      }
      if (editingCategory.color) {
        setColor(editingCategory.color);
      }
    } else {
      setName('');
      setLimitPercentage('');
      setIsGroup(true);
      if (groups.length > 0) setParentId(groups[0].id);
    }
  }, [editingCategory, groups]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;

    setIsSubmitting(true);
    try {
      const percentage = limitPercentage ? Number(limitPercentage) : 0;
      
      if (editingCategory) {
        await updateCategory(editingCategory.id, {
          name,
          color: isGroup ? color : undefined,
          limitPercentage: percentage
        });
        if (onCancel) onCancel();
      } else {
        if (isGroup) {
          await createCategoryGroup(name, color, percentage);
        } else {
          if (!parentId) return;
          await createSubCategory(name, parentId, percentage);
        }
        setName('');
        setLimitPercentage('');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="card animate-fade-in" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', border: editingCategory ? '2px solid var(--primary)' : '1px solid var(--border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {editingCategory ? (
            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>
              Editando: {editingCategory.name}
            </span>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setIsGroup(true)}
                style={{ fontWeight: isGroup ? 700 : 500, color: isGroup ? 'var(--primary)' : 'var(--foreground-muted)' }}
              >
                Criar Grupo
              </button>
              <button
                type="button"
                onClick={() => setIsGroup(false)}
                style={{ fontWeight: !isGroup ? 700 : 500, color: !isGroup ? 'var(--primary)' : 'var(--foreground-muted)' }}
              >
                Criar Subcategoria
              </button>
            </>
          )}
        </div>
        {editingCategory && (
          <button type="button" onClick={onCancel} style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)' }}>
            Cancelar Edição
          </button>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          placeholder={isGroup ? 'Nome do Grupo (Ex: Lazer)' : 'Nome da Sub (Ex: Restaurante)'} 
          value={name} 
          onChange={e => setName(e.target.value)}
          required
          style={{ flex: 1, minWidth: '200px', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        />
        
        {(isGroup || editingCategory?.parentId) ? (
          isGroup && (
            <input 
              type="color" 
              value={color} 
              onChange={e => setColor(e.target.value)}
              style={{ width: '50px', height: '46px', padding: '0', borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer' }}
              title="Cor do Grupo"
            />
          )
        ) : (
          <select 
            value={parentId} 
            onChange={e => setParentId(e.target.value)}
            required
            disabled={!!editingCategory}
            style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          >
            {groups.length === 0 && <option value="" disabled>Crie um Grupo primeiro</option>}
            {groups.map(g => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--background)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '0 0.75rem' }}>
          <input 
            type="number" 
            placeholder="Limite (%)"
            value={limitPercentage}
            onChange={e => setLimitPercentage(e.target.value === '' ? '' : Number(e.target.value))}
            min="0"
            max="100"
            step="0.1"
            style={{ width: '100px', padding: '0.75rem 0', border: 'none', background: 'transparent', color: 'var(--foreground)', outline: 'none' }}
            title="Limite em porcentagem (%) para o dashboard (Referência)"
          />
          <span style={{ color: 'var(--foreground-muted)' }}>%</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button 
          type="submit" 
          disabled={isSubmitting || (!isGroup && groups.length === 0)}
          style={{ 
            padding: '0.75rem 1.5rem', 
            backgroundColor: 'var(--primary)', 
            color: '#fff', 
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            opacity: isSubmitting ? 0.7 : 1,
          }}
        >
          {isSubmitting ? 'Salvando...' : (editingCategory ? 'Salvar Alterações' : 'Adicionar')}
        </button>
        {editingCategory && (
          <button 
            type="button"
            onClick={onCancel}
            className="button-secondary"
            style={{ padding: '0.75rem' }}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
