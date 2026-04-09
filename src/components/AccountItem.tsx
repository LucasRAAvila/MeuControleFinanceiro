'use client';

import { useState } from 'react';
import { deleteAccount } from '@/app/actions/account';
import { formatCurrency } from '@/lib/utils';
import AccountForm from './AccountForm';

export default function AccountItem({ account }: { account: any }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (confirm('Tem certeza que deseja excluir esta carteira? Todas as transações associadas serão apagadas!')) {
      setIsDeleting(true);
      try {
        await deleteAccount(account.id);
      } finally {
        setIsDeleting(false);
      }
    }
  }

  if (isEditing) {
    return (
      <div style={{ gridColumn: '1 / -1', padding: '1rem', backgroundColor: 'var(--surface-hover)', borderRadius: 'var(--radius-lg)' }}>
        <AccountForm 
          initialData={account} 
          onSuccess={() => setIsEditing(false)} 
          onCancel={() => setIsEditing(false)} 
        />
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{account.name}</h3>
          <span style={{ 
            fontSize: '0.75rem', 
            backgroundColor: 'var(--surface-hover)', 
            padding: '0.2rem 0.5rem', 
            borderRadius: 'var(--radius-sm)',
            color: 'var(--foreground-muted)'
          }}>
            {account.type === 'CHECKING' ? 'Conta Corrente' : account.type === 'CREDIT' ? 'Cartão de Crédito' : 'Poupança/Outros'}
          </span>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={() => setIsEditing(true)}
            style={{ color: 'var(--primary)', padding: '0.25rem', borderRadius: 'var(--radius-sm)' }}
            title="Editar"
          >
            ✏️
          </button>
          <button 
            onClick={handleDelete}
            disabled={isDeleting}
            style={{ color: 'var(--danger)', padding: '0.25rem', borderRadius: 'var(--radius-sm)', opacity: isDeleting ? 0.5 : 1 }}
            title="Excluir"
          >
            🗑️
          </button>
        </div>
      </div>
      
      <div style={{ marginTop: 'auto' }}>
        <p style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)' }}>
          {account.type === 'CREDIT' ? 'Fatura Atual' : 'Saldo Base'}
        </p>
        <p style={{ fontSize: '1.25rem', fontWeight: 700, color: account.balance >= 0 ? 'var(--foreground)' : 'var(--danger)' }}>
          {formatCurrency(account.balance)}
        </p>
      </div>
    </div>
  );
}
