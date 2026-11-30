import modulesJson from '@/content/modules.json';
import lessonsJson from '@/content/lessons.json';

export interface Module {
  id: string;
  title: string;
  order: number;
  est_minutes: number;
  published: boolean;
}

export interface LessonBlock {
  heading: string;
  body: string;
}

export interface LessonSource {
  name: string;
  url: string;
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
