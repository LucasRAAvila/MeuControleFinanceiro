import { formatCurrency } from '@/lib/utils';

export default function ExpensesSummary({ 
  expensesByCategory, 
  totalExpense,
  totalIncome 
}: { 
  expensesByCategory: Array<{ id: string; name: string; color: string; amount: number; limitPercentage: number }>,
  totalExpense: number,
  totalIncome: number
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
        {expensesByCategory.map(cat => {
          const baseValue = totalIncome > 0 ? totalIncome : totalExpense;
          const widthPercent = baseValue > 0 ? (cat.amount / baseValue) * 100 : 0;
          return (
            <div 
              key={cat.id} 
              title={`${cat.name}: ${formatCurrency(cat.amount)}`}
              style={{ 
                width: `${widthPercent}%`, 
                backgroundColor: cat.color,
                transition: 'width 0.5s ease'
              }} 
            />
          );
        })}
      </div>

      {/* Legenda de Categorias */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {expensesByCategory.map(cat => {
          const baseValue = totalIncome > 0 ? totalIncome : totalExpense;
          const percentage = baseValue > 0 ? ((cat.amount / baseValue) * 100).toFixed(1) : '0.0';
          const limitAmount = cat.limitPercentage > 0 ? (cat.limitPercentage / 100) * (totalIncome > 0 ? totalIncome : 0) : 0;
          const isOverLimit = limitAmount > 0 && cat.amount > limitAmount;

          return (
            <div key={cat.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: cat.color }} />
                  <span style={{ fontWeight: 500, color: 'var(--foreground)' }}>{cat.name}</span>
                  <span style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)' }}>{percentage}%</span>
                </div>
                <span style={{ fontWeight: 600, color: isOverLimit ? 'var(--danger)' : 'inherit' }}>
                  {formatCurrency(cat.amount)}
                </span>
              </div>
              
              {/* Indicador de Limite */}
              {limitAmount > 0 && (
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  fontSize: '0.75rem', 
                  color: isOverLimit ? 'var(--danger)' : 'var(--foreground-muted)',
                  paddingLeft: '1.5rem'
                }}>
                  <span>Limite de {cat.limitPercentage}% ({formatCurrency(limitAmount)})</span>
                  {isOverLimit && <span>⚠️ Ultrapassou</span>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
