import formA from '@/content/scenarios.form-a.json';
import formB from '@/content/scenarios.form-b.json';
import m2 from '@/content/scenarios.m2.json';
import m3 from '@/content/scenarios.m3.json';
import m4 from '@/content/scenarios.m4.json';
import misc from '@/content/scenarios.misc.json';

export interface PublicOption {
  id: string;
  text: string;
}

export interface ScenarioPublic {
  id: string;
  module: string;
  channel: 'whatsapp' | 'email' | 'sms' | 'call' | 'url';
  difficulty: number;
  is_phishing: boolean;
  form: string;
  content: Record<string, unknown>;
  question: string;
  options: PublicOption[];
  red_flags: string[];
  explanation: string;
}

interface StoredScenario extends Omit<ScenarioPublic, 'options'> {
  options: Array<{ id: string; text: string; correct: boolean; feedback: string }>;
}

const ALL: StoredScenario[] = [
  ...(formA as StoredScenario[]),
  ...(formB as StoredScenario[]),
  ...(m2 as StoredScenario[]),
  ...(m3 as StoredScenario[]),
  ...(m4 as StoredScenario[]),
  ...(misc as StoredScenario[]),
];

export function getPracticeScenarios(moduleId?: string): ScenarioPublic[] {
  return ALL.filter(
    (s) => s.form === 'practice' && (!moduleId || s.module === moduleId)
  ).map(toPublic);
}

export function getScenarioPublic(id: string): ScenarioPublic | null {
  const s = ALL.find((x) => x.id === id);
  return s ? toPublic(s) : null;
}

export function checkAnswer(
  id: string,
  chosen: string
): { correct: boolean; feedback: string; red_flags: string[]; explanation: string } | null {
  const s = ALL.find((x) => x.id === id);
  if (!s) return null;
  const opt = s.options.find((o) => o.id === chosen);
  if (!opt) return null;
  return {
    correct: opt.correct,
    feedback: opt.feedback,
    red_flags: s.red_flags,
    explanation: s.explanation,
  };
}

function toPublic(s: StoredScenario): ScenarioPublic {
  return {
    id: s.id,
    module: s.module,
    channel: s.channel,
    difficulty: s.difficulty,
    is_phishing: s.is_phishing,
    form: s.form,
    content: s.content,
    question: s.question,
    options: s.options.map((o) => ({ id: o.id, text: o.text })),
    red_flags: s.red_flags,
    explanation: s.explanation,
  };
}
