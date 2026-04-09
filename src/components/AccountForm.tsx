'use client';

import { useState } from 'react';
import { createAccount, updateAccount } from '@/app/actions/account';

export default function AccountForm({ 
  initialData, 
  onSuccess,
  onCancel 
}: { 
  initialData?: { id: string; name: string; type: string; balance: number },
  onSuccess?: () => void,
  onCancel?: () => void
}) {
  const [name, setName] = useState(initialData?.name || '');
  const [type, setType] = useState(initialData?.type || 'CHECKING');
  const [balance, setBalance] = useState(initialData ? String(initialData.balance) : '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;

    setIsSubmitting(true);
    try {
      if (initialData) {
        await updateAccount(initialData.id, {
          name,
          type,
          balance: parseFloat(balance) || 0
        });
      } else {
        await createAccount({
          name,
          type,
          balance: parseFloat(balance) || 0
        });
      }
      
      // reset if not editing (or just always)
      if (!initialData) {
        setName('');
        setBalance('');
      }
      if (onSuccess) onSuccess();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="card animate-fade-in" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h3 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>
        {initialData ? 'Editar Carteira' : 'Nova Carteira'}
      </h3>
      
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          placeholder="Nome (ex: Nubank, Na Mão)" 
          value={name} 
          onChange={e => setName(e.target.value)}
          required
          style={{ flex: 1, minWidth: '200px', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        />
        
        <select 
          value={type} 
          onChange={e => setType(e.target.value)}
          style={{ padding: '0.75rem', minWidth: '150px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        >
          <option value="CHECKING">Conta Corrente / Dinheiro</option>
          <option value="CREDIT">Cartão de Crédito</option>
          <option value="SAVINGS">Poupança</option>
        </select>
        
        <input 
          type="number" 
          step="0.01"
          placeholder="Saldo/Limite Atual" 
          value={balance} 
          onChange={e => setBalance(e.target.value)}
          style={{ width: '150px', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
        <button 
          type="submit" 
          disabled={isSubmitting}
          style={{ 
            padding: '0.75rem', 
            backgroundColor: 'var(--primary)', 
            color: '#fff', 
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            opacity: isSubmitting ? 0.7 : 1,
            transition: 'background-color 0.2s',
            alignSelf: 'flex-start'
          }}
        >
          {isSubmitting ? 'Salvando...' : (initialData ? 'Salvar Carteira' : 'Adicionar Carteira')}
        </button>
        {onCancel && (
          <button 
            type="button" 
            onClick={onCancel}
            style={{ 
              padding: '0.75rem', 
              backgroundColor: 'transparent', 
              color: 'var(--foreground-muted)', 
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              transition: 'background-color 0.2s',
              alignSelf: 'flex-start'
            }}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
