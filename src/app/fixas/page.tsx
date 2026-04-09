import { getAccounts } from '@/app/actions/account';
import { getFixedExpenses } from '@/app/actions/fixedexpense';
import FixedExpenseForm from '@/components/FixedExpenseForm';
import FixedExpenseItem from '@/components/FixedExpenseItem';

export default async function FixedExpensesPage() {
  const accounts = await getAccounts();
  const fixedExpenses = await getFixedExpenses();

  return (
    <main className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Despesas e Assinaturas Fixas
        </h1>
        <p style={{ color: 'var(--foreground-muted)' }}>
          Automatize contas recorrentes como Netflix, Aluguel e parcelas fixas contínuas.
        </p>
      </header>

      {accounts.length > 0 ? (
        <FixedExpenseForm accounts={accounts} />
      ) : (
        <div className="card" style={{ padding: '1rem', borderLeft: '4px solid var(--danger)' }}>
          Crie uma conta na tela de Carteiras antes de agendar uma despesa.
        </div>
      )}

      <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginTop: '3rem', marginBottom: '1rem' }}>
        Seus Contratos Ativos
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {fixedExpenses.map(expense => (
          <FixedExpenseItem key={expense.id} expense={expense} />
        ))}
        {fixedExpenses.length === 0 && (
          <p style={{ color: 'var(--foreground-muted)' }}>Nenhuma despesa fixa criada ainda.</p>
        )}
      </div>
    </main>
  );
}
