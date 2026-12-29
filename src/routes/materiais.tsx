import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, ChevronDown, ExternalLink, Search } from "lucide-react";
import { useStudy } from "@/hooks/use-study";
import { RolePicker } from "@/components/study-controls";
import { subjects, EDITAL_URL } from "@/lib/study";
export const Route = createFileRoute("/materiais")({
  validateSearch: (s: Record<string, unknown>): { q?: string } =>
    typeof s["q"] === "string" ? { q: s["q"] } : {},
  head: () => ({
    meta: [
      { title: "Materiais de estudo — Receita Federal 2027" },
      {
        name: "description",
        content:
          "Explore o programa do edital de 2026 por cargo, disciplina e assunto. Marque os tópicos estudados.",
      },
      { property: "og:title", content: "Materiais de estudo — Receita Federal 2027" },
      { property: "og:description", content: "Programa de estudos organizado por cargo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Materiais,
});
function Materiais() {
  const { state, setState } = useStudy();
  const { q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [open, setOpen] = useState<string[]>([]);
  const list = subjects.filter(
    (s) =>
      s.role === state.role &&
      (s.name.toLowerCase().includes(q.toLowerCase()) ||
        s.syllabus.toLowerCase().includes(q.toLowerCase())),
  );
  return (
    <div className="page-wrap">
      <div className="page-heading">
        <span className="section-kicker">APRENDA COM DIREÇÃO</span>
        <h1>Materiais de estudo</h1>
        <p>
          O programa do edital, organizado para você saber o que estudar e acompanhar cada assunto.
        </p>
      </div>
      <section className="panel">
        <RolePicker
          compact
          role={state.role}
          onChange={(role) => {
            setState((s) => ({ ...s, role }));
            setOpen([]);
          }}
        />
        <div className="fields-grid">
          <div className="field">
            <label htmlFor="material-search" className="field-label">
              Buscar disciplina ou assunto
            </label>
            <div className="relative">
              <input
                id="material-search"
                className="search-input"
                placeholder="Ex.: crase, tributário, inteligência artificial…"
                value={q}
                onChange={(e) =>
                  navigate({
                    to: ".",
                    search: e.target.value ? { q: e.target.value } : {},
                    replace: true,
                  })
                }
              />
            </div>
          </div>
          <div className="field">
            <span className="field-label">Fonte oficial</span>
            <a className="button button-outline" href={EDITAL_URL} target="_blank" rel="noreferrer">
              Edital Receita Federal · dezembro de 2026
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
        <p className="helper">
          Guia de conteúdo programático, não uma apostila teórica. Abra cada disciplina para
          consultar os tópicos completos do edital e marcar o que já estudou.
        </p>
      </section>
      <div className="materials-list">
        {list.map((s) => {
          const expanded = open.includes(s.id);
          const read = state.read.filter((k) => k.startsWith(`${state.role}-${s.id}-`)).length;
          return (
            <section key={s.id} className="subject-card">
              <button
                className="subject-toggle"
                aria-expanded={expanded}
                onClick={() =>
                  setOpen((a) => (a.includes(s.id) ? a.filter((v) => v !== s.id) : [...a, s.id]))
                }
              >
                <BookOpen size={22} />
                <span>
                  <strong>{s.name}</strong>
                  <small>
                    {s.topics.length} assuntos · {read} estudados
                  </small>
                </span>
                <ChevronDown size={17} style={{ transform: expanded ? "rotate(180deg)" : "" }} />
              </button>
              {expanded && (
                <div className="subject-content">
                  {s.topics.map((t, i) => {
                    const key = `${state.role}-${s.id}-${i}`;
                    return (
                      <details
                        className="topic-detail"
                        key={key}
                        open={q.length > 0 && t.content.toLowerCase().includes(q.toLowerCase())}
                      >
                        <summary>
                          {i + 1}. {t.title}
                        </summary>
                        <p>{t.content}</p>
                        <div className="callout">
                          <strong>Como estudar este assunto</strong>
                          <br />
                          Leia a teoria e, quando houver referência legal, consulte o texto da norma
                          atualizado. Faça um resumo dos conceitos e das exceções. Resolva questões
                          e revise os erros antes de marcar o assunto como estudado.
                        </div>
                        <label className="topic-check">
                          <input
                            type="checkbox"
                            checked={state.read.includes(key)}
                            onChange={() =>
                              setState((v) => ({
                                ...v,
                                read: v.read.includes(key)
                                  ? v.read.filter((k) => k !== key)
                                  : [...v.read, key],
                              }))
                            }
                          />
                          Já estudei este assunto
                        </label>
                      </details>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
      {!list.length && (
        <div className="panel empty-state">
          <Search size={30} />
          Nenhum assunto encontrado. Tente outro termo.
        </div>
      )}
      <div className="callout warning">
        Confira sempre as retificações na página oficial da FGV. O guia foi extraído do edital de
        abertura publicado em 18/12/2026; conteúdos legais devem ser estudados na versão aplicável
        ao concurso.
      </div>
    </div>
  );
}
