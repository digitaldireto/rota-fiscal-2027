import curriculum from "@/data/curriculum.json";
import official from "@/data/official-questions.json";
import concepts from "@/data/concept-questions.json";
import expandedQuestions from "@/data/question-bank-expansion.json";
export type Role = "analista" | "auditor";
export const roleNames = { analista: "Analista-Tributário", auditor: "Auditor-Fiscal" };
export const EDITAL_URL =
  "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-receita-federal-publica-edital-de-concurso-para-a-carreira-tributaria-e-aduaneira/edital.pdf/view";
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
  const list = subjects.filter((s) => s.role === role);
  const result: PlanSession[] = [];
  let cursor = 0;
  for (let week = 0; week < Math.max(1, Math.min(24, weeks)); week++)
    for (let day = 0; day < safeDays; day++) {
      const index = week * safeDays + day;
      const blocks = minutes >= 90 ? 3 : 2;
      const base = Math.floor(minutes / blocks);
      for (let b = 0; b < blocks; b++) {
        const s = list[cursor % list.length];
        if (!s) continue;
        const topic = s.topics[Math.floor(cursor / list.length) % Math.max(1, s.topics.length)];
        result.push({
          id: `${role}-${index}-${b}`,
          day: index,
          subject: s.name,
          topic: topic?.title ?? s.name,
          minutes: b === blocks - 1 ? minutes - base * (blocks - 1) : base,
          done: false,
          kind: b === blocks - 1 ? "Questões e revisão" : "Teoria e resumo",
        });
        cursor++;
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
  planSettings: { days: 5, weeks: 8, hours: 2 },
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
