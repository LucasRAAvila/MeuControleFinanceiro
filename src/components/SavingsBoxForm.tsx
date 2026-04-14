'use client';

import { useState } from 'react';
import { createSavingsBox } from '@/app/actions/savings';

export default function SavingsBoxForm({ onComplete }: { onComplete?: () => void }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#10b981');
  const [target, setTarget] = useState<number | ''>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;

    setIsSubmitting(true);
    try {
      await createSavingsBox(name, color, target === '' ? undefined : Number(target));
      setName('');
      setTarget('');
      if (onComplete) onComplete();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="card animate-fade-in" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h3 style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '0.5rem' }}>Nova Caixinha</h3>
      
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '200px', display: 'flex', gap: '1rem' }}>
          <input 
            type="text" 
            placeholder="Nome (Ex: Reserva, Viagem)" 
            value={name} 
            onChange={e => setName(e.target.value)}
            required
            style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          />
          <input 
            type="color" 
            value={color} 
            onChange={e => setColor(e.target.value)}
            style={{ width: '50px', height: '46px', padding: '0', borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer' }}
            title="Cor de identificação"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--background)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '0 0.75rem' }}>
          <span style={{ color: 'var(--foreground-muted)', fontSize: '0.875rem' }}>Meta R$</span>
          <input 
            type="number" 
            placeholder="Opcional"
            value={target}
            onChange={e => setTarget(e.target.value === '' ? '' : Number(e.target.value))}
            min="0"
            step="0.01"
            style={{ width: '120px', padding: '0.75rem 0', border: 'none', background: 'transparent', color: 'var(--foreground)', outline: 'none' }}
          />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting || !name}
        style={{ 
          padding: '0.75rem 1.5rem', 
          backgroundColor: 'var(--primary)', 
          color: '#fff', 
          borderRadius: 'var(--radius-md)',
          fontWeight: 600,
          opacity: isSubmitting ? 0.7 : 1,
          alignSelf: 'flex-start',
          transition: 'all 0.2s'
        }}
      >
        {isSubmitting ? 'Criando...' : 'Criar Caixinha'}
      </button>
    </form>
  );
}
