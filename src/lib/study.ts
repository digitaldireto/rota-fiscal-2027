import curriculum from "@/data/curriculum.json";
import official from "@/data/official-questions.json";
import concepts from "@/data/concept-questions.json";
import expandedQuestions from "@/data/question-bank-expansion.json";
export type Role = "analista" | "auditor";
export const roleNames = { analista: "Analista-Tributário", auditor: "Auditor-Fiscal" };
export const EDITAL_URL =
  "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-receita-federal-publica-edital-de-concurso-para-a-carreira-tributaria-e-aduaneira/edital.pdf/view";
export const INSCRICAO_URL = "https://portal.conhecimento.fgv.br/?returnUrl=/Home/Inscricoes";
export type Question = {
  id: string;
  role: string;
  subject: string;
  topic: string;
  statement: string;
  options: string[];
  answer: number;
  explanation: string;
  origin: string;
};
export const subjects = curriculum;
// Parameterized exercises have genuinely different data and exact solutions.
function numericQuestions(): Question[] {
  const result: Question[] = [];
  for (const role of ["analista", "auditor"] as const) {
    for (let n = 1; n <= 80; n++) {
      const capital = 1000 + n * 250;
      const months = 2 + (n % 10);
      const rate = 1 + (n % 5);
      const interest = (capital * months * rate) / 100;
      result.push({
        id: `juros-${role}-${n}`,
        role,
        subject: "logica",
        topic: "Porcentagem e juros",
        statement: `Um capital de R$ ${capital.toLocaleString("pt-BR")} é aplicado a juros simples de ${rate}% ao mês durante ${months} meses. Qual é o valor dos juros?`,
        options: [interest, interest + capital, interest * 2, interest / 2, interest + 100].map(
          (v) => `R$ ${v.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`,
        ),
        answer: 0,
        explanation: `Em juros simples, J = C × i × t. Portanto, ${capital} × ${rate / 100} × ${months} = R$ ${interest.toLocaleString("pt-BR")}. A taxa e o período devem estar na mesma unidade.`,
        origin: "Questão autoral · cálculo exato",
      });
      const a = 10 + n,
        b = a + 4,
        c = a + 8;
      result.push({
        id: `media-${role}-${n}`,
        role,
        subject: "logica",
        topic: "Estatística descritiva",
        statement: `Um relatório registra os valores ${a}, ${b} e ${c}. A média aritmética desses três valores é:`,
        options: [b, b + 2, a, c, b * 3].map(String),
        answer: 0,
        explanation: `A média é a soma dos valores dividida pela quantidade: (${a} + ${b} + ${c}) / 3 = ${b}.`,
        origin: "Questão autoral · cálculo exato",
      });
    }
  }
  return result;
}
export const questions: Question[] = [...official, ...concepts, ...expandedQuestions, ...numericQuestions()];
export function availableQuestions(role: Role, subject = "all", topic = "all") {
  return questions.filter(
    (q) =>
      q.role === role &&
      (subject === "all" || q.subject === subject) &&
      (topic === "all" || q.topic === topic),
  );
}
export function createExam(
  pool: Question[],
  count: number,
  random: () => number = Math.random,
): Question[] {
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const v = shuffled[i];
    if (v && shuffled[j]) {
      shuffled[i] = shuffled[j];
      shuffled[j] = v;
    }
  }
  return shuffled.slice(0, Math.min(Math.max(1, Math.floor(count)), pool.length)).map((q) => {
    const options = q.options.map((text, i) => ({ text, correct: i === q.answer }));
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      const v = options[i];
      if (v && options[j]) {
        options[i] = options[j];
        options[j] = v;
      }
    }
    return {
      ...q,
      options: options.map((o) => o.text),
      answer: options.findIndex((o) => o.correct),
    };
  });
}
export function scoreExam(exam: Question[], answers: Record<string, number>) {
  const correct = exam.filter((q) => answers[q.id] === q.answer).length;
  return {
    correct,
    total: exam.length,
    percent: exam.length ? Math.round((correct / exam.length) * 100) : 0,
  };
}
export type PlanSession = {
  id: string;
  day: number;
  subject: string;
  topic: string;
  minutes: number;
  done: boolean;
  kind: string;
};
export function createPlan(role: Role, hours: number, days: number, weeks: number): PlanSession[] {
  const safeDays = Math.max(1, Math.min(7, Math.floor(days)));
  const minutes = Math.max(30, Math.min(480, Math.round(hours * 60)));
  const safeWeeks = Math.max(1, Math.min(24, Math.floor(weeks)));
  const list = subjects.filter((s) => s.role === role);

  // Pontuação potencial por disciplina: questões do edital × peso da questão.
  // Específicas valem 2 pontos; básicas valem 1 ponto.
  const scoreWeights: Record<string, number> =
    role === "auditor"
      ? {
          portugues: 10, ingles: 6, logica: 6, constitucional: 8, administrativo: 8,
          economia: 6, administracao: 6, dados: 10,
          "contabilidade-avancada": 24, auditoria: 20, tributario: 24,
          previdenciario: 20, "legislacao-tributaria": 24, comercio: 24, aduaneira: 24,
        }
      : {
          portugues: 10, ingles: 8, logica: 8, constitucional: 8, administrativo: 8,
          "administracao-financas": 8, dados: 10, contabilidade: 32,
          "tributario-previdenciario": 40, "legislacao-tributaria": 44, aduaneira: 44,
        };

  // Smooth weighted round-robin: distribui o tempo proporcionalmente aos pontos,
  // sem deixar disciplinas de menor peso desaparecerem do ciclo.
  const weighted = list.map((subject) => ({
    subject,
    weight: scoreWeights[subject.id] ?? 1,
    current: 0,
  }));
  const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
  function nextWeightedSubject() {
    if (weighted.length === 0) throw new Error("Nenhuma disciplina encontrada para o cargo.");
    let selected = weighted[0]!;
    for (const item of weighted) {
      item.current += item.weight;
      if (item.current > selected.current) selected = item;
    }
    selected.current -= totalWeight;
    return selected.subject;
  }

  const topicCursor: Record<string, number> = {};
  function nextTopic(subject: (typeof list)[number]) {
    const index = topicCursor[subject.id] ?? 0;
    topicCursor[subject.id] = index + 1;
    return subject.topics[index % Math.max(1, subject.topics.length)]?.title ?? subject.name;
  }

  const result: PlanSession[] = [];
  const recent: { subject: (typeof list)[number]; topic: string }[] = [];
  for (let week = 0; week < safeWeeks; week++) {
    for (let dayOfWeek = 0; dayOfWeek < safeDays; dayOfWeek++) {
      const day = week * safeDays + dayOfWeek;
      const isLastStudyDay = dayOfWeek === safeDays - 1;
      // Reserve 30–60 minutes for a full handwritten answer; with only 30 min/day,
      // alternate the writing practice every other week so it does not consume every final day.
      const isDiscursiveDay = isLastStudyDay && (minutes >= 60 || week % 2 === 1);
      const blocks = isDiscursiveDay && minutes <= 30 ? 1 : minutes >= 90 ? 3 : 2;
      const writingMinutes = isDiscursiveDay
        ? Math.min(60, Math.max(30, Math.round(minutes * 0.4)))
        : 0;
      const studyMinutes = minutes - writingMinutes;
      const percentages = blocks === 3 ? [40, 40, 20] : [65, 35];
      let allocated = 0;
      const todays: { subject: (typeof list)[number]; topic: string }[] = [];

      for (let block = 0; block < blocks; block++) {
        const blockMinutes = isDiscursiveDay
          ? block === blocks - 1
            ? writingMinutes
            : block === blocks - 2
              ? studyMinutes - allocated
              : Math.round(studyMinutes / (blocks - 1))
          : block === blocks - 1
            ? minutes - allocated
            : Math.round((minutes * percentages[block]!) / 100);
        allocated += blockMinutes;

        if (block === blocks - 1 && isDiscursiveDay) {
          const writingSubjectId =
            role === "auditor"
              ? week % 2 === 0 ? "tributario" : "aduaneira"
              : "tributario-previdenciario";
          const writingSubject =
            list.find((subject) => subject.id === writingSubjectId) ?? nextWeightedSubject();
          const writingTopic = nextTopic(writingSubject);
          result.push({
            id: `${role}-${day}-${block}`,
            day,
            subject: writingSubject.name,
            topic: `Treino de resposta: ${writingTopic} (20–30 linhas)`,
            minutes: blockMinutes,
            done: false,
            kind: "Treino discursivo · 20–30 linhas",
          });
          continue;
        }

        if (block === blocks - 1) {
          const target = recent.length
            ? recent[Math.max(0, recent.length - Math.min(4, recent.length))]
            : todays[0];
          const subject = target?.subject ?? nextWeightedSubject();
          const topic = target?.topic ?? nextTopic(subject);
          result.push({
            id: `${role}-${day}-${block}`,
            day,
            subject: subject.name,
            topic,
            minutes: blockMinutes,
            done: false,
            kind: "Questões e revisão",
          });
          continue;
        }

        const subject = nextWeightedSubject();
        const topic = nextTopic(subject);
        todays.push({ subject, topic });
        recent.push({ subject, topic });
        if (recent.length > 14) recent.shift();
        result.push({
          id: `${role}-${day}-${block}`,
          day,
          subject: subject.name,
          topic,
          minutes: blockMinutes,
          done: false,
          kind: block === 0 ? "Teoria ativa e legislação" : "Questões FGV e correção",
        });
      }
    }
  }
  return result;
}
export type ExamState = {
  questions: Question[];
  answers: Record<string, number>;
  index: number;
  startedAt: number;
  finished: boolean;
  role: Role;
};
export type History = {
  id: string;
  role: Role;
  date: string;
  correct: number;
  total: number;
  percent: number;
};
export type SavedState = {
  role: Role;
  exam: ExamState | null;
  history: History[];
  plan: PlanSession[];
  planRole: Role;
  planSettings: { days: number; weeks: number; hours: number };
  read: string[];
};
export const initialState: SavedState = {
  role: "analista",
  exam: null,
  history: [],
  plan: [],
  planRole: "analista",
  planSettings: { days: 5, weeks: 12, hours: 2 },
  read: [],
};
export function parseSaved(text: string | null): SavedState {
  if (!text) return initialState;
  try {
    const s = JSON.parse(text) as SavedState;
    if (
      !s ||
      !["auditor", "analista"].includes(s.role) ||
      !Array.isArray(s.history) ||
      !Array.isArray(s.plan) ||
      !Array.isArray(s.read)
    )
      return initialState;
    const history = s.history.filter(
      (h) =>
        h &&
        ["auditor", "analista"].includes(h.role) &&
        typeof h.date === "string" &&
        Number.isFinite(h.correct) &&
        Number.isFinite(h.total) &&
        Number.isFinite(h.percent),
    );
    const plan = s.plan.filter(
      (p) =>
        p &&
        typeof p.id === "string" &&
        Number.isFinite(p.day) &&
        Number.isFinite(p.minutes) &&
        typeof p.subject === "string" &&
        typeof p.topic === "string",
    );
    const read = s.read.filter((k) => typeof k === "string");
    const config = s.planSettings;
    const planSettings =
      config &&
      Number.isFinite(config.days) &&
      config.days >= 1 &&
      config.days <= 7 &&
      Number.isFinite(config.weeks) &&
      config.weeks >= 1 &&
      config.weeks <= 24
        ? config
        : initialState.planSettings;
    let exam = s.exam;
    if (
      exam &&
      (!Array.isArray(exam.questions) ||
        !exam.questions.length ||
        !exam.answers ||
        !Number.isFinite(exam.index) ||
        !["auditor", "analista"].includes(exam.role) ||
        !exam.questions.every(
          (q) =>
            q &&
            typeof q.id === "string" &&
            typeof q.statement === "string" &&
            Array.isArray(q.options) &&
            q.options.length === 5 &&
            q.options.every((o) => typeof o === "string") &&
            Number.isInteger(q.answer) &&
            q.answer >= 0 &&
            q.answer < 5,
        ))
    )
      exam = null;
    if (exam)
      exam = { ...exam, index: Math.max(0, Math.min(exam.questions.length - 1, exam.index)) };
    return {
      ...initialState,
      ...s,
      history,
      plan,
      read,
      exam,
      planSettings,
      planRole: s.planRole === "auditor" ? "auditor" : "analista",
    };
  } catch {
    return initialState;
  }
}
