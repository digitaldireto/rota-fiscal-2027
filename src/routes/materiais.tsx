import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, ChevronDown, ExternalLink, Search } from "lucide-react";
import { useStudy } from "@/hooks/use-study";
import { RolePicker } from "@/components/study-controls";
import { subjects, EDITAL_URL } from "@/lib/study";
import { getApostilaGuide, getTopicStudyNotes } from "@/data/apostila-guides";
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
          Apostilas organizadas por disciplina, com fundamentos, como a FGV cobra, dicas práticas, pegadinhas e revisão.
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
          Abra cada disciplina para
          consultar os tópicos completos do edital e marcar o que já estudou.
        </p>
      </section>
      <div className="materials-list">
        {list.map((s) => {
          const expanded = open.includes(s.id);
          const read = state.read.filter((k) => k.startsWith(`${state.role}-${s.id}-`)).length;
          const guide = getApostilaGuide(s.id, state.role);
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
                  <section className="apostila-intro">
                    <span className="section-kicker">APOSTILA DA DISCIPLINA</span>
                    <p>{guide.purpose}</p>
                    <div className="apostila-columns">
                      <div><h3>Fundamentos para estudar</h3><ul>{guide.foundations.map((item) => <li key={item}>{item}</li>)}</ul></div>
                      <div><h3>Estratégia de preparação</h3><ul>{guide.tips.map((item) => <li key={item}>{item}</li>)}</ul></div>
                    </div>
                  </section>
                  <h3 className="apostila-topic-heading">Conteúdo por assunto</h3>
                  {s.topics.map((t, i) => {
                    const key = `${state.role}-${s.id}-${i}`;
                    const notes = getTopicStudyNotes(s.id, t.title, t.content, state.role);
                    return (
                      <details
                        className="topic-detail"
                        key={key}
                        open={q.length > 0 && t.content.toLowerCase().includes(q.toLowerCase())}
                      >
                        <summary>
                          {i + 1}. {t.title}
                        </summary>
                        <div className="apostila-theory"><b>BASE DO EDITAL</b><p>{notes.overview}</p></div>
                        <div className="apostila-study-grid">
                          <section><h4>Como a FGV cobra</h4><ul>{notes.fgv.map((item) => <li key={item}>{item}</li>)}</ul></section>
                          <section><h4>Dicas para acertar</h4><ul>{notes.tips.map((item) => <li key={item}>{item}</li>)}</ul></section>
                          <section><h4>Pegadinhas e erros comuns</h4><ul>{notes.traps.map((item) => <li key={item}>{item}</li>)}</ul></section>
                        </div>
                        <div className="apostila-revision"><strong>Roteiro de revisão</strong><p>{notes.revision}</p></div>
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
        Os padrões de cobrança e as dicas são orientações pedagógicas, não garantia de repetição de questões. Em matérias legais, confira a redação vigente e as retificações oficiais.
      </div>
    </div>
  );
}
