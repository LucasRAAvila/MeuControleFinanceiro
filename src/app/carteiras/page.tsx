import { getAccounts } from '@/app/actions/account';
import { formatCurrency } from '@/lib/utils';
import AccountForm from '@/components/AccountForm';
import AccountItem from '@/components/AccountItem';

export default async function CarteirasPage() {
  const accounts = await getAccounts();

  const totalBalance = accounts.reduce((acc, account) => acc + account.balance, 0);

  return (
    <main className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Gestão de Carteiras
        </h1>
        <p style={{ color: 'var(--foreground-muted)' }}>
          Gerencie as contas correntes, cartões e dinheiro físico.
        </p>
      </header>

      <div className="card" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--primary)' }}>
        <h2 style={{ fontSize: '1rem', color: 'var(--foreground-muted)', marginBottom: '0.5rem' }}>Patrimônio Total</h2>
        <p style={{ fontSize: '2.5rem', fontWeight: 700 }}>{formatCurrency(totalBalance)}</p>
      </div>

      <AccountForm />

      <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginTop: '3rem', marginBottom: '1rem' }}>Suas Carteiras</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {accounts.map(account => (
          <AccountItem key={account.id} account={account} />
        ))}
        {accounts.length === 0 && (
          <p style={{ color: 'var(--foreground-muted)' }}>Nenhuma carteira encontrada.</p>
        )}
      </div>
    </main>
  );
}
