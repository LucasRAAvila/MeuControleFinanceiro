'use client';

import { Minus, Plus } from 'lucide-react';

interface QuantityInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

export default function QuantityInput({ value, onChange, min = 1, max = 120, label }: QuantityInputProps) {
  const increment = () => {
    if (value < max) onChange(value + 1);
  };

  const decrement = () => {
    if (value > min) onChange(value - 1);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    if (!isNaN(val)) {
      if (val >= min && val <= max) {
        onChange(val);
      } else if (val < min) {
        onChange(min);
      } else if (val > max) {
        onChange(max);
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
      {label && <label style={{ fontSize: '0.75rem', color: 'var(--foreground-muted)', fontWeight: 500 }}>{label}</label>}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        backgroundColor: 'var(--background)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        height: '3rem',
        transition: 'border-color 0.2s',
      }}>
        <button
          type="button"
          onClick={decrement}
          disabled={value <= min}
          style={{
            padding: '0 0.75rem',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: value <= min ? 'var(--foreground-muted)' : 'var(--primary)',
            backgroundColor: 'transparent',
            borderRight: '1px solid var(--border)',
            opacity: value <= min ? 0.3 : 1,
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-hover)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <Minus size={18} strokeWidth={2.5} />
        </button>

        <input
          type="number"
          value={value}
          onChange={handleChange}
          style={{
            flex: 1,
            width: '40px',
            textAlign: 'center',
            border: 'none',
            background: 'transparent',
            color: 'var(--foreground)',
            fontSize: '1rem',
            fontWeight: 600,
            appearance: 'textfield',
            WebkitAppearance: 'none',
            margin: 0,
            padding: 0,
          }}
        />

        <button
          type="button"
          onClick={increment}
          disabled={value >= max}
          style={{
            padding: '0 0.75rem',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: value >= max ? 'var(--foreground-muted)' : 'var(--primary)',
            backgroundColor: 'transparent',
            borderLeft: '1px solid var(--border)',
            opacity: value >= max ? 0.3 : 1,
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-hover)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <Plus size={18} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
