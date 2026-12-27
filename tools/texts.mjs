// Writes the talk as plain text, for the LLM of a viewer (js/ask.js): node tools/texts.mjs. A test fails when these files are older than the talk.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { TITLE, SCRIPT, parseTake } from '../js/script.js';
import { buildTimeline } from '../js/engine.js';
import { HOME, fileOf } from '../js/ask.js';
import { render as sources } from '../js/sources.js';
import { render as takeHome } from '../js/take-home.js';

const at = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, absolute = (u) => new URL(u, HOME).href;
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ' }, decode = (s) => s.replace(/&(amp|lt|gt|quot|nbsp);/g, (_, x) => ENT[x]);
export function plain(html) {              // headings, lists, tables and links of our own pages as text; every link with its full address
  return decode(html.replace(/<td[^>]*>[\s\S]*?<\/td>/g, (c) => c.replace(/<br>/g, ', ')).replace(/<pre[^>]*>([\s\S]*?)<\/pre>/g, (_, x) => `\n\`\`\`\n${x.trim()}\n\`\`\`\n`).replace(/<button[\s\S]*?<\/button>|<talk-it-over[\s\S]*?<\/talk-it-over>/g, '').replace(/<a [^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, u, t) => `${t} (${absolute(decode(u))})`)
    .replace(/<h([1-4])[^>]*>/g, (_, n) => `\n\n${'#'.repeat(n)} `).replace(/<\/h[1-4]>/g, '\n\n').replace(/<\/t[dh]>\s*<t[dh][^>]*>/g, ' | ').replace(/<li[^>]*>/g, '\n- ').replace(/<dt[^>]*>/g, '\n').replace(/<dd[^>]*>/g, '\n  ').replace(/<(tr|p|ul|ol|dl|table|pre|div)\b[^>]*>|<br>/g, '\n').replace(/<\/(p|ul|ol|dl|table|pre)>/g, '\n').replace(/<[^>]+>/g, ''))
    .replace(/^ *· */gm, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
const page = (path, text) => { const [title, ...rest] = text.split('\n'); return `${title}\nPage: ${HOME}${path}\n${rest.join('\n')}\n`; };
function film(lang) {
  const de = lang === 'de', tl = buildTimeline(lang), of = Object.fromEntries(SCRIPT.map((s) => [s.id, s]));
  return `# ${TITLE[lang]}\nPage: ${HOME}?lang=${lang}\n\n${de ? `Ein Vortrag von Ralf D. Müller als Film, ${Math.round(tl.duration / 60)} Minuten, gesprochen von der geklonten Stimme „Ralf ex Machina“. Er richtet sich an Java-Entwickler und Architekten, die schon mit Coding-Agenten arbeiten. Das durchgehende Beispiel, die Ausleihe mit der Kettensäge, ist in Java 21 programmiert, ebenso die Redezeit-Uhr. Bausteinsicht ist in Go geschrieben.\n\nJede Szene: Beginn, Titel, Link zur Stelle im Film, Sprechertext.` : `A talk by Ralf D. Müller as a film, ${Math.round(tl.duration / 60)} minutes, spoken by the cloned voice “Ralf ex Machina”. It is made for Java developers and architects who already work with coding agents. The example that runs through it, the lending desk with the chainsaw, is written in Java 21, and so is the clock for the speaker. Bausteinsicht is written in Go.\n\nEvery scene: start, title, link to the place in the film, narration.`}\n\n${tl.scenes.filter((s) => of[s.id]).map((s) => `## ${at(s.start)} ${of[s.id].title[lang]}\n${HOME}?lang=${lang}&from=${Math.floor(s.start)}\n\n${parseTake(of[s.id][lang]).shown}`).join('\n\n')}\n`;
}
export function texts() {
  const out = {}; for (const lang of ['de', 'en']) { const de = lang === 'de'; out[fileOf('film', lang)] = film(lang); out[fileOf('sources', lang)] = page(`sources.html?lang=${lang}`, plain(sources(de))); out[fileOf('take-home', lang)] = page(`take-home.html?lang=${lang}`, plain(takeHome(de))); }
  const evals = fs.readFileSync(new URL('../evals/README.md', import.meta.url), 'utf8'), [title, ...rest] = evals.split('\n'); out[fileOf('evals')] = `${title}\nPage: https://github.com/rdmueller/from-spec-to-feature/blob/main/evals/README.md\n${rest.join('\n')}`; return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [f, t] of Object.entries(texts())) { fs.writeFileSync(new URL(`../${f}`, import.meta.url), t); console.log(`${f}: ${(t.length / 1000).toFixed(1)} thousand characters`); }
