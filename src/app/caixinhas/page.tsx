import { getSavingsBoxes } from '@/app/actions/savings';
import { getAccounts } from '@/app/actions/account';
import SavingsBoxList from '@/components/SavingsBoxList';

export default async function SavingsPage() {
  const boxes = await getSavingsBoxes();
  const accounts = await getAccounts();

  return (
    <main className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.025em', marginBottom: '0.5rem' }}>
          Minhas Caixinhas
        </h1>
        <p style={{ color: 'var(--foreground-muted)' }}>
          Organize suas economias e metas de longo prazo.
        </p>
      </header>

      <SavingsBoxList boxes={boxes} accounts={accounts} />
    </main>
  );
}
