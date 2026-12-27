// What a viewer's LLM gets to read is the talk as it is now, and the button names every file of it.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { texts, plain } from '../tools/texts.mjs';
import { HOME, FILES, fileOf, prompt, button } from '../js/ask.js';
import { TAKE, cells } from '../js/qr.js';

const T = texts();
test('the text files are up to date (node tools/texts.mjs)', () => { for (const [f, t] of Object.entries(T)) assert.equal(fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), t, f); assert.deepEqual(fs.readdirSync(new URL('../text/', import.meta.url)).map((f) => `text/${f}`).sort(), Object.keys(T).sort()); });
test('every file is plain text and says which page a person can open', () => { for (const [f, t] of Object.entries(T)) { assert.match(f, /\.txt$/); assert.match(t.split('\n')[1], /^Page: https:\/\//, f); assert.doesNotMatch(t, /<\/?(p|a|td|li|div|span|b)\b|&(amp|lt|gt|quot);|undefined/, f); } });
test('the prompt names every file with its full address and fits into a link', () => { for (const lang of ['de', 'en']) { for (const name of Object.keys(FILES)) { assert.ok(T[fileOf(name, lang)], name); assert.ok(prompt(lang).includes(HOME + fileOf(name, lang)), name); } assert.ok(encodeURIComponent(prompt(lang)).length < 6000, lang); assert.ok(button(lang).includes(`url="${HOME}${fileOf('film', lang)}"`)); } });
test('links become text with their address', () => assert.equal(plain('<h2>A &amp; B</h2><p><a href="sources.html?lang=de">Quellen</a></p>'), `## A & B\n\nQuellen (${HOME}sources.html?lang=de)`));
test('the QR code is square and leads to the page To take home', () => { assert.equal(TAKE, `${HOME}take-home.html`); assert.equal(cells.length, 37); assert.ok(cells.every((r) => r.length === 37)); for (const [x, y] of [[0, 0], [30, 0], [0, 30]]) assert.equal(cells.slice(y, y + 7).map((r) => r.slice(x, x + 7)).join(), '1111111,1000001,1011101,1011101,1011101,1000001,1111111'); });
