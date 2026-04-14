'use client';

import { useState } from 'react';
import { addSavingsTransaction } from '@/app/actions/savings';
import { formatCurrency } from '@/lib/utils';

export default function SavingsBoxTransactionForm({ 
  box, 
  accounts, 
  onComplete 
}: { 
  box: { id: string, name: string }, 
  accounts: any[],
  onComplete?: () => void 
}) {
  const [amount, setAmount] = useState<number | ''>('');
  const [type, setType] = useState<'DEPOSIT' | 'WITHDRAW'>('DEPOSIT');
  const [accountId, setAccountId] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    setIsSubmitting(true);
    try {
      await addSavingsTransaction(
        box.id, 
        Number(amount), 
        type, 
        accountId || undefined, 
        description || undefined
      );
      setAmount('');
      setDescription('');
      if (onComplete) onComplete();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="animate-fade-in" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem', background: 'var(--background-alt)', borderRadius: 'var(--radius-lg)', marginTop: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ fontWeight: 600 }}>Movimentar: {box.name}</h4>
        <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--background)', padding: '0.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
          <button 
            type="button" 
            onClick={() => setType('DEPOSIT')}
            style={{ 
              padding: '0.25rem 0.75rem', 
              borderRadius: 'var(--radius-sm)', 
              fontSize: '0.875rem',
              background: type === 'DEPOSIT' ? 'var(--success)' : 'transparent',
              color: type === 'DEPOSIT' ? '#fff' : 'var(--foreground-muted)',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Guardar
          </button>
          <button 
            type="button" 
            onClick={() => setType('WITHDRAW')}
            style={{ 
              padding: '0.25rem 0.75rem', 
              borderRadius: 'var(--radius-sm)', 
              fontSize: '0.875rem',
              background: type === 'WITHDRAW' ? 'var(--danger)' : 'transparent',
              color: type === 'WITHDRAW' ? '#fff' : 'var(--foreground-muted)',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Resgatar
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <label style={{ fontSize: '0.75rem', color: 'var(--foreground-muted)' }}>Valor</label>
          <input 
            type="number" 
            placeholder="0,00"
            value={amount}
            onChange={e => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
            required
            min="0.01"
            step="0.01"
            style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <label style={{ fontSize: '0.75rem', color: 'var(--foreground-muted)' }}>Conta (Opcional)</label>
          <select 
            value={accountId} 
            onChange={e => setAccountId(e.target.value)}
            style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          >
            <option value="">Nenhuma (Registro Avulso)</option>
            {accounts.map(acc => (
              <option key={acc.id} value={acc.id}>{acc.name} ({formatCurrency(acc.balance)})</option>
            ))}
          </select>
        </div>
      </div>

      <input 
        type="text" 
        placeholder="Descrição (Opcional)"
        value={description}
        onChange={e => setDescription(e.target.value)}
        style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
      />

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button 
          type="submit" 
          disabled={isSubmitting || !amount}
          style={{ 
            flex: 1,
            padding: '0.75rem', 
            backgroundColor: type === 'DEPOSIT' ? 'var(--success)' : 'var(--danger)', 
            color: '#fff', 
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            opacity: isSubmitting ? 0.7 : 1,
            cursor: 'pointer',
            border: 'none'
          }}
        >
          {isSubmitting ? 'Processando...' : (type === 'DEPOSIT' ? 'Confirmar Depósito' : 'Confirmar Resgate')}
        </button>
        {onComplete && (
          <button 
            type="button" 
            onClick={onComplete}
            style={{ padding: '0.75rem 1.5rem', background: 'transparent', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', color: 'var(--foreground-muted)' }}
          >
            Sair
          </button>
        )}
      </div>
    </form>
  );
}
