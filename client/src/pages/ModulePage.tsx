import { Layout } from '@/components/Layout';
import courseData from '../course-data.json';
import { useLocation } from 'wouter';
import { Play } from 'lucide-react';

interface ModulePageProps {
  moduleId: string;
}

export default function ModulePage({ moduleId }: ModulePageProps) {
  const [, setLocation] = useLocation();
  const module = courseData.modules.find((m) => m.id === moduleId);

  const handleModuleSelect = (id: string) => {
    setLocation(`/module/${id}`);
  };

  const handleLessonSelect = (lessonId: string) => {
    setLocation(`/lesson/${moduleId}/${lessonId}`);
  };

  if (!module) {
    return (
      <Layout modules={courseData.modules} onModuleSelect={handleModuleSelect}>
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 text-center">
          <h1 className="text-2xl font-bold">Módulo não encontrado</h1>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      modules={courseData.modules}
      currentModuleId={moduleId}
      onModuleSelect={handleModuleSelect}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        {/* Module Header */}
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
            Módulo {module.order}
          </div>
          <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'Poppins' }}>
            {module.title}
          </h1>
          <p className="text-lg text-foreground/70 max-w-3xl">
            {module.description}
          </p>
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {module.lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => handleLessonSelect(lesson.id)}
              className="group bg-card hover:shadow-lg transition-all duration-300 rounded-xl overflow-hidden border border-border hover:border-accent text-left"
            >
              {/* Thumbnail */}
              <div className="relative bg-gradient-to-br from-primary/20 to-accent/20 aspect-video flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-blue-600 opacity-0 group-hover:opacity-10 transition-opacity" />
                <Play className="w-12 h-12 text-accent opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="text-xs font-semibold text-accent bg-accent/10 px-2 py-1 rounded">
                    Aula {lesson.order}
                  </div>
                  <span className="text-xs text-foreground/50">{lesson.duration}</span>
                </div>

                <h3 className="font-semibold mb-2 group-hover:text-accent transition-colors" style={{ fontFamily: 'Poppins' }}>
                  {lesson.title}
                </h3>

                <p className="text-sm text-foreground/70 line-clamp-2 mb-3">
                  {lesson.description}
                </p>

                <div className="text-xs text-foreground/60 flex items-center gap-1">
                  <span className="w-4 h-4 rounded-full bg-accent/30 flex items-center justify-center text-accent text-xs">
                    ▶
                  </span>
                  {lesson.teacher}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-12 flex gap-4 justify-center">
          {module.order > 1 && (
            <button
              onClick={() => {
                const prevModule = courseData.modules.find(
                  (m) => m.order === module.order - 1
                );
                if (prevModule) handleModuleSelect(prevModule.id);
              }}
              className="px-6 py-2 rounded-lg border border-border hover:bg-secondary transition-colors"
            >
              ← Módulo Anterior
            </button>
          )}

          <button
            onClick={() => setLocation('/')}
            className="px-6 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
          >
            Voltar para Home
          </button>

          {module.order < courseData.modules.length && (
            <button
              onClick={() => {
                const nextModule = courseData.modules.find(
                  (m) => m.order === module.order + 1
                );
                if (nextModule) handleModuleSelect(nextModule.id);
              }}
              className="px-6 py-2 rounded-lg bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
            >
              Próximo Módulo →
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
}
