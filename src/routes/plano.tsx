import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { CalendarDays, CheckCircle2, Printer, RefreshCw } from "lucide-react";
import { useStudy } from "@/hooks/use-study";
import { RolePicker, Choice } from "@/components/study-controls";
import { createPlan, roleNames, type Role } from "@/lib/study";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
export const Route = createFileRoute("/plano")({
  validateSearch: (s: Record<string, unknown>): { semana?: number } =>
    typeof s["semana"] === "number" ? { semana: s["semana"] } : {},
  head: () => ({
    meta: [
      { title: "Plano de estudos — Receita Federal 2027" },
      {
        name: "description",
        content:
          "Crie seu cronograma por cargo, disponibilidade e duração. Organize teoria, revisão e questões.",
      },
      { property: "og:title", content: "Plano de estudos — Receita Federal 2027" },
      { property: "og:description", content: "Sua preparação organizada por semana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Plano,
});
function Plano() {
  const { state, setState, ready } = useStudy();
  const [role, setRole] = useState<Role>(state.role);
  const [hours, setHours] = useState("2");
  const [days, setDays] = useState("5");
  const [weeks, setWeeks] = useState("12");
  const [confirm, setConfirm] = useState(false);
  const hasPlan = state.plan.length > 0;
  useEffect(() => {
    if (ready) {
      setRole(hasPlan ? state.planRole : state.role);
      if (hasPlan) {
        setHours(String(state.planSettings.hours));
        setDays(String(state.planSettings.days));
        setWeeks(String(state.planSettings.weeks));
      }
    }
  }, [ready, hasPlan, state.planRole, state.role, state.planSettings]);
  const { semana = 1 } = Route.useSearch();
  const navigate = Route.useNavigate();
  const totalWeeks = state.planSettings.weeks;
  const week = Math.max(1, Math.min(totalWeeks || 1, Math.floor(semana)));
  const done = state.plan.filter((p) => p.done).length;
  // Persisted availability determines the weekly groups; editing inputs never changes an existing schedule.
  const savedDays = state.plan.length ? Math.max(...state.plan.map((p) => p.day)) + 1 : 0;
  const savedDaysPerWeek = state.planSettings.days;
  const weekCount = Math.ceil(savedDays / savedDaysPerWeek);
  const actualWeek = Math.max(1, Math.min(weekCount || 1, week));
  const visibleDays = [
    ...new Set(
      state.plan
        .filter(
          (p) =>
            p.day >= (actualWeek - 1) * savedDaysPerWeek && p.day < actualWeek * savedDaysPerWeek,
        )
        .map((p) => p.day),
    ),
  ];
  function generate() {
    setState((s) => ({
      ...s,
      plan: createPlan(role, Number(hours), Number(days), Number(weeks)),
      planRole: role,
      planSettings: { days: Number(days), weeks: Number(weeks), hours: Number(hours) },
    }));
    setConfirm(false);
    navigate({ to: ".", search: { semana: 1 } });
  }
  return (
    <div className="page-wrap">
      <div className="page-heading">
        <span className="section-kicker">ORGANIZE SUA ROTINA</span>
        <h1>Plano de estudos</h1>
        <p>Um objetivo claro e uma rotina possível. Seu plano começa com o tempo que você tem.</p>
      </div>
      <section className="panel plan-exam-guide">
        <span className="section-kicker">ESTRATÉGIA BASEADA NO EDITAL 1/2026</span>
        <h2 style={{ marginTop: 9 }}>Onde concentrar seu tempo</h2>
        <div className="callout">
          A prova objetiva tem 60 questões básicas com peso 1 e 80 específicas com peso 2.
          Portanto, os conhecimentos específicos representam 160 dos 220 pontos. Para não ser
          eliminado, é preciso alcançar pelo menos 50% em cada módulo e não zerar nenhuma disciplina.
          O edital não fixa quantidade de questões por subassunto; por isso, o plano percorre o conteúdo
          programático e usa questões e revisões para reforçar os pontos de maior dificuldade.
        </div>
        <div className="plan-priority-grid">
          <div className="plan-priority-card">
            <h3>Específicos · prioridade máxima</h3>
            <p className="helper">Cada questão vale 2 pontos.</p>
            <ul>
              {(role === "auditor"
                ? [
                    ["Contabilidade Geral e Avançada", 12, 24],
                    ["Direito Tributário", 12, 24],
                    ["Legislação Tributária", 12, 24],
                    ["Comércio Internacional", 12, 24],
                    ["Legislação Aduaneira", 12, 24],
                    ["Auditoria", 10, 20],
                    ["Direito Previdenciário", 10, 20],
                  ]
                : [
                    ["Legislação Tributária", 22, 44],
                    ["Legislação Aduaneira", 22, 44],
                    ["Direito Tributário e Previdenciário", 20, 40],
                    ["Contabilidade Geral", 16, 32],
                  ]
              ).map(([name, questions, points]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{questions} questões · {points} pontos</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="plan-priority-card">
            <h3>Básicos · manutenção obrigatória</h3>
            <p className="helper">Cada questão vale 1 ponto. Não deixe nenhuma disciplina zerada.</p>
            <ul>
              {(role === "auditor"
                ? [
                    ["Língua Portuguesa", 10],
                    ["Fluência em Dados", 10],
                    ["Direito Constitucional", 8],
                    ["Direito Administrativo", 8],
                    ["Língua Inglesa", 6],
                    ["Raciocínio Lógico e Estatística", 6],
                    ["Economia e Finanças Públicas", 6],
                    ["Administração Geral e Pública", 6],
                  ]
                : [
                    ["Língua Portuguesa", 10],
                    ["Fluência em Dados", 10],
                    ["Língua Inglesa", 8],
                    ["Raciocínio Lógico e Estatística", 8],
                    ["Direito Constitucional", 8],
                    ["Direito Administrativo", 8],
                    ["Administração Geral e Pública e Finanças Públicas", 8],
                  ]
              ).map(([name, questions]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{questions} questões · {questions} pontos</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="plan-discursive-note">
          <strong>Prova discursiva:</strong>{" "}
          {role === "auditor"
            ? "duas respostas de 20 a 30 linhas: uma de Direito Tributário e outra de Legislação Aduaneira."
            : "uma resposta de 20 a 30 linhas sobre Direito Tributário e Previdenciário."}
          {" "}O cronograma reserva um treino discursivo por semana (quinzenal nas rotinas de 30 minutos por dia).
          A nota mínima na discursiva é 50% da pontuação total.
        </p>
      </section>
      <section className="panel plan-config">
        <h2>Personalize sua preparação</h2>
        <RolePicker compact role={role} onChange={setRole} />
        <div className="plan-options">
          <Choice
            label="Horas por dia"
            value={hours}
            onChange={setHours}
            options={["0.5", "1", "1.5", "2", "3", "4", "6", "8"].map((n) => ({
              value: n,
              label: `${n.replace(".", ",")} ${n === "1" ? "hora" : "horas"} por dia`,
            }))}
          />
          <Choice
            label="Dias de estudo por semana"
            value={days}
            onChange={setDays}
            options={["2", "3", "4", "5", "6", "7"].map((n) => ({
              value: n,
              label: `${n} dias por semana`,
            }))}
          />
          <Choice
            label="Duração do plano"
            value={weeks}
            onChange={setWeeks}
            options={["4", "8", "10", "12"].map((n) => ({ value: n, label: `${n} semanas` }))}
          />
        </div>
        <div className="callout">
          A distribuição considera a pontuação de cada disciplina no edital: os específicos recebem
          mais tempo porque cada questão vale o dobro. O ciclo alterna teoria, questões, revisão
          espaçada e treino discursivo semanal (quinzenal nas rotinas de 30 minutos por dia).
        </div>
        <div className="action-row">
          <span className="helper">
            {Number(hours) * Number(days)} horas semanais · teoria, questões e revisão
          </span>
          <button
            className="button button-yellow"
            disabled={!ready}
            onClick={() => (state.plan.length ? setConfirm(true) : generate())}
          >
            <CalendarDays size={17} />
            {state.plan.length ? "Gerar novo plano" : "Gerar plano de estudos"}
          </button>
        </div>
      </section>
      {state.plan.length > 0 ? (
        <>
          <section className="panel">
            <div className="result-summary">
              <div>
                <span className="section-kicker">SEU COMPROMISSO COM O FUTURO</span>
                <h2 style={{ marginTop: 9, marginBottom: 8 }}>{roleNames[state.planRole]}</h2>
                <p>
                  {done} de {state.plan.length} atividades concluídas ·{" "}
                  {Math.round((done / state.plan.length) * 100)}% do plano
                </p>
              </div>
              <button className="button button-outline" onClick={() => window.print()}>
                <Printer size={16} />
                Imprimir plano
              </button>
            </div>
            <div className="exam-progress" style={{ marginTop: 22, marginBottom: 0 }}>
              <span style={{ width: `${(done / state.plan.length) * 100}%` }} />
            </div>
          </section>
          <div className="week-nav" aria-label="Semanas do cronograma">
            {Array.from({ length: weekCount }, (_, i) => (
              <Link
                key={i}
                to="/plano"
                search={{ semana: i + 1 }}
                className={actualWeek === i + 1 ? "active" : ""}
              >
                Semana {i + 1}
              </Link>
            ))}
          </div>
          <p className="helper" style={{ marginBottom: 16 }}>
            Seu cronograma segue a disponibilidade semanal escolhida. Distribua estes dias na sua
            semana e reserve os demais para descanso.
          </p>
          {visibleDays.map((day) => (
            <section className="schedule-day" key={day}>
              <h3>
                Dia de estudo {day + 1}{" "}
                <span className="helper">
                  · {state.plan.filter((p) => p.day === day).reduce((n, p) => n + p.minutes, 0)}{" "}
                  minutos
                </span>
              </h3>
              {state.plan
                .filter((p) => p.day === day)
                .map((p) => (
                  <label key={p.id} className={`schedule-session ${p.done ? "completed" : ""}`}>
                    <input
                      type="checkbox"
                      aria-label={`Concluir ${p.subject} no dia ${day + 1}: ${p.kind}`}
                      checked={p.done}
                      onChange={() =>
                        setState((s) => ({
                          ...s,
                          plan: s.plan.map((v) => (v.id === p.id ? { ...v, done: !v.done } : v)),
                        }))
                      }
                    />
                    <div>
                      <strong>{p.subject}</strong>
                      <p>{p.topic}</p>
                    </div>
                    <small>
                      {p.kind}
                      <br />
                      {p.minutes} min
                    </small>
                  </label>
                ))}
            </section>
          ))}
        </>
      ) : (
        <section className="panel empty-state">
          <CheckCircle2 size={36} />
          <p>Uma rotina bem organizada deixa o caminho mais leve.</p>
          <p>Escolha seu cargo e sua disponibilidade para gerar seu plano.</p>
        </section>
      )}
      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent>
          <DialogTitle>Substituir seu plano de estudos?</DialogTitle>
          <DialogDescription>
            O cronograma atual e as marcações de atividades concluídas serão substituídos. Seu
            histórico de simulados e os assuntos estudados serão mantidos.
          </DialogDescription>
          <DialogFooter>
            <button className="button button-outline" onClick={() => setConfirm(false)}>
              Manter meu plano
            </button>
            <button className="button button-yellow" onClick={generate}>
              <RefreshCw size={15} />
              Substituir plano
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
