import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Target,
  ArrowRight,
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  History,
  RotateCcw,
} from "lucide-react";
import { useStudy } from "@/hooks/use-study";
import { RolePicker, Choice } from "@/components/study-controls";
import {
  availableQuestions,
  createExam,
  scoreExam,
  subjects,
  roleNames,
  type Role,
} from "@/lib/study";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
export const Route = createFileRoute("/simulados")({
  validateSearch: (s: Record<string, unknown>): { disciplina?: string; assunto?: string } => ({
    ...(typeof s["disciplina"] === "string" ? { disciplina: s["disciplina"] } : {}),
    ...(typeof s["assunto"] === "string" ? { assunto: s["assunto"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Simulados — Receita Federal 2027" },
      {
        name: "description",
        content:
          "Monte simulados por cargo, disciplina e assunto. Corrija suas respostas e acompanhe sua evolução.",
      },
      { property: "og:title", content: "Simulados — Receita Federal 2027" },
      { property: "og:description", content: "Pratique com questões oficiais e autorais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Simulados,
});
function Simulados() {
  const { state, setState, ready } = useStudy();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [count, setCount] = useState("10");
  const [confirm, setConfirm] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [error, setError] = useState("");
  const role = state.role;
  const discipline = search.disciplina ?? "all";
  const topic = search.assunto ?? "all";
  const pool = availableQuestions(role, discipline, topic);
  const availableSubjects = subjects.filter((s) => s.role === role);
  const topics = [...new Set(availableQuestions(role, discipline).map((q) => q.topic))];
  const exam = state.exam;
  function changeRole(r: Role) {
    setState((s) => ({ ...s, role: r }));
    navigate({ to: ".", search: {} });
  }
  function start() {
    if (!pool.length) {
      setError("Não há questões para esta seleção. Escolha outra disciplina ou assunto.");
      return;
    }
    const selected = createExam(pool, Number(count));
    setState((s) => ({
      ...s,
      exam: {
        questions: selected,
        answers: {},
        index: 0,
        startedAt: Date.now(),
        finished: false,
        role,
      },
    }));
    setError("");
    setReviewIndex(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function finish() {
    if (!exam) return;
    const score = scoreExam(exam.questions, exam.answers);
    setState((s) => ({
      ...s,
      exam: s.exam ? { ...s.exam, finished: true } : null,
      history: [
        { id: crypto.randomUUID(), role: exam.role, date: new Date().toISOString(), ...score },
        ...s.history,
      ].slice(0, 200),
    }));
    setConfirm(false);
    setReviewIndex(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (exam) {
    const index = exam.finished ? reviewIndex : exam.index;
    const question = exam.questions[index];
    const answered = Object.keys(exam.answers).length;
    const score = scoreExam(exam.questions, exam.answers);
    if (!question) return null;
    const selected = exam.answers[question.id];
    const subjectName =
      subjects.find((s) => s.role === exam.role && s.id === question.subject)?.name ??
      question.subject;
    return (
      <div className="page-wrap">
        <div className="exam-top">
          <div>
            <span className="section-kicker">{roleNames[exam.role].toUpperCase()}</span>
            <h1>{exam.finished ? "Resultado do simulado" : "Seu simulado"}</h1>
          </div>
          <span className="helper">
            <Clock size={14} className="inline" />{" "}
            {exam.finished ? "Concluído" : `${answered} de ${exam.questions.length} respondidas`}
          </span>
        </div>
        {exam.finished && (
          <section className="panel result-summary">
            <div>
              <span className="section-kicker">CADA TENTATIVA É UM APRENDIZADO</span>
              <div className="result-score">
                {score.percent}
                <small>% de acertos</small>
              </div>
              <p>
                {score.correct} acertos · {score.total - score.correct} erros ou não respondidas ·{" "}
                {score.total} questões
              </p>
            </div>
            <button
              className="button button-yellow"
              onClick={() => setState((s) => ({ ...s, exam: null }))}
            >
              <RotateCcw size={17} />
              Novo simulado
            </button>
          </section>
        )}
        <div className="exam-progress">
          <span
            style={{ width: `${exam.finished ? 100 : (answered / exam.questions.length) * 100}%` }}
          />
        </div>
        <section className="panel">
          <div className="question-meta">
            <strong>
              Questão {index + 1} de {exam.questions.length}
            </strong>
            <span>{subjectName}</span>
            <span>{question.origin}</span>
          </div>
          <p className="question-statement">{question.statement}</p>
          <div className="answers" role="group" aria-label="Alternativas">
            {question.options.map((option, i) => (
              <button
                key={i}
                aria-label={`Alternativa ${"ABCDE"[i]}: ${option}`}
                aria-pressed={selected === i}
                disabled={exam.finished}
                className={`answer-option ${selected === i ? "chosen" : ""} ${exam.finished && i === question.answer ? "correct" : ""} ${exam.finished && selected === i && i !== question.answer ? "incorrect" : ""}`}
                onClick={() =>
                  setState((s) => ({
                    ...s,
                    exam: s.exam
                      ? { ...s.exam, answers: { ...s.exam.answers, [question.id]: i } }
                      : null,
                  }))
                }
              >
                <span>{"ABCDE"[i]}</span>
                <span>{option}</span>
              </button>
            ))}
          </div>
          {exam.finished && (
            <div className="explanation">
              <strong>
                {selected === question.answer
                  ? "Resposta correta!"
                  : selected === undefined
                    ? "Questão não respondida."
                    : "Vamos revisar esta questão."}
              </strong>
              <p>{question.explanation}</p>
            </div>
          )}
          <div className="action-row">
            <button
              className="button button-outline"
              disabled={index === 0}
              onClick={() =>
                exam.finished
                  ? setReviewIndex((i) => i - 1)
                  : setState((s) => ({
                      ...s,
                      exam: s.exam ? { ...s.exam, index: s.exam.index - 1 } : null,
                    }))
              }
            >
              <ChevronLeft size={17} />
              Anterior
            </button>
            {index < exam.questions.length - 1 ? (
              <button
                className="button button-primary"
                onClick={() =>
                  exam.finished
                    ? setReviewIndex((i) => i + 1)
                    : setState((s) => ({
                        ...s,
                        exam: s.exam ? { ...s.exam, index: s.exam.index + 1 } : null,
                      }))
                }
              >
                Próxima questão
                <ChevronRight size={17} />
              </button>
            ) : !exam.finished ? (
              <button className="button button-yellow" onClick={() => setConfirm(true)}>
                <CheckCircle2 size={17} />
                Finalizar simulado
              </button>
            ) : (
              <span className="helper">Revisão concluída. Continue praticando!</span>
            )}
          </div>
        </section>
        <div className="question-nav" aria-label="Navegar pelas questões">
          {exam.questions.map((q, i) => (
            <button
              key={q.id}
              className={`${i === index ? "current" : ""} ${exam.answers[q.id] !== undefined ? "answered" : ""}`}
              aria-label={`Ir para questão ${i + 1}`}
              onClick={() =>
                exam.finished
                  ? setReviewIndex(i)
                  : setState((s) => ({ ...s, exam: s.exam ? { ...s.exam, index: i } : null }))
              }
            >
              {i + 1}
            </button>
          ))}
        </div>
        {!exam.finished && (
          <div className="action-row">
            <span className="helper">
              Você pode sair e continuar depois. As respostas ficam salvas neste navegador.
            </span>
            <button className="button button-outline" onClick={() => setConfirm(true)}>
              Encerrar e corrigir
            </button>
          </div>
        )}
        <Dialog open={confirm} onOpenChange={setConfirm}>
          <DialogContent>
            <DialogTitle>Finalizar seu simulado?</DialogTitle>
            <DialogDescription>
              Você respondeu {answered} de {exam.questions.length} questões. Questões em branco
              serão contabilizadas como não acertadas. Depois da correção, as respostas não podem
              ser alteradas.
            </DialogDescription>
            <DialogFooter>
              <button className="button button-outline" onClick={() => setConfirm(false)}>
                Continuar respondendo
              </button>
              <button className="button button-yellow" onClick={finish}>
                Confirmar e corrigir
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }
  return (
    <div className="page-wrap">
      <div className="page-heading">
        <span className="section-kicker">PRATIQUE E EVOLUA</span>
        <h1>Simulados</h1>
        <p>Escolha o seu objetivo, monte seu simulado e transforme a prática em confiança.</p>
      </div>
      <section className="panel">
        <h2>Monte seu simulado</h2>
        <RolePicker compact role={role} onChange={changeRole} />
        <div className="fields-grid">
          <Choice
            label="Disciplina"
            value={discipline}
            onChange={(disciplina) => navigate({ to: ".", search: { disciplina } })}
            options={[
              { value: "all", label: "Todas as disciplinas" },
              ...availableSubjects.map((s) => ({ value: s.id, label: s.name })),
            ]}
          />
          <Choice
            label="Assunto"
            value={topic}
            onChange={(assunto) =>
              navigate({ to: ".", search: { disciplina: discipline, assunto } })
            }
            options={[
              { value: "all", label: "Todos os assuntos disponíveis" },
              ...topics.map((t) => ({ value: t, label: t })),
            ]}
          />
          <Choice
            label="Quantidade de questões"
            value={count}
            onChange={setCount}
            options={["5", "10", "20", "30", "50", "70", "100", "140"].map((n) => ({
              value: n,
              label: `${n} questões`,
            }))}
          />
          <div className="field">
            <span className="field-label">Seu acervo disponível</span>
            <div className="callout" style={{ margin: 0 }}>
              <strong>{pool.length} questões</strong> nesta seleção · sem repetições no mesmo
              simulado.
            </div>
          </div>
        </div>
        <div className="callout warning">
          Questões oficiais da FGV (2023) com gabarito definitivo e exercícios autorais de cálculo.
          Questões antigas refletem a legislação da época; as disciplinas e o plano seguem o edital
          de 2026. Este simulado é para prática, não reproduz a distribuição da prova oficial.
        </div>
        {Number(count) > pool.length && pool.length > 0 && (
          <p className="helper">
            Esta seleção possui {pool.length} questões. Seu simulado terá todas elas, sem duplicar
            questões.
          </p>
        )}
        {error && <p role="alert">{error}</p>}
        <div className="action-row">
          <span className="helper">Sem limite de tempo. Estude no seu ritmo.</span>
          <button
            className="button button-yellow"
            disabled={!ready || !pool.length}
            onClick={start}
          >
            <Target size={18} />
            Gerar simulado
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
      <section className="panel">
        <h2>Seus últimos simulados</h2>
        {state.history.length ? (
          state.history.slice(0, 10).map((h) => (
            <div className="history-row" key={h.id}>
              <span>
                {new Date(h.date).toLocaleDateString("pt-BR")} · {roleNames[h.role]}
                <br />
                {h.correct} de {h.total} questões corretas
              </span>
              <strong>{h.percent}%</strong>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <History size={32} />
            <p>Seu primeiro simulado é o começo da sua evolução.</p>
            <p>Conclua um simulado para acompanhar os resultados aqui.</p>
          </div>
        )}
      </section>
    </div>
  );
}
