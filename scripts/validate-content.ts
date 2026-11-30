import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { ScenarioSchema, LessonSchema } from '../content/schema';

const CONTENT_DIR = join(__dirname, '../content');

function loadJson(name: string): unknown {
  return JSON.parse(readFileSync(join(CONTENT_DIR, name), 'utf8'));
}

let failed = false;
function fail(msg: string) {
  console.error(`ERROR: ${msg}`);
  failed = true;
}

// Lessons
const lessons = loadJson('lessons.json') as unknown[];
console.log(`Lessons: ${lessons.length}`);
for (const l of lessons) {
  const r = LessonSchema.safeParse(l);
  if (!r.success) fail(`Lesson invalid: ${JSON.stringify(l).slice(0, 80)} ${r.error.message}`);
}

// Scenarios: all scenarios.*.json
const files = readdirSync(CONTENT_DIR).filter(
  (f) => f.startsWith('scenarios.') && f.endsWith('.json')
);
let all: Array<Record<string, unknown>> = [];
for (const f of files) {
  const arr = loadJson(f) as Array<Record<string, unknown>>;
  console.log(`${f}: ${arr.length}`);
  all = all.concat(arr.map((s) => ({ ...s, __file: f })));
}

for (const s of all) {
  const { __file, ...rest } = s;
  const r = ScenarioSchema.safeParse(rest);
  if (!r.success) fail(`${__file} ${(s as { id: string }).id} invalid: ${r.error.message}`);
  const blob = JSON.stringify(s);
  if (/\bsafe\b/i.test(blob)) fail(`${(s as { id: string }).id} contains forbidden word "safe"`);
}

const practice = all.filter((s) => s.form === 'practice');
const formA = all.filter((s) => s.form === 'A');
const formB = all.filter((s) => s.form === 'B');

const count = (mod: string) =>
  practice.filter((s) => s.module === mod).length;
console.log(`Practice M2=${count('M2')} M3=${count('M3')} M4=${count('M4')} total=${practice.length}`);
console.log(`Form A=${formA.length} Form B=${formB.length} total=${all.length}`);

if (count('M2') < 8) fail('M2 needs >= 8 practice scenarios');
if (count('M3') < 8) fail('M3 needs >= 8 practice scenarios');
if (count('M4') < 8) fail('M4 needs >= 8 practice scenarios');
if (formA.length < 5) fail('Form A needs >= 5 scenarios');
if (formB.length < 5) fail('Form B needs >= 5 scenarios');

// A/B parity: same count, difficulty and module spread.
const dist = (rows: Array<Record<string, unknown>>) => {
  const d: Record<string, number> = {};
  for (const r of rows) d[String(r.difficulty)] = (d[String(r.difficulty)] ?? 0) + 1;
  return d;
};
const mods = (rows: Array<Record<string, unknown>>) => {
  const m: Record<string, number> = {};
  for (const r of rows) m[String(r.module)] = (m[String(r.module)] ?? 0) + 1;
  return m;
};
console.log(`Form A difficulty: ${JSON.stringify(dist(formA))} modules: ${JSON.stringify(mods(formA))}`);
console.log(`Form B difficulty: ${JSON.stringify(dist(formB))} modules: ${JSON.stringify(mods(formB))}`);
if (formA.length !== formB.length) fail('Forms A and B must have same number of items');
if (JSON.stringify(dist(formA)) !== JSON.stringify(dist(formB))) fail('Forms A/B difficulty spread differs');
if (JSON.stringify(mods(formA)) !== JSON.stringify(mods(formB))) fail('Forms A/B module spread differs');

// Genuine + fraudulent mix
const phishing = all.filter((s) => s.is_phishing).length;
const genuine = all.length - phishing;
console.log(`Phishing=${phishing} Genuine=${genuine}`);
if (phishing === 0 || genuine === 0) fail('Need mix of genuine and fraudulent items');

if (failed) {
  console.error('Content validation FAILED');
  process.exit(1);
}
console.log('Content validation PASSED');
