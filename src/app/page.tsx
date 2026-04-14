import { getDashboardMetrics } from './actions/transaction';
import { getAccounts } from './actions/account';
import { formatCurrency } from '@/lib/utils';
import TransactionForm from '@/components/TransactionForm';
import TransactionsList from '@/components/TransactionsList';
import MonthFilter from '@/components/MonthFilter';
import ExpensesSummary from '@/components/ExpensesSummary';

import { getCategoryTree } from './actions/category';
import SavingsBoxList from '@/components/SavingsBoxList';

export default async function Home(props: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
  const searchParams = await props.searchParams;
  const monthParam = searchParams?.month;
  const yearParam = searchParams?.year;

  const now = new Date();
  const month = monthParam ? parseInt(monthParam, 10) : now.getMonth() + 1;
  const year = yearParam ? parseInt(yearParam, 10) : now.getFullYear();

  const metrics = await getDashboardMetrics(month, year);
  const accounts = await getAccounts();
  const categories = await getCategoryTree();

  return (
    <main className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.025em', marginBottom: '0.5rem' }}>
          Meu Controle Financeiro
        </h1>
        <p style={{ color: 'var(--foreground-muted)' }}>
          Acompanhamento inteligente de gastos.
        </p>
      </header>

      <MonthFilter />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <div className="card">
          <h2 style={{ fontSize: '1rem', color: 'var(--foreground-muted)', marginBottom: '0.5rem' }}>Saldo em Contas</h2>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{formatCurrency(metrics.totalBalance)}</p>
        </div>

        <div className="card" style={{ borderTop: '4px solid var(--primary)' }}>
          <h2 style={{ fontSize: '1rem', color: 'var(--foreground-muted)', marginBottom: '0.5rem' }}>Saldo em Caixinhas</h2>
          <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>
            {formatCurrency(metrics.savingsTotalBalance)}
          </p>
        </div>
        
        <div className="card">
          <h2 style={{ fontSize: '1rem', color: 'var(--foreground-muted)', marginBottom: '0.5rem' }}>Receitas</h2>
          <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--success)' }}>
            {formatCurrency(metrics.totalIncome)}
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1rem', color: 'var(--foreground-muted)', marginBottom: '0.5rem' }}>Despesas</h2>
          <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--danger)' }}>
            {formatCurrency(metrics.totalExpense)}
          </p>
        </div>
      </div>

      <SavingsBoxList boxes={metrics.savingsBoxes} accounts={accounts} />

      <ExpensesSummary 
        expensesByCategory={metrics.expensesByCategory} 
        totalExpense={metrics.totalExpense} 
        totalIncome={metrics.totalIncome}
      />

      {accounts.length > 0 && (
        <TransactionForm accounts={accounts} categories={categories} />
      )}

      <TransactionsList transactions={metrics.transactions} categories={categories} />
    </main>
  );
}
