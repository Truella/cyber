'use client';

// Tiny honest XP + streak store backed by localStorage.
// XP is awarded by real events (correct practice answers, module completion).
// Streak counts consecutive days with real learning activity (days XP was earned).
// Opening the app without doing coursework never extends the streak.

const XP_KEY = 'phishwise:xp';
const DAYS_KEY = 'phishwise:active-days';

function dayString(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function readDays(): string[] {
  try {
    const raw = window.localStorage.getItem(DAYS_KEY);
    const arr = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(arr) ? arr.filter((d) => typeof d === 'string') : [];
  } catch {
    return [];
  }
}

export function getXP(): number {
  try {
    return Number(window.localStorage.getItem(XP_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
}

export function addXP(n: number): number {
  const next = getXP() + n;
  touchActiveDay();
  try {
    window.localStorage.setItem(XP_KEY, String(next));
    window.dispatchEvent(new CustomEvent('phishwise:xp', { detail: next }));
  } catch { /* private mode */ }
  return next;
}

export function touchActiveDay(): void {
  try {
    const days = readDays();
    const today = dayString(new Date());
    if (days[days.length - 1] !== today) {
      days.push(today);
      window.localStorage.setItem(DAYS_KEY, JSON.stringify(days.slice(-60)));
    }
  } catch { /* ignore */ }
}

export function getStreak(): number {
  const days = new Set(readDays());
  let streak = 0;
  const d = new Date();
  // Allow the streak to survive if today hasn't been touched yet.
  if (!days.has(dayString(d))) d.setDate(d.getDate() - 1);
  while (days.has(dayString(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
