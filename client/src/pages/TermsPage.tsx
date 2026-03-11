import { Layout } from '@/components/Layout';
import courseData from '../course-data.json';
import { useLocation } from 'wouter';

export default function TermsPage() {
  const [, setLocation] = useLocation();

  const handleModuleSelect = (id: string) => {
    setLocation(`/module/${id}`);
  };

  return (
    <Layout
      modules={courseData.modules}
      onModuleSelect={handleModuleSelect}
    >
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'Poppins' }}>
            {courseData.terms.title}
          </h1>
          <p className="text-lg text-foreground/70">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>

        {/* Content */}
        <div className="bg-card rounded-xl p-8 border border-border mb-12 prose prose-invert max-w-none">
          <div className="space-y-6">
            {/* Main Content */}
            <section>
              <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins' }}>
                Informações Importantes
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                {courseData.terms.content}
              </p>
            </section>

            {/* Disclaimer */}
            <section className="bg-secondary rounded-lg p-6 border-l-4 border-accent">
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Poppins' }}>
                Aviso Legal
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                CodStart é uma plataforma educacional que agrega conteúdo de fontes públicas. Todos os direitos autorais dos vídeos pertencem aos seus respectivos criadores. Utilizamos este conteúdo exclusivamente para fins educacionais e de aprendizado.
              </p>
            </section>

            {/* Content Rights */}
            <section>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Poppins' }}>
                Direitos de Conteúdo
              </h3>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Todos os vídeos apresentados são de autoria dos professores mencionados</li>
                <li>Os links dos vídeos redirecionam para os canais originais no YouTube</li>
                <li>O conteúdo é utilizado com fins educacionais</li>
                <li>Respeitamos os direitos autorais de todos os criadores</li>
              </ul>
            </section>

            {/* Non-Profit Statement */}
            <section className="bg-accent/10 rounded-lg p-6 border border-accent">
              <h3 className="text-lg font-bold mb-3 text-accent" style={{ fontFamily: 'Poppins' }}>
                Plataforma Sem Fins Lucrativos
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                CodStart é mantida como um projeto comunitário sem fins lucrativos. Não há cobranças de qualquer tipo para acessar o conteúdo. O objetivo é democratizar o acesso ao conhecimento de programação para todos.
              </p>
            </section>

            {/* Responsibility */}
            <section>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Poppins' }}>
                Responsabilidade do Usuário
              </h3>
              <p className="text-foreground/80 leading-relaxed mb-3">
                Ao utilizar a plataforma CodStart, você concorda que:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Utilizará o conteúdo exclusivamente para fins educacionais</li>
                <li>Não reproduzirá ou distribuirá o conteúdo sem autorização</li>
                <li>Respeita os direitos autorais dos criadores originais</li>
                <li>Não utilizará a plataforma para fins comerciais</li>
              </ul>
            </section>

            {/* Support */}
            <section>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Poppins' }}>
                Suporte e Feedback
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Se você tiver dúvidas sobre estes termos, encontrar conteúdo que viole direitos autorais, ou tiver sugestões para melhorar a plataforma, entre em contato conosco. Sua opinião é importante para nós.
              </p>
            </section>

            {/* Changes */}
            <section>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Poppins' }}>
                Alterações nos Termos
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Reservamos o direito de alterar estes termos a qualquer momento. Alterações significativas serão comunicadas aos usuários. O uso contínuo da plataforma após alterações implica aceitação dos novos termos.
              </p>
            </section>
          </div>
        </div>

        {/* Acceptance */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8 border border-border mb-12 text-center">
          <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Poppins' }}>
            Ao usar CodStart, você concorda com estes termos
          </h3>
          <p className="text-foreground/70">
            Obrigado por ser parte da comunidade CodStart!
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
