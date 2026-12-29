// The plan of the talk: it fits the slot, every scene has the time it needs, every scene leads to the next, and the speaker reads their own words.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseTake } from '../js/script.js';
import { SETS, SLOT, EXTRA, SAY, wordsOf } from '../js/sets.js';
import { NOTES, PLANNED, sayOf } from '../js/notes.js';
import { need, needs, plans } from '../js/plan.js';
import { SCENES, ROWS } from '../js/engine.js';
import '../js/scenes.js';
import { QUESTIONS, railOf, asked } from '../js/rail.js';

const LANGS = ['de', 'en'], STAGES = ['long', 'short', 'long-clock', 'short-clock'], take = (id, lang) => { const s = ROWS[id]; return s && parseTake(s[lang]); };

test('the plan leaves at least five minutes of the slot for questions', () => { for (const set of STAGES) assert.ok(plans(set) <= SLOT[set] - 5, `${set}: ${plans(set)} of ${SLOT[set]}`); });
test('every scene has the minutes it needs', () => { for (const set of STAGES) for (const lang of LANGS) for (const id of SETS[set]) { const m = need(id, set, lang); assert.ok(m <= NOTES[id].min[set], `${set}/${lang}/${id} needs ${m.toFixed(1)}, has ${NOTES[id].min[set]}`); } });
test('a fifth of the plan is there to breathe', () => { for (const set of STAGES) for (const lang of LANGS) assert.ok(needs(set, lang) <= 0.8 * plans(set), `${set}/${lang}: ${needs(set, lang).toFixed(1)} of ${plans(set)}`); });
test('what the plan counts on is there', () => { for (const set of STAGES) for (const [k, ids] of Object.entries(PLANNED[set])) for (const id of ids) for (const lang of LANGS) { assert.ok(NOTES[id][lang][k], `${id}: ${k}`); if (k === 'you') assert.doesNotMatch(NOTES[id][lang][k], /\?$/, `${id}: the story is still an idea`); } });

test('every scene has a bridge to the scene that follows, and to no other', () => {
  for (const id of new Set(STAGES.flatMap((set) => SETS[set]))) { const next = [...new Set(STAGES.filter((set) => SETS[set].includes(id)).map((set) => SETS[set][SETS[set].indexOf(id) + 1]).filter(Boolean))].sort(); for (const lang of LANGS) assert.deepEqual(Object.keys(NOTES[id][lang].next || {}).sort(), next, `${lang}/${id}`); }
});

test('the speaker reads real spelling, and nothing that talks about them', () => {
  for (const s of Object.values(ROWS)) for (const lang of LANGS) {
    const p = take(s.id, lang), sounds = [...s[lang].matchAll(/\[([^|\]]*)\|([^\]]*)\]/g)].filter((m) => m[1] !== m[2]).map((m) => m[2]);
    for (const c of Object.keys(p.here).filter((x) => !p.auto.includes(x))) { const w = wordsOf(p, s.id, lang, c); for (const x of sounds) assert.ok(!w.includes(x), `${lang}/${s.id}/${c}: ${x}`); if (s.id !== 'who') assert.doesNotMatch(w, /\bRalf\b/, `${lang}/${s.id}/${c}`); assert.doesNotMatch(w, /\bFilm\b/i, `${lang}/${s.id}/${c}: on stage there is no film`); }
  }
});
test('the speaker’s own words belong to cues that exist', () => { for (const [id, all] of Object.entries(SAY)) for (const lang of LANGS) for (const c of Object.keys(all[lang])) assert.ok(c in take(id, lang).here, `${id}/${c}`); });

test('a title that asks first is answered by a later cue', () => {
  const first = (id) => ROWS[id]?.first || SCENES[id].first, asks = Object.keys(SCENES).filter(first).map((id) => [id, { first: first(id) }]); for (const id of ['ab', 'shannon', 'wrong']) assert.ok(first(id), `${id} would give its answer away`);
  for (const [id, d] of asks) for (const lang of LANGS) { const all = take(id, lang) ? Object.keys(take(id, lang).here) : EXTRA[id].cues; assert.ok(all.indexOf(d.first.at) >= (ROWS[id] ? 1 : 0), `${id}: ${d.first.at}`); assert.match(d.first[lang], /\?$/); }
});

test('every scene on stage has a title and something to click through', () => { for (const id of new Set(STAGES.flatMap((set) => SETS[set]))) for (const lang of LANGS) { assert.ok((ROWS[id] || SCENES[id]).title?.[lang], `${id}: title`); const all = ROWS[id] ? Object.keys(take(id, lang).marks) : EXTRA[id]?.cues || []; assert.ok(all.length, `${id}: cues`); if (!ROWS[id]) for (const c of all) assert.ok(EXTRA[id].say[lang][c], `${id}/${lang}: ${c}`); } });

test('the third part answers one question after the other, in every version', () => {
  const part = ROWS && Object.values(ROWS).filter((s) => s.ch === 'loop').map((s) => s.id); for (const id of part) assert.ok(railOf(id) >= 0, `${id} answers no question`);
  for (const set of ['film', ...STAGES]) { const steps = SETS[set].map(railOf).filter((i) => i >= 0); assert.deepEqual(steps, [...steps].sort((a, b) => a - b), set); assert.deepEqual(asked(SETS[set]).flatMap((on, i) => (on ? [i] : [])), [...new Set(steps)], set); }
  for (const q of QUESTIONS) for (const lang of LANGS) assert.match(q[lang], /\?$/);
});
test('the promise of the race is kept in the version for 45 minutes', () => { assert.ok(SETS.short.includes('asks')); assert.ok(PLANNED.short.ask.some((id) => SETS.short.includes(id))); });
test('a point for a missing scene shows up only where that scene is missing', () => {
  const tied = Object.entries(NOTES).flatMap(([id, n]) => LANGS.flatMap((lang) => n[lang].say.filter((x) => typeof x !== 'string').map(([gone, text]) => [id, lang, gone, text]))); assert.ok(tied.length >= 6);
  for (const [id, lang, gone, text] of tied) { assert.ok(ROWS[gone], gone); const shown = STAGES.filter((set) => SETS[set].includes(id)).map((set) => [SETS[set].includes(gone), sayOf(NOTES[id][lang], SETS[set]).includes(text)]); for (const [there, says] of shown) assert.equal(says, !there, `${lang}/${id}`); assert.ok(shown.some(([, says]) => says), `${lang}/${id}: nobody would ever read it`); }
});
