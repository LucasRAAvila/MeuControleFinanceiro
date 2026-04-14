'use client';

import { useState } from 'react';
import { formatCurrency } from '@/lib/utils';
import { deleteSavingsBox } from '@/app/actions/savings';
import SavingsBoxTransactionForm from './SavingsBoxTransactionForm';
import SavingsBoxForm from './SavingsBoxForm';

export default function SavingsBoxList({ boxes, accounts }: { boxes: any[], accounts: any[] }) {
  const [activeBoxId, setActiveBoxId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const activeBox = boxes.find(b => b.id === activeBoxId);

  async function handleDelete(id: string) {
    if (confirm('Tem certeza que deseja excluir esta caixinha? Todos os registros serão perdidos.')) {
      await deleteSavingsBox(id);
    }
  }

  return (
    <section style={{ marginTop: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Minhas Caixinhas</h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            style={{ 
              padding: '0.5rem 1rem', 
              background: showAddForm ? 'var(--background-alt)' : 'var(--primary)', 
              color: showAddForm ? 'var(--foreground)' : '#fff',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {showAddForm ? 'Cancelar' : '+ Nova Caixinha'}
          </button>
        </div>
      </div>

      {showAddForm && (
        <div style={{ marginBottom: '2rem' }}>
          <SavingsBoxForm onComplete={() => setShowAddForm(false)} />
        </div>
      )}

      {/* Seção Separada de Movimentação */}
      {activeBox && (
        <div style={{ marginBottom: '2rem' }}>
          <SavingsBoxTransactionForm 
            box={activeBox} 
            accounts={accounts} 
            onComplete={() => setActiveBoxId(null)} 
          />
        </div>
      )}

      {boxes.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--foreground-muted)' }}>
          <p>Você ainda não criou nenhuma caixinha.</p>
          <p style={{ fontSize: '0.875rem' }}>Use as caixinhas para organizar suas metas de economia.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {boxes.map(box => {
            const progress = box.target ? Math.min((box.balance / box.target) * 100, 100) : 0;
            const isSelected = activeBoxId === box.id;

            return (
              <div key={box.id} className="card animate-fade-in" style={{ 
                borderLeft: `4px solid ${box.color || 'var(--primary)'}`,
                borderTop: isSelected ? `2px solid ${box.color || 'var(--primary)'}` : 'none',
                backgroundColor: isSelected ? 'var(--background-alt)' : 'var(--card-bg)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                transition: 'all 0.2s'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ fontWeight: 750, fontSize: '1.125rem' }}>{box.name}</h4>
                    <p style={{ color: 'var(--foreground-muted)', fontSize: '0.875rem' }}>
                      {box.target ? `Meta: ${formatCurrency(box.target)}` : 'Sem meta definida'}
                    </p>
                  </div>
                  <button 
                    onClick={() => handleDelete(box.id)}
                    style={{ background: 'transparent', border: 'none', color: 'var(--danger)', opacity: 0.5, cursor: 'pointer', fontSize: '1.25rem' }}
                    title="Excluir caixinha"
                  >
                    ×
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <p style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>
                    {formatCurrency(box.balance)}
                  </p>
                  {box.target && (
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: progress >= 100 ? 'var(--success)' : 'var(--foreground-muted)' }}>
                      {progress.toFixed(0)}%
                    </span>
                  )}
                </div>

                {box.target && (
                  <div style={{ width: '100%', height: '8px', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ 
                      width: `${progress}%`, 
                      height: '100%', 
                      background: box.color || 'var(--primary)',
                      transition: 'width 0.4s ease'
                    }} />
                  </div>
                )}

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <button 
                    onClick={() => setActiveBoxId(isSelected ? null : box.id)}
                    className={isSelected ? "button-secondary" : "button-primary"}
                    style={{ flex: 1, padding: '0.5rem', fontSize: '0.875rem', backgroundColor: isSelected ? 'var(--border)' : undefined }}
                  >
                    {isSelected ? 'Fechar Movimentação' : 'Movimentar'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
