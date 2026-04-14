'use client';

import { useState } from 'react';
import { createCategoryGroup, createSubCategory, deleteCategory } from '@/app/actions/category';

export default function CategoryForm({ groups }: { groups: any[] }) {
  const [isGroup, setIsGroup] = useState(true);
  const [name, setName] = useState('');
  const [parentId, setParentId] = useState(groups.length > 0 ? groups[0].id : '');
  const [color, setColor] = useState('#8b5cf6');
  const [limitPercentage, setLimitPercentage] = useState<number | ''>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;

    setIsSubmitting(true);
    try {
      const percentage = limitPercentage ? Number(limitPercentage) : 0;
      if (isGroup) {
        await createCategoryGroup(name, color, percentage);
      } else {
        if (!parentId) return;
        await createSubCategory(name, parentId, percentage);
      }
      setName('');
      setLimitPercentage('');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="card animate-fade-in" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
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
        
        {isGroup ? (
          <input 
            type="color" 
            value={color} 
            onChange={e => setColor(e.target.value)}
            style={{ width: '50px', height: '46px', padding: '0', borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer' }}
            title="Cor do Grupo"
          />
        ) : (
          <select 
            value={parentId} 
            onChange={e => setParentId(e.target.value)}
            required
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

      <button 
        type="submit" 
        disabled={isSubmitting || (!isGroup && groups.length === 0)}
        style={{ 
          padding: '0.75rem', 
          backgroundColor: 'var(--primary)', 
          color: '#fff', 
          borderRadius: 'var(--radius-md)',
          fontWeight: 600,
          opacity: isSubmitting ? 0.7 : 1,
          alignSelf: 'flex-start'
        }}
      >
        {isSubmitting ? 'Salvando...' : 'Adicionar'}
      </button>
    </form>
  );
}
