'use client';

import { useState } from 'react';
import { deleteFixedExpense } from '@/app/actions/fixedexpense';
import { formatCurrency } from '@/lib/utils';

export default function FixedExpenseItem({ expense }: { expense: any }) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (confirm('Atenção: Excluir esta conta apagará todas as parcelas "futuras" projetadas no sistema. Tem certeza que deseja cancelar essa assinatura/despesa?')) {
      setIsDeleting(true);
      try {
        await deleteFixedExpense(expense.id);
      } finally {
        setIsDeleting(false);
      }
    }
  }

  return (
    <div className="card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{expense.description}</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)' }}>
          {expense.monthsDuration} meses &middot; Início: {new Date(expense.startDate).toLocaleDateString('pt-BR')}
        </p>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <p style={{ fontSize: '1.25rem', fontWeight: 700, color: expense.type === 'INCOME' ? 'var(--success)' : 'var(--danger)' }}>
          {formatCurrency(expense.amount)}
        </p>
        <button 
          onClick={handleDelete}
          disabled={isDeleting}
          style={{ 
            color: 'var(--danger)', 
            padding: '0.5rem', 
            borderRadius: 'var(--radius-sm)', 
            opacity: isDeleting ? 0.5 : 1,
            backgroundColor: 'var(--surface-hover)',
            fontWeight: 600
          }}
          title="Cancelar Conta Fixa"
        >
          {isDeleting ? '...' : 'Cancelar'}
        </button>
      </div>
    </div>
  );
}
