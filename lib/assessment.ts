import formA from '@/content/scenarios.form-a.json';
import formB from '@/content/scenarios.form-b.json';

interface Stored {
  id: string;
  module: string;
  channel: string;
  difficulty: number;
  is_phishing: boolean;
  form: string;
  content: unknown;
  question: string;
  options: Array<{ id: string; text: string; correct: boolean; feedback: string }>;
  red_flags: string[];
  explanation: string;
}

export interface AssessmentItem {
  id: string;
  module: string;
  channel: string;
  difficulty: number;
  content: unknown;
  question: string;
  options: Array<{ id: string; text: string }>;
}

function toItem(s: Stored): AssessmentItem {
  return {
    id: s.id,
    module: s.module,
    channel: s.channel,
    difficulty: s.difficulty,
    content: s.content,
    question: s.question,
    options: s.options.map((o) => ({ id: o.id, text: o.text })),
  };
}

export function getFormItems(form: 'A' | 'B'): AssessmentItem[] {
  const src = (form === 'A' ? formA : formB) as Stored[];
  return src.map(toItem);
}

export function scoreAnswers(
  form: 'A' | 'B',
  answers: Array<{ scenario_id: string; chosen_option: string }>
): { score: number; total: number; missedModules: string[] } {
  const src = (form === 'A' ? formA : formB) as Stored[];
  const byId = new Map(src.map((s) => [s.id, s]));
  let score = 0;
  const missed = new Set<string>();
  for (const a of answers) {
    const s = byId.get(a.scenario_id);
    if (!s) continue;
    const opt = s.options.find((o) => o.id === a.chosen_option);
    if (opt?.correct) score++;
    else missed.add(s.module);
  }
  return { score, total: src.length, missedModules: [...missed].sort() };
}
