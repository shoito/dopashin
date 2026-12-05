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
  const les = existsSync(join(ROOT, base, 'lessons.js')) ? read(`${base}/lessons.js`) : '';
  const banks = (cfg.banks || []).map(b => {
    const opt = b.era ? { era: b.era } : {};
    return `bank(${JSON.stringify(b.id)},${JSON.stringify(b.name)},${JSON.stringify(read(`${base}/banks/${b.id}.txt`))},${JSON.stringify(b.lead || '')},${JSON.stringify(opt)});`;
  }).join('\n');
  return [
    read('src/engine/core.js'),
    read('src/engine/viz.js'),
    read('src/engine/monsters.js'),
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

export function buildPortal() {
  const list = courses().map(c => ({
    ...c,
    subjects: c.subjects.map(s => ({ id: s, ...subjectConfig(c.id, s) })),
  }));
  const html = list.map(c => `<section class="course"><h2>${c.name}<small>${c.description}</small></h2><div class="rooms">${
    c.subjects.map(s => `<a class="room" href="${c.id}/${s.id}.html" style="--c:${s.background}"><b>${s.name}</b><span>${s.tagline}</span></a>`).join('')
  }</div></section>`).join('\n');
  return read('site/index.html').replace('{{COURSES}}', html);
}
