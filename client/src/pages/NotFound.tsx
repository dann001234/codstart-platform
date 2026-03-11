import { useLocation } from 'wouter';
import { Layout } from '@/components/Layout';
import courseData from '../course-data.json';

export default function NotFound() {
  const [, setLocation] = useLocation();

  const handleModuleSelect = (id: string) => {
    setLocation(`/module/${id}`);
  };

  return (
    <Layout
      modules={courseData.modules}
      onModuleSelect={handleModuleSelect}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 text-center">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-accent mb-4" style={{ fontFamily: 'Poppins' }}>
            404
          </h1>
          <h2 className="text-3xl font-bold mb-4">Página não encontrada</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Desculpe, a página que você está procurando não existe.
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setLocation('/')}
            className="px-6 py-3 rounded-lg bg-accent text-accent-foreground hover:opacity-90 transition-opacity font-semibold"
          >
            Voltar para Home
          </button>
        </div>
      </div>
    </Layout>
  );
}
