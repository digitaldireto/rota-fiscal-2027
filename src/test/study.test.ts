import { describe, it, expect } from "vitest";
import {
  availableQuestions,
  createExam,
  createPlan,
  scoreExam,
  parseSaved,
  initialState,
  subjects,
  questions,
} from "@/lib/study";
describe("Regras de estudo", () => {
  it("mantém acervo com cinco alternativas distintas e resposta válida", () => {
    expect(questions.length).toBeGreaterThan(650);
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
    for (const q of questions) {
      expect(q.options).toHaveLength(5);
      expect(new Set(q.options).size, q.id).toBe(5);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(5);
      expect(
        subjects.some((s) => s.role === q.role && s.id === q.subject),
        q.id,
      ).toBe(true);
    }
  });
  it("organiza todos os 14 tópicos contábeis do Analista", () => {
    expect(
      subjects.find((s) => s.role === "analista" && s.id === "contabilidade")?.topics,
    ).toHaveLength(14);
  });
  it("filtra questões pelo cargo, disciplina e assunto escolhidos", () => {
    const pool = availableQuestions("analista", "logica", "Porcentagem e juros");
    expect(pool.length).toBe(80);
    expect(
      pool.every(
        (q) => q.role === "analista" && q.subject === "logica" && q.topic === "Porcentagem e juros",
      ),
    ).toBe(true);
  });
  it("respeita quantidade e não repete questões mesmo com pedido maior que o acervo", () => {
    const pool = availableQuestions("auditor", "ingles");
    const exam = createExam(pool, 100);
    expect(exam.length).toBe(pool.length);
    expect(new Set(exam.map((q) => q.id)).size).toBe(exam.length);
    expect(createExam(pool, 5)).toHaveLength(5);
  });
  it("mantém a resposta correta ao embaralhar alternativas", () => {
    const pool = availableQuestions("analista", "logica", "Porcentagem e juros").slice(0, 3);
    for (const q of createExam(pool, 3, () => 0.4)) {
      expect(q.options[q.answer]).toBe(pool.find((v) => v.id === q.id)?.options[0]);
    }
  });
  it("corrige respostas e considera questões em branco não acertadas", () => {
    const exam = createExam(availableQuestions("analista"), 5);
    const first = exam[0];
    expect(first).toBeDefined();
    const score = scoreExam(exam, { [first!.id]: first!.answer });
    expect(score).toEqual({ correct: 1, total: 5, percent: 20 });
  });
  it("gera plano para cargo escolhido, respeita dias e horas", () => {
    const plan = createPlan("auditor", 2, 5, 4);
    expect(new Set(plan.map((p) => p.day)).size).toBe(20);
    expect(plan.filter((p) => p.day === 0).reduce((n, p) => n + p.minutes, 0)).toBe(120);
    expect(
      plan.every((p) => subjects.some((s) => s.role === "auditor" && s.name === p.subject)),
    ).toBe(true);
    expect(plan.some((p) => p.kind === "Questões e revisão")).toBe(true);
  });
  it("prioriza disciplinas pelo peso do edital e inclui treino discursivo semanal", () => {
    for (const role of ["auditor", "analista"] as const) {
      const plan = createPlan(role, 2, 5, 4);
      const writing = plan.filter((p) => p.kind.startsWith("Treino discursivo"));
      expect(writing).toHaveLength(4);
      expect(plan.filter((p) => p.day === 0).reduce((n, p) => n + p.minutes, 0)).toBe(120);
      const specificIds =
        role === "auditor"
          ? ["contabilidade-avancada", "auditoria", "tributario", "previdenciario", "legislacao-tributaria", "comercio", "aduaneira"]
          : ["contabilidade", "tributario-previdenciario", "legislacao-tributaria", "aduaneira"];
      const specificNames = subjects
        .filter((subject) => subject.role === role && specificIds.includes(subject.id))
        .map((subject) => subject.name);
      const content = plan.filter((p) => p.kind === "Teoria ativa e legislação" || p.kind === "Questões FGV e correção");
      const specificSessions = content.filter((p) => specificNames.includes(p.subject)).length;
      expect(specificSessions / content.length).toBeGreaterThan(0.68);
      expect(writing.every((p) => p.topic.includes("20–30 linhas"))).toBe(true);
    }
  });
  it("adapta o treino discursivo a rotinas curtas sem ultrapassar o tempo diário", () => {
    const plan = createPlan("analista", 0.5, 5, 4);
    expect(plan.filter((p) => p.kind.startsWith("Treino discursivo"))).toHaveLength(2);
    for (let day = 0; day < 20; day++) {
      expect(plan.filter((p) => p.day === day).reduce((n, p) => n + p.minutes, 0)).toBe(30);
    }
  });
  it("recupera dados salvos e trata conteúdo inválido sem travar", () => {
    expect(parseSaved("invalid")).toEqual(initialState);
    expect(parseSaved(JSON.stringify({ ...initialState, role: "auditor" })).role).toBe("auditor");
    expect(parseSaved('{"role":"analista"}')).toEqual(initialState);
  });
});
