'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // Evita Hydration Mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div style={{ height: '44px' }} />;
  }

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="button-secondary"
      style={{
        width: '100%',
        justifyContent: 'flex-start',
        padding: '0.75rem 1rem',
        marginTop: 'auto',
        gap: '0.75rem',
        border: '1px solid var(--border)',
      }}
      title={isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
    >
      <span style={{ fontSize: '1.2rem' }}>
        {isDark ? '🌙' : '☀️'}
      </span>
      <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>
        {isDark ? 'Modo Escuro' : 'Modo Claro'}
      </span>
    </button>
  );
}
