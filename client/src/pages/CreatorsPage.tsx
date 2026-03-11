import { Layout } from '@/components/Layout';
import courseData from '../course-data.json';
import { useLocation } from 'wouter';
import { ExternalLink } from 'lucide-react';

export default function CreatorsPage() {
  const [, setLocation] = useLocation();

  const handleModuleSelect = (id: string) => {
    setLocation(`/module/${id}`);
  };

  return (
    <Layout
      modules={courseData.modules}
      onModuleSelect={handleModuleSelect}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'Poppins' }}>
            Criadores e Professores
          </h1>
          <p className="text-lg text-foreground/70">
            Conheça as pessoas por trás da plataforma CodStart e dos cursos disponibilizados.
          </p>
        </div>

        {/* Creator Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Poppins' }}>
            Criador da Plataforma
          </h2>

          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8 border border-border">
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div className="w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white flex-shrink-0">
                <span className="text-5xl font-bold">DM</span>
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Poppins' }}>
                  {courseData.platform.creator.name}
                </h3>
                <p className="text-accent font-semibold mb-3">
                  {courseData.platform.creator.role}
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  {courseData.platform.creator.bio}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Teachers Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Poppins' }}>
            Professores
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseData.teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-2xl mb-4">
                  {teacher.name.charAt(0)}
                </div>

                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Poppins' }}>
                  {teacher.name}
                </h3>

                <p className="text-foreground/70 text-sm mb-4 line-clamp-3">
                  {teacher.bio}
                </p>

                <a
                  href={teacher.channel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:opacity-90 transition-opacity text-sm font-semibold"
                >
                  Visitar Canal
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* About CodStart */}
        <div className="bg-secondary rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins' }}>
            Sobre CodStart
          </h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            CodStart é uma plataforma educacional sem fins lucrativos dedicada ao ensino de programação. Nosso objetivo é democratizar o acesso ao conhecimento de programação, oferecendo cursos estruturados e de qualidade para todos.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            Todos os conteúdos foram curados de fontes públicas e educacionais. Os vídeos são de autoria dos professores mencionados, e a plataforma é mantida como um projeto comunitário. Acreditamos que a educação em programação deve ser acessível a todos, independentemente de sua situação financeira.
          </p>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <button
            onClick={() => setLocation('/')}
            className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Voltar para Home
          </button>
        </div>
      </div>
    </Layout>
  );
}
