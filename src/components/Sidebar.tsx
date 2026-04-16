import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Sidebar() {
  return (
    <aside className="sidebar-container">
      <div className="sidebar-header">
        <div>
          <h2 className="text-gradient" style={{ fontSize: '1.25rem', fontWeight: 800 }}>MCF</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--foreground-muted)' }}>Controle Financeiro</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <Link href="/" style={{
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          transition: 'background-color 0.2s',
          fontWeight: 500,
          whiteSpace: 'nowrap'
        }} className="sidebar-link">
          Início
        </Link>
        <Link href="/caixinhas" style={{
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          transition: 'background-color 0.2s',
          fontWeight: 500,
          whiteSpace: 'nowrap'
        }} className="sidebar-link">
          Minhas Caixinhas
        </Link>
        <Link href="/carteiras" style={{
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          transition: 'background-color 0.2s',
          fontWeight: 500,
          whiteSpace: 'nowrap'
        }} className="sidebar-link">
          Carteiras
        </Link>
        <Link href="/fixas" style={{
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          transition: 'background-color 0.2s',
          fontWeight: 500,
          whiteSpace: 'nowrap'
        }} className="sidebar-link">
          Despesas Fixas
        </Link>
        <Link href="/categorias" style={{
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          transition: 'background-color 0.2s',
          fontWeight: 500,
          whiteSpace: 'nowrap'
        }} className="sidebar-link">
          Categorias
        </Link>
      </nav>

      <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
        <ThemeToggle />
      </div>
    </aside>
  );
}
