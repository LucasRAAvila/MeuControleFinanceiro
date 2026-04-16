import { getCategoryTree } from '@/app/actions/category';
import CategoryManager from '@/components/CategoryManager';

export default async function CategoriasPage() {
  const groups = await getCategoryTree();

  return (
    <main className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Gestão de Categorias
        </h1>
        <p style={{ color: 'var(--foreground-muted)' }}>
          Crie grupos e subcategorias (ex: Lazer {'>'} Restaurante) para ditar as regras da Inteligência Artificial.
        </p>
      </header>

      <CategoryManager groups={groups} />
    </main>
  );
}
