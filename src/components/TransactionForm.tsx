'use client';

import { useState, useEffect } from 'react';
import { createTransaction } from '@/app/actions/transaction';
import AccountForm from '@/components/AccountForm';

export default function TransactionForm({ accounts, categories }: { accounts: any[], categories: any[] }) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('EXPENSE');
  const [accountId, setAccountId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [installments, setInstallments] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAccountForm, setShowAccountForm] = useState(false);

  useEffect(() => {
    if (accounts.length > 0 && !accountId) {
      setAccountId(accounts[0].id);
    }
  }, [accounts, accountId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount || !description || !accountId) return;

    setIsSubmitting(true);
    try {
      await createTransaction({
        amount: parseFloat(amount),
        description,
        type,
        accountId,
        categoryId: categoryId === '' ? undefined : categoryId,
        date: new Date(date),
        installments: Number(installments)
      });
      // reset
      setAmount('');
      setDescription('');
      setCategoryId('');
      setInstallments(1);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div style={{ marginTop: '2rem' }}>
      <form className="card animate-fade-in" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Nova Transação</h3>
        
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '120px', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--foreground-muted)', fontWeight: 500 }}>Valor</label>
            <input 
              type="number" 
              step="0.01"
              placeholder={installments > 1 ? "Valor Total (R$)" : "Valor (R$)"}
              value={amount} 
              onChange={e => setAmount(e.target.value)}
              required
              style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
            />
          </div>

          <div style={{ width: '100px', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--foreground-muted)', fontWeight: 500 }}>Parcelas</label>
            <input 
              type="number" 
              min="1"
              max="120"
              placeholder="Parcelas"
              value={installments} 
              onChange={e => setInstallments(parseInt(e.target.value) || 1)}
              style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
              title="Quantidade de parcelas"
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--foreground-muted)', fontWeight: 500 }}>Tipo</label>
            <select 
              value={type} 
              onChange={e => setType(e.target.value)}
              style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
            >
              <option value="EXPENSE">Despesa</option>
              <option value="INCOME">Receita</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 2, minWidth: '200px' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--foreground-muted)', fontWeight: 500 }}>Carteira</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <select 
                value={accountId} 
                onChange={e => setAccountId(e.target.value)}
                required
                style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
              >
                <option value="" disabled>Selecione</option>
                {accounts.map(acc => (
                  <option key={acc.id} value={acc.id}>{acc.name}</option>
                ))}
              </select>
              <button 
                type="button" 
                onClick={() => setShowAccountForm(!showAccountForm)}
                style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary)', color: 'var(--primary)', fontWeight: 600 }}
                title="Nova Carteira"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ width: '200px', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--foreground-muted)', fontWeight: 500 }}>Categoria</label>
            <select 
              value={categoryId} 
              onChange={e => setCategoryId(e.target.value)}
              style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
            >
              <option value="">🔮 Auto (Por IA)</option>
              {categories && categories.map(group => (
                <optgroup key={group.id} label={group.name}>
                  {group.children && group.children.map((child: any) => (
                    <option key={child.id} value={child.id}>{child.name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div style={{ width: '150px', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--foreground-muted)', fontWeight: 500 }}>Data</label>
            <input 
              type="date" 
              value={date} 
              onChange={e => setDate(e.target.value)}
              required
              style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
            />
          </div>

          <div style={{ flex: 1, minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--foreground-muted)', fontWeight: 500 }}>Descrição</label>
            <input 
              type="text" 
              placeholder="ex: Mercado, Uber" 
              value={description} 
              onChange={e => setDescription(e.target.value)}
              required
              style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
            />
          </div>
        </div>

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
            marginTop: '0.5rem'
          }}
        >
          {isSubmitting ? 'Salvando...' : 'Adicionar Transação'}
        </button>
      </form>
      
      {showAccountForm && (
        <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: 'var(--surface-hover)', borderRadius: 'var(--radius-md)' }}>
          <AccountForm onSuccess={() => setShowAccountForm(false)} />
        </div>
      )}
    </div>
  );
}
