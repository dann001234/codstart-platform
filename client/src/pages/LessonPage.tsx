import { Layout } from '@/components/Layout';
import courseData from '../course-data.json';
import { useLocation } from 'wouter';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface LessonPageProps {
  moduleId: string;
  lessonId: string;
}

export default function LessonPage({ moduleId, lessonId }: LessonPageProps) {
  const [, setLocation] = useLocation();
  const module = courseData.modules.find((m) => m.id === moduleId);
  const lesson = module?.lessons.find((l) => l.id === lessonId);
  const teacher = courseData.teachers.find((t) => t.name === lesson?.teacher);

  const handleModuleSelect = (id: string) => {
    setLocation(`/module/${id}`);
  };

  const currentLessonIndex = module?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  const previousLesson = currentLessonIndex > 0 ? module?.lessons[currentLessonIndex - 1] : null;
  const nextLesson = currentLessonIndex < (module?.lessons.length ?? 0) - 1 ? module?.lessons[currentLessonIndex + 1] : null;

  if (!module || !lesson) {
    return (
      <Layout modules={courseData.modules} onModuleSelect={handleModuleSelect}>
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 text-center">
          <h1 className="text-2xl font-bold">Aula não encontrada</h1>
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
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
          <button
            onClick={() => setLocation('/')}
            className="hover:text-accent transition-colors"
          >
            Home
          </button>
          <span>/</span>
          <button
            onClick={() => setLocation(`/module/${moduleId}`)}
            className="hover:text-accent transition-colors"
          >
            {module.title}
          </button>
          <span>/</span>
          <span className="text-foreground">{lesson.title}</span>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Section */}
          <div className="lg:col-span-2">
            {/* Video Player */}
            <div className="bg-black rounded-xl overflow-hidden mb-6 shadow-lg">
              <div className="aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${lesson.youtubeId}?rel=0&modestbranding=1`}
                  title={lesson.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Lesson Info */}
            <div className="bg-card rounded-xl p-6 border border-border mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm font-semibold text-accent mb-2">
                    Aula {lesson.order} • {lesson.duration}
                  </div>
                  <h1 className="text-3xl font-bold" style={{ fontFamily: 'Poppins' }}>
                    {lesson.title}
                  </h1>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="font-semibold mb-3">Sobre esta aula</h3>
                <p className="text-foreground/80 leading-relaxed mb-4">
                  {lesson.description}
                </p>

                {teacher && (
                  <div className="bg-secondary rounded-lg p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                      {teacher.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground/60">Instrutor</p>
                      <a
                        href={teacher.channel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-accent hover:underline flex items-center gap-2"
                      >
                        {teacher.name}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-4">
              {previousLesson ? (
                <button
                  onClick={() => setLocation(`/lesson/${moduleId}/${previousLesson.id}`)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-border hover:bg-secondary transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Aula Anterior
                </button>
              ) : (
                <div className="flex-1" />
              )}

              {nextLesson ? (
                <button
                  onClick={() => setLocation(`/lesson/${moduleId}/${nextLesson.id}`)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
                >
                  Próxima Aula
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={() => setLocation(`/module/${moduleId}`)}
                  className="flex-1 px-4 py-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  Voltar para o Módulo
                </button>
              )}
            </div>
          </div>

          {/* Sidebar - Module Lessons */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border overflow-hidden sticky top-20">
              <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-4">
                <h3 className="font-bold" style={{ fontFamily: 'Poppins' }}>
                  {module.title}
                </h3>
                <p className="text-xs opacity-80">{module.lessons.length} aulas</p>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {module.lessons.map((l, index) => (
                  <button
                    key={l.id}
                    onClick={() => setLocation(`/lesson/${moduleId}/${l.id}`)}
                    className={`w-full text-left px-4 py-3 border-b border-border transition-colors ${
                      l.id === lessonId
                        ? 'bg-accent/10 text-accent font-semibold'
                        : 'hover:bg-secondary'
                    }`}
                  >
                    <div className="text-xs opacity-70 mb-1">Aula {index + 1}</div>
                    <div className="text-sm truncate">{l.title}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
