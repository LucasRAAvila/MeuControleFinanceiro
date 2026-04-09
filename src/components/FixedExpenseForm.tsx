'use client';

import { useState } from 'react';
import { createFixedExpense } from '@/app/actions/fixedexpense';

export default function FixedExpenseForm({ accounts, onSuccess }: { accounts: any[], onSuccess?: () => void }) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('EXPENSE');
  const [accountId, setAccountId] = useState(accounts.length > 0 ? accounts[0].id : '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [months, setMonths] = useState(12); // Padrão 1 ano
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount || !description || !accountId) return;

    setIsSubmitting(true);
    try {
      await createFixedExpense({
        amount: parseFloat(amount),
        description,
        type,
        accountId,
        startDate: new Date(date),
        monthsDuration: Number(months)
      });
      // reset
      setAmount('');
      setDescription('');
      setMonths(12);
      if (onSuccess) onSuccess();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="card animate-fade-in" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid var(--primary)' }}>
      <h3 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Cadastrar Despesa / Receita Fixa</h3>
      <p style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)', marginTop: '-0.5rem' }}>
        Elas serão repetidas automaticamente todos os meses no período de vigência.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <input 
          type="number" 
          step="0.01"
          placeholder="Valor Mensal (R$)"
          value={amount} 
          onChange={e => setAmount(e.target.value)}
          required
          style={{ flex: 1, minWidth: '150px', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        />

        <input 
          type="text" 
          placeholder="Descrição (ex: Aluguel, Academia)" 
          value={description} 
          onChange={e => setDescription(e.target.value)}
          required
          style={{ flex: 2, minWidth: '200px', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        />
        
        <select 
          value={type} 
          onChange={e => setType(e.target.value)}
          style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        >
          <option value="EXPENSE">Despesa Mensal</option>
          <option value="INCOME">Receita Mensal</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <select 
          value={accountId} 
          onChange={e => setAccountId(e.target.value)}
          required
          style={{ flex: 1, minWidth: '200px', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        >
          <option value="" disabled>Debitar na Carteira</option>
          {accounts.map(acc => (
            <option key={acc.id} value={acc.id}>{acc.name}</option>
          ))}
        </select>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '200px' }}>
          <label style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)' }}>Inicio:</label>
          <input 
            type="date" 
            value={date} 
            onChange={e => setDate(e.target.value)}
            required
            style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '150px' }}>
          <label style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)' }}>Vigência (Meses):</label>
          <input 
            type="number" 
            min="1"
            max="360"
            value={months} 
            onChange={e => setMonths(parseInt(e.target.value) || 12)}
            style={{ width: '80px', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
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
          marginTop: '0.5rem',
          alignSelf: 'flex-start'
        }}
      >
        {isSubmitting ? 'Gerando Ciclos...' : 'Agendar Despesa Fixa'}
      </button>
    </form>
  );
}
