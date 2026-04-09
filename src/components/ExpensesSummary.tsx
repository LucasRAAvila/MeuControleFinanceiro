import { formatCurrency } from '@/lib/utils';

export default function ExpensesSummary({ 
  expensesByCategory, 
  totalExpense 
}: { 
  expensesByCategory: Array<{ id: string; name: string; color: string; amount: number }>,
  totalExpense: number
}) {
  if (totalExpense === 0 || expensesByCategory.length === 0) return null;

  return (
    <div className="card animate-fade-in" style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
      <h3 style={{ marginBottom: '1rem', fontWeight: 600 }}>Sumário de Despesas</h3>
      
      {/* Barra de Progresso Compartilhada */}
      <div style={{ 
        width: '100%', 
        height: '12px', 
        borderRadius: 'var(--radius-xl)', 
        display: 'flex', 
        overflow: 'hidden',
        marginBottom: '1.5rem',
        backgroundColor: 'var(--border)'
      }}>
        {expensesByCategory.map(cat => (
          <div 
            key={cat.id} 
            title={`${cat.name}: ${formatCurrency(cat.amount)}`}
            style={{ 
              width: `${(cat.amount / totalExpense) * 100}%`, 
              backgroundColor: cat.color,
              transition: 'width 0.5s ease'
            }} 
          />
        ))}
      </div>

      {/* Legenda de Categorias */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {expensesByCategory.map(cat => {
          const percentage = ((cat.amount / totalExpense) * 100).toFixed(1);
          return (
            <div key={cat.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: cat.color }} />
                <span style={{ fontWeight: 500, color: 'var(--foreground)' }}>{cat.name}</span>
                <span style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)' }}>{percentage}%</span>
              </div>
              <span style={{ fontWeight: 600 }}>{formatCurrency(cat.amount)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
