import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Play,
  Target,
  BookOpen,
  CalendarDays,
  BarChart3,
  Check,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  HardDrive,
  CircleCheck,
  GraduationCap,
  ExternalLink,
} from "lucide-react";
import building from "@/assets/receita-building.png.asset.json";
import { useStudy } from "@/hooks/use-study";
import { RolePicker } from "@/components/study-controls";
import { questions, subjects, EDITAL_URL, INSCRICAO_URL } from "@/lib/study";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Receita Federal 2027 — Sua preparação começa aqui" },
      {
        name: "description",
        content:
          "Simulados, materiais e plano de estudos para Analista-Tributário e Auditor-Fiscal. Sem login e com progresso salvo no navegador.",
      },
      { property: "og:title", content: "Receita Federal 2027 — Estudos" },
      {
        property: "og:description",
        content: "Sua preparação para a Receita Federal em um só lugar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
function Home() {
  const { state, setState, ready } = useStudy();
  const total = state.history.reduce((n, h) => n + h.total, 0);
  const correct = state.history.reduce((n, h) => n + h.correct, 0);
  const done = state.plan.filter((p) => p.done).length;
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <img
            src={building.url}
            alt="Edifício moderno com fachada de vidro azul da Receita Federal — imagem ilustrativa"
            fetchPriority="high"
          />
        </div>
        <div className="hero-shape" />
        <div className="hero-content">
          <span className="eyebrow">
            <span />
            PREPARAÇÃO PARA O CONCURSO
          </span>
          <h1>
            Receita Federal
            <br />
            <em>2027</em>
          </h1>
          <h2>Sua preparação começa aqui.</h2>
          <p>
            Simulados, materiais e um plano de estudos
            <br className="desktop-break" /> feito para a sua aprovação.
          </p>
          <div className="hero-actions">
            <Link className="button button-yellow hero-button" to="/simulados">
              <Play size={17} fill="currentColor" />
              Começar a estudar
              <ArrowRight size={20} />
            </Link>
            <a
              className="button button-outline hero-button registration-button"
              href={INSCRICAO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir página oficial de inscrição da FGV em nova aba"
            >
              <ExternalLink size={17} />
              Inscreva-se na FGV
            </a>
          </div>
          <p className="registration-deadline">
            Inscrições até 04/02/2027, às 16h (horário de Brasília) · Site oficial da FGV
          </p>
          <div className="hero-trust">
            <ShieldCheck size={16} />
            Gratuito. Sem login. No seu ritmo.
          </div>
        </div>
        <div className="photo-tag">
          <GraduationCap size={18} />
          <span>
            Um objetivo.<strong>Infinitas possibilidades.</strong>
          </span>
        </div>
      </section>
      <div className="content-wrap">
        <section className="career-section">
          <div className="career-title">
            <span className="section-kicker">O PRIMEIRO PASSO É SEU</span>
            <h2>
              Para qual cargo
              <br /> vamos nos preparar?
            </h2>
          </div>
          <RolePicker role={state.role} onChange={(role) => setState((s) => ({ ...s, role }))} />
        </section>
        <section className="tools-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">TUDO PARA SUA PREPARAÇÃO</span>
              <h2>Seu caminho até a aprovação</h2>
            </div>
            <span className="small-note">Um passo de cada vez. Todos os dias.</span>
          </div>
          <div className="tool-grid">
            <Link to="/simulados" className="tool-card simulation-card">
              <div className="tool-icon">
                <Target size={47} />
                <span className="icon-accent">
                  <Sparkles size={18} />
                </span>
              </div>
              <span className="card-tag">PRATIQUE E EVOLUA</span>
              <h3>Simulados</h3>
              <p>
                Escolha o assunto e teste seus
                <br className="desktop-break" /> conhecimentos para o dia da prova.
              </p>
              <div className="card-bottom">
                <span>{questions.length} questões disponíveis</span>
                <span className="round-arrow">
                  <ArrowRight size={21} />
                </span>
              </div>
            </Link>
            <Link to="/materiais" className="tool-card materials-card">
              <div className="tool-icon">
                <BookOpen size={47} />
                <span className="icon-accent">
                  <Check size={20} />
                </span>
              </div>
              <span className="card-tag">APRENDA COM DIREÇÃO</span>
              <h3>Materiais de estudo</h3>
              <p>
                Conteúdo organizado por cargo,
                <br className="desktop-break" /> disciplina e assunto do edital.
              </p>
              <div className="card-bottom">
                <span>Seu conteúdo em um só lugar</span>
                <span className="round-arrow">
                  <ArrowRight size={21} />
                </span>
              </div>
            </Link>
            <Link to="/plano" className="tool-card plan-card">
              <div className="tool-icon">
                <CalendarDays size={47} />
                <span className="icon-accent">
                  <Check size={20} />
                </span>
              </div>
              <span className="card-tag">ORGANIZE SUA ROTINA</span>
              <h3>Plano de estudos</h3>
              <p>
                Um cronograma personalizado para
                <br className="desktop-break" /> transformar dedicação em resultado.
              </p>
              <div className="card-bottom">
                <span>Planeje. Estude. Conquiste.</span>
                <span className="round-arrow">
                  <ArrowRight size={21} />
                </span>
              </div>
            </Link>
          </div>
        </section>
        <section className="progress-section">
          <div className="progress-intro">
            <span className="progress-icon">
              <BarChart3 size={27} />
            </span>
            <div>
              <span className="section-kicker">CADA PASSO CONTA</span>
              <h2>Acompanhe sua evolução</h2>
              <p>Pequenas conquistas. Grandes resultados.</p>
            </div>
            <span className="saved-pill">
              <HardDrive size={13} />
              {ready ? "Salvo no navegador" : "Carregando…"}
            </span>
          </div>
          <div className="stats-grid">
            <div>
              <span>Questões respondidas</span>
              <strong>
                {total}
                <small>questões</small>
              </strong>
              <span className="stat-caption">Sua prática faz a diferença</span>
            </div>
            <div>
              <span>Taxa de acertos</span>
              <strong>
                {total ? Math.round((correct / total) * 100) : 0}
                <small>%</small>
              </strong>
              <span className="stat-caption">Aprenda a cada tentativa</span>
            </div>
            <div>
              <span>Simulados concluídos</span>
              <strong>
                {state.history.length}
                <small>simulados</small>
              </strong>
              <span className="stat-caption">Mais preparo, mais confiança</span>
            </div>
            <div>
              <span>Atividades do plano</span>
              <strong>
                {done}
                <small>concluídas</small>
              </strong>
              <span className="stat-caption">Consistência é o segredo</span>
            </div>
          </div>
        </section>
        <section className="edital-strip">
          <span className="edital-icon">
            <CircleCheck size={23} />
          </span>
          <div>
            <strong>Sua preparação alinhada ao edital</strong>
            <p>
              Disciplinas e assuntos do edital Receita Federal 2026 ·{" "}
              {subjects.filter((s) => s.role === state.role).length} disciplinas para o seu cargo.
            </p>
          </div>
          <a href={EDITAL_URL} target="_blank" rel="noreferrer">
            Consultar edital
            <ChevronRight size={17} />
          </a>
        </section>
        <div className="encouragement">
          <span />
          <p>
            A aprovação é uma construção diária. <strong>Comece hoje.</strong>
          </p>
          <span />
        </div>
      </div>
    </>
  );
}
