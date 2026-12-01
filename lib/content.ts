import modulesJson from '@/content/modules.json';
import lessonsJson from '@/content/lessons.json';

export interface Module {
  id: string;
  title: string;
  order: number;
  est_minutes: number;
  published: boolean;
}

export interface TextBlock {
  type?: 'text';
  heading: string;
  body: string;
}

export interface ListBlock {
  type: 'list';
  heading: string;
  style: 'bullet' | 'number';
  items: string[];
}

export interface KeyPointBlock {
  type: 'key';
  heading: string;
  text: string;
}

export interface CheckpointBlock {
  type: 'checkpoint';
  heading: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export type LessonBlock = TextBlock | ListBlock | KeyPointBlock | CheckpointBlock;

export interface LessonSource {
  key: string;
  name: string;
  url?: string;
  reviewed: string;
  note?: string;
}

export interface Lesson {
  id: string;
  module: string;
  order: number;
  title: string;
  blocks: LessonBlock[];
  minutes: number;
  sources: LessonSource[];
}

export function getModules(): Module[] {
  return (modulesJson as Module[])
    .filter((m) => m.published)
    .sort((a, b) => a.order - b.order);
}

export function getLessons(moduleId: string): Lesson[] {
  return (lessonsJson as Lesson[])
    .filter((l) => l.module === moduleId)
    .sort((a, b) => a.order - b.order);
}

export function getLesson(lessonId: string): Lesson | null {
  return (lessonsJson as Lesson[]).find((l) => l.id === lessonId) ?? null;
}
