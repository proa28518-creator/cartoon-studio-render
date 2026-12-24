// Dumps shot boundaries + caption/number cues from the studio compile (story + words.json)
// Usage: node tools/dump_timing.mjs "<story dir>" "<out.json>"   (run from the engine folder)
import {compile} from './compile.mjs';
import fs from 'node:fs';
import path from 'node:path';
const dir = path.resolve(process.argv[2]);
const outPath = process.argv[3];
const story = JSON.parse(fs.readFileSync(path.join(dir, 'story.json'), 'utf8'));
const wf = path.join(dir, 'words.json');
const heard = fs.existsSync(wf) ? JSON.parse(fs.readFileSync(wf, 'utf8')) : null;
const r = compile(story, heard, dir);
if (r.bad.length) { console.error('BAD:'); r.bad.forEach(b => console.error('  ' + b)); process.exit(1); }
const out = {
  dur: r.film.dur,
  shots: r.film.shots.map((s, i) => ({i: i + 1, a: +s.a.toFixed(3), b: +s.b.toFixed(3), place: story.shots[i].place || '', look: story.shots[i].look || '', say: story.shots[i].say, enter: s.enter ? s.enter.kind : '', music: (story.music && Array.isArray(story.music)) ? story.music : null})),
  caps: r.film.caps.map(c => ({a: +c[0].toFixed(3), b: +c[1].toFixed(3), t: c[2]})),
  numbers: r.film.numbers.map(n => ({on: +n.on.toFixed(3), land: +n.land.toFixed(3), to: +n.to.toFixed(3), value: n.value, before: n.before, after: n.after})),
  titles: r.film.titles.map(t => ({on: +t.on.toFixed(3), to: +t.to.toFixed(3), lines: t.lines})),
};
fs.writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log(`shots: ${out.shots.length}  dur: ${out.dur.toFixed(2)}s  caps: ${out.caps.length}  numbers: ${out.numbers.length}  titles: ${out.titles.length}`);