import { Layout } from '@/components/Layout';
import courseData from '../course-data.json';
import { useLocation } from 'wouter';
import { ChevronRight } from 'lucide-react';

export default function Home() {
  const [, setLocation] = useLocation();

  const handleModuleSelect = (moduleId: string) => {
    setLocation(`/module/${moduleId}`);
  };

  return (
    <Layout
      modules={courseData.modules}
      onModuleSelect={handleModuleSelect}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        {/* Hero Section */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-12 text-white shadow-lg">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Poppins' }}>
              Bem-vindo ao CodStart
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-6">
              Aprenda programação do zero com uma estrutura completa de cursos modernos. Desde lógica até desenvolvimento web avançado.
            </p>
            <p className="text-sm opacity-75">
              Uma plataforma educacional sem fins lucrativos criada por Daniel Mota
            </p>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: 'Poppins' }}>
            Módulos de Aprendizado
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseData.modules.map((module) => (
              <button
                key={module.id}
                onClick={() => handleModuleSelect(module.id)}
                className="group bg-card hover:shadow-lg transition-all duration-300 rounded-xl p-6 text-left border border-border hover:border-accent"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
                    {module.order}
                  </div>
                  <ChevronRight className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Poppins' }}>
                  {module.title}
                </h3>

                <p className="text-foreground/70 text-sm mb-4">
                  {module.description}
                </p>

                <div className="text-xs text-accent font-semibold">
                  {module.lessons.length} aula{module.lessons.length !== 1 ? 's' : ''}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card rounded-xl p-6 border border-border text-center">
            <div className="text-3xl font-bold text-accent mb-2">
              {courseData.modules.reduce((acc, m) => acc + m.lessons.length, 0)}
            </div>
            <p className="text-foreground/70">Aulas Disponíveis</p>
          </div>

          <div className="bg-card rounded-xl p-6 border border-border text-center">
            <div className="text-3xl font-bold text-accent mb-2">
              {courseData.modules.length}
            </div>
            <p className="text-foreground/70">Módulos Completos</p>
          </div>

          <div className="bg-card rounded-xl p-6 border border-border text-center">
            <div className="text-3xl font-bold text-accent mb-2">
              {courseData.teachers.length}
            </div>
            <p className="text-foreground/70">Professores Experientes</p>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-secondary rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins' }}>
            Sobre CodStart
          </h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            CodStart é uma plataforma educacional sem fins lucrativos dedicada ao ensino de programação. Nosso objetivo é democratizar o acesso ao conhecimento de programação, oferecendo cursos estruturados e de qualidade.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            Todos os conteúdos foram curados de fontes públicas e educacionais. Os vídeos são de autoria dos professores mencionados em cada aula, e a plataforma é mantida como um projeto comunitário.
          </p>
        </div>
      </div>
    </Layout>
  );
}
