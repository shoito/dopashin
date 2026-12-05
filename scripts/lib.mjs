import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const json = p => JSON.parse(read(p));

// content/ の下にある course.json を持つフォルダがコース（chu1, chu2, chu3, juken …）
export function courses() {
  const dir = join(ROOT, 'content');
  return readdirSync(dir, { withFileTypes: true })
    .filter(d => d.isDirectory() && existsSync(join(dir, d.name, 'course.json')))
    .map(d => ({ id: d.name, ...json(`content/${d.name}/course.json`) }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function subjectConfig(course, subject) {
  return json(`content/${course}/${subject}/config.json`);
}

// 教科の問題データ部分の JavaScript（core + generators + banks + ワールド構成）
export function subjectScript(course, subject) {
  const base = `content/${course}/${subject}`;
  const cfg = subjectConfig(course, subject);
  const gen = existsSync(join(ROOT, base, 'generators.js')) ? read(`${base}/generators.js`) : '';
  // include：ほかのコースの図解などを共有する（例 "chu1/science/visuals.js"）
  const inc = (cfg.include || []).map(p => read(`content/${p}`)).join('\n');
  const vis = inc + '\n' + (existsSync(join(ROOT, base, 'visuals.js')) ? read(`${base}/visuals.js`) : '');
  const les = existsSync(join(ROOT, base, 'lessons.js')) ? read(`${base}/lessons.js`) : '';
  const banks = (cfg.banks || []).map(b => {
    const opt = b.era ? { era: b.era } : {};
    return `bank(${JSON.stringify(b.id)},${JSON.stringify(b.name)},${JSON.stringify(read(`${base}/banks/${b.id}.txt`))},${JSON.stringify(b.lead || '')},${JSON.stringify(opt)});`;
  }).join('\n');
  return [
    read('src/engine/core.js'),
    read('src/engine/viz.js'),
    read('src/engine/monsters.js'),
    vis,
    gen,
    banks,
    les,
    `const CONFIG=${JSON.stringify({ storageKey: cfg.storageKey, titles: cfg.titles, dailyGoal: cfg.dailyGoal || 15, speech: !!cfg.speech })};`,
    `const W=${JSON.stringify(cfg.worlds)};`,
    'const ALL=W.flatMap(w=>w.sk);const colOf=id=>W.find(w=>w.sk.includes(id)).col;',
  ].join('\n');
}

export function buildSubject(course, subject) {
  const c = courses().find(x => x.id === course);
  const cfg = subjectConfig(course, subject);
  const script = subjectScript(course, subject) + '\n//--UI--\n' + read('src/engine/game.js');
  const vars = {
    SUBJECT: cfg.name, COURSE: c.name, COURSE_SHORT: c.short, TAGLINE: cfg.tagline,
    BG: cfg.background, MATH_SIZE: cfg.mathSize, STYLE: read('src/engine/style.css'), SCRIPT: script,
  };
  return read('src/engine/template.html').replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in vars)) throw new Error(`template: unknown {{${k}}}`);
    return vars[k];
  });
}

// 入口ページ：公開中のコース（content/）と準備中のコース（site/plan.json）を並べる
export function buildPortal() {
  const live = courses().map(c => ({
    id: c.id, name: c.name, order: c.order ?? 99,
    subjects: c.subjects.map(s => {
      const cfg = subjectConfig(c.id, s);
      return { id: s, name: cfg.name, tagline: cfg.tagline, bg: cfg.background, key: cfg.storageKey };
    }),
  }));
  const planned = json('site/plan.json').filter(p => !live.some(c => c.id === p.id)).map(p => ({ ...p, subjects: [] }));
  const data = { courses: [...live, ...planned].sort((a, b) => a.order - b.order) };
  const vars = { DATA: JSON.stringify(data), ENGINE: read('src/engine/core.js') + read('src/engine/monsters.js') };
  return read('site/index.html').replace(/\{\{(DATA|ENGINE)\}\}/g, (_, k) => vars[k]);
}
