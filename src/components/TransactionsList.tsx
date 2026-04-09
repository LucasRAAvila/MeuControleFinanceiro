'use client';

import { useState } from 'react';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Transaction } from '@prisma/client';
import { updateTransaction, deleteTransaction } from '@/app/actions/transaction';

function TransactionItem({ t, categories }: { t: Transaction & { category?: any }, categories?: any[] }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [amount, setAmount] = useState(String(t.amount));
  const [description, setDescription] = useState(t.description);
  const [date, setDate] = useState(new Date(t.date).toISOString().split('T')[0]);
  const [categoryId, setCategoryId] = useState(t.categoryId || '');

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    await updateTransaction(t.id, {
      amount: parseFloat(amount),
      description,
      date: new Date(date),
      categoryId
    });
    setIsEditing(false);
  }

  async function handleDelete() {
    if (confirm('Deseja excluir esta transação? O valor será estornado da sua conta.')) {
      setIsDeleting(true);
      await deleteTransaction(t.id);
    }
  }

  if (isEditing) {
    return (
      <form onSubmit={handleUpdate} style={{ display: 'flex', gap: '0.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)', flexWrap: 'wrap', alignItems: 'center' }}>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} required style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }} />
        <input type="text" value={description} onChange={e => setDescription(e.target.value)} required style={{ flex: 1, padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }} />
        <input type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} required style={{ width: '100px', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }} />
        <select 
          value={categoryId} 
          onChange={e => setCategoryId(e.target.value)}
          style={{ width: '150px', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        >
          <option value="">🔮 Auto</option>
          {categories && categories.map((group: any) => (
            <optgroup key={group.id} label={group.name}>
              {group.children && group.children.map((child: any) => (
                <option key={child.id} value={child.id}>{child.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <button type="submit" style={{ padding: '0.5rem', backgroundColor: 'var(--primary)', color: '#fff', borderRadius: 'var(--radius-sm)' }}>Salvar</button>
        <button type="button" onClick={() => setIsEditing(false)} style={{ padding: '0.5rem', backgroundColor: 'transparent', color: 'var(--foreground-muted)' }}>X</button>
      </form>
    );
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
      <div>
        <p style={{ fontWeight: 500 }}>{t.description}</p>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)' }}>{formatDate(new Date(t.date))}</p>
          {t.category && (
            <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-xl)', backgroundColor: 'var(--primary)', color: '#fff', opacity: 0.9 }}>
              {t.category.name}
            </span>
          )}
        </div>
      </div>
      <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div>
          <p style={{ 
            fontWeight: 600, 
            color: t.type === 'INCOME' ? 'var(--success)' : 'var(--danger)' 
          }}>
            {t.type === 'INCOME' ? '+' : '-'} {formatCurrency(Math.abs(t.amount))}
          </p>
          <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--surface-hover)', color: 'var(--foreground-muted)' }}>
            {t.type === 'INCOME' ? 'Receita' : 'Despesa'}
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <button onClick={() => setIsEditing(true)} style={{ color: 'var(--primary)', fontSize: '0.875rem' }} title="Editar">✏️</button>
          <button onClick={handleDelete} disabled={isDeleting} style={{ color: 'var(--danger)', fontSize: '0.875rem', opacity: isDeleting ? 0.5 : 1 }} title="Excluir">🗑️</button>
        </div>
      </div>
    </div>
  );
}

export default function TransactionsList({ transactions, categories }: { transactions: Transaction[], categories?: any[] }) {
  if (transactions.length === 0) {
    return (
      <div className="card" style={{ marginTop: '2rem', textAlign: 'center', padding: '3rem' }}>
        <p style={{ color: 'var(--foreground-muted)' }}>Nenhuma transação encontrada ainda.</p>
      </div>
    );
  }

  return (
    <div className="card animate-fade-in" style={{ marginTop: '2rem' }}>
      <h3 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Transações Recentes</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {transactions.map((t) => (
          <TransactionItem key={t.id} t={t} categories={categories} />
        ))}
      </div>
    </div>
  );
}
