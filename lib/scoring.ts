import { questions } from "../data/questions";

type Answer = {
  id: string;
  dimension: string;
  value: number;
};

export function calculateScores(answers: Answer[]) {
  const totals: Record<string, number> = {};

  for (const { dimension, value } of answers) {
    if (!totals[dimension]) totals[dimension] = 0;
    totals[dimension] += value;
  }

  const results: Record<string, number> = {};
  for (const dimension in totals) {
    const max =
      questions.filter((q) => q.dimension === dimension).length * 5;
    results[dimension] = Math.round((totals[dimension] / max) * 100);
  }

  return results;
}
