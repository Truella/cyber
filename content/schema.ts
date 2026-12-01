import { z } from 'zod';

export const ChannelSchema = z.enum(['whatsapp', 'email', 'sms', 'call', 'url']);
export const FormSchema = z.enum(['A', 'B', 'practice']);

export const ScenarioOptionSchema = z.object({
  id: z.string().min(1).max(10),
  text: z.string().min(1).max(300),
  correct: z.boolean(),
  feedback: z.string().min(1).max(600),
});

export const ScenarioSchema = z.object({
  id: z.string().regex(/^S-M[0-8]-[A-Z0-9-]+$/),
  module: z.string().regex(/^M[0-8]$/),
  channel: ChannelSchema,
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  is_phishing: z.boolean(),
  form: FormSchema,
  content: z.record(z.unknown()),
  question: z.string().min(1).max(300),
  options: z.array(ScenarioOptionSchema).min(2).max(4),
  red_flags: z.array(z.string()).max(8),
  explanation: z.string().min(1).max(800),
}).superRefine((s, ctx) => {
  const correctCount = s.options.filter((o) => o.correct).length;
  if (correctCount !== 1) {
    ctx.addIssue({ code: 'custom', message: `${s.id}: exactly one option must be correct` });
  }
  const ids = s.options.map((o) => o.id);
  if (new Set(ids).size !== ids.length) {
    ctx.addIssue({ code: 'custom', message: `${s.id}: option ids must be unique` });
  }
});

export const SourceSchema = z.object({
  key: z.string().regex(/^S[1-9]$/),
  name: z.string().min(1).max(120),
  url: z.string().url().max(300).optional(),
  reviewed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  note: z.string().max(200).optional(),
});

export const TextBlockSchema = z.object({
  type: z.literal('text').optional(),
  heading: z.string().min(1).max(120),
  body: z.string().min(1).max(2000),
});

export const ListBlockSchema = z.object({
  type: z.literal('list'),
  heading: z.string().min(1).max(120),
  style: z.enum(['bullet', 'number']),
  items: z.array(z.string().min(1).max(300)).min(2).max(6),
});

export const KeyPointBlockSchema = z.object({
  type: z.literal('key'),
  heading: z.string().min(1).max(120),
  text: z.string().min(1).max(500),
});

export const CheckpointBlockSchema = z.object({
  type: z.literal('checkpoint'),
  heading: z.string().min(1).max(120),
  question: z.string().min(1).max(300),
  options: z.array(z.string().min(1).max(300)).min(2).max(4),
  answer: z.number().int().min(0).max(3),
  explanation: z.string().min(1).max(600),
});

export const LessonBlockSchema = z.union([TextBlockSchema, ListBlockSchema, KeyPointBlockSchema, CheckpointBlockSchema]);

export const LessonSchema = z.object({
  id: z.string().min(1),
  module: z.string().regex(/^M[0-8]$/),
  order: z.number().int().min(1),
  title: z.string().min(1).max(120),
  blocks: z.array(LessonBlockSchema).min(1).max(10),
  minutes: z.number().int().min(1).max(30),
  sources: z.array(SourceSchema).min(1).max(5),
});

export type Scenario = z.infer<typeof ScenarioSchema>;
export type Lesson = z.infer<typeof LessonSchema>;
