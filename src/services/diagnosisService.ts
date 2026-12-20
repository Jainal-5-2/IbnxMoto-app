import { DiagnosisFlow, FlowQuestion } from '../types';

export const getQuestion = (flow: DiagnosisFlow, id: string): FlowQuestion | undefined =>
  flow.questions.find((q) => q.id === id);

/** Longest path (in questions) from the start. Used for the progress bar. */
export function maxDepth(flow: DiagnosisFlow): number {
  const walk = (qid: string, seen: string[]): number => {
    if (seen.includes(qid)) return 0;
    const q = getQuestion(flow, qid);
    if (!q) return 0;
    let best = 0;
    q.options.forEach((o) => {
      if (o.next.questionId) best = Math.max(best, walk(o.next.questionId, [...seen, qid]));
    });
    return 1 + best;
  };
  return Math.max(1, walk(flow.startQuestionId, []));
}
