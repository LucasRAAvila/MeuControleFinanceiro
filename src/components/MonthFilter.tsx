'use client';

import { useRouter, useSearchParams } from 'next/navigation';

const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export default function MonthFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentMonthParam = searchParams.get('month');
  const currentYearParam = searchParams.get('year');

  const now = new Date();
  const month = currentMonthParam ? parseInt(currentMonthParam, 10) : now.getMonth() + 1;
  const year = currentYearParam ? parseInt(currentYearParam, 10) : now.getFullYear();

  function changeMonth(delta: number) {
    let newMonth = month + delta;
    let newYear = year;

    if (newMonth < 1) {
      newMonth = 12;
      newYear--;
    } else if (newMonth > 12) {
      newMonth = 1;
      newYear++;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set('month', newMonth.toString());
    params.set('year', newYear.toString());
    router.push(`/?${params.toString()}`);
  }

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      gap: '1rem',
      marginBottom: '2rem'
    }}>
      <button 
        onClick={() => changeMonth(-1)}
        style={{ padding: '0.5rem', borderRadius: '50%', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        {'<'}
      </button>
      
      <span style={{ fontSize: '1.25rem', fontWeight: 600, minWidth: '150px', textAlign: 'center' }}>
        {MONTHS[month - 1]} {year}
      </span>

      <button 
        onClick={() => changeMonth(1)}
        style={{ padding: '0.5rem', borderRadius: '50%', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        {'>'}
      </button>
    </div>
  );
}
