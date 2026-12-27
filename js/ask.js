// The button "talk it over" (https://raifdmueller.github.io/talkitover/): it hands the talk to the viewer's own LLM. The files it names are written by tools/texts.mjs.
// They end in .txt because not every LLM reads text/markdown, and all of them are in the prompt because not every LLM follows a link out of a file it fetched.
export const HOME = 'https://rdmueller.github.io/from-spec-to-feature/';
export const FILES = {
  film: ['The whole narration, scene by scene, each with its minute and a link that opens the film right there', 'Der ganze Sprechertext', 'The whole narration'],
  sources: ['The sources, statement by statement, the raw data, and what the film simplifies', 'Quellen und Rohdaten', 'Sources and raw data'],
  'take-home': ['To take home: the anchors by step of work, a project file, three short prompts', 'Zum Mitnehmen', 'To take home'],
  evals: ['The experiments behind the numbers: questions, runs, how they were counted, results', 'Die Messungen', 'The measurements'],
};
export const fileOf = (name, lang) => `text/${name}${name === 'evals' ? '' : `-${lang}`}.txt`;
export const VERSION = 'talk@1';           // goes up when the meaning of the prompt changes
export const prompt = (lang) => `Load {url}. It is the narration of a film, as plain text: a conference talk about what you can rely on in agentic coding, by Ralf D. Müller. I have seen it, so do not summarise it.

Every URL you need is here in my message, so you never have to follow one out of a document you fetched. Each file is plain text and names the page a person can open at the top:

${Object.entries(FILES).map(([name, [what]]) => `- ${what}: ${HOME}${fileOf(name, lang)}`).join('\n')}

Begin with one question to me: what am I working on, and what from the talk do I want to use there? Never ask more than one question at a time. The talk shows why: you know the methods, but you do not know me.

Then fetch what matches, read it, and answer from what you read. Keep it short.

Say where every answer comes from, every time. Three kinds of source, kept strictly apart:

  this talk          name the scene and its minute, and give me its link
  somewhere else     name what you looked at
  your own knowledge say that it is yours, and say when you are unsure

Bring all three when they help. What must never happen is one passing for another. If the talk does not cover my question, say that first. If a file cannot be fetched, say so and ask me to paste it. Do not guess what is in it.

When I ask for a link, give me the page a person can open, never the .txt file you read from.

Talk to me in ${lang === 'de' ? 'German' : 'English'}, unless I write in another language.`;
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/\n/g, '&#10;');
const SAYS = { de: { claude: 'mit Claude', chatgpt: 'mit ChatGPT', copy: 'oder Prompt kopieren' }, en: { claude: 'with Claude', chatgpt: 'with ChatGPT', copy: 'or copy the prompt' } };
export function button(lang) {              // the menu speaks the language of the page
  for (const [id, name] of Object.entries(SAYS[lang])) if (globalThis.TalkItOver?.providers[id]) globalThis.TalkItOver.providers[id].name = name;
  return `<talk-it-over url="${HOME}${fileOf('film', lang)}" prompt="${attr(prompt(lang))}" data-prompt="${VERSION}" label="${lang === 'de' ? 'Besprich den Vortrag' : 'Talk it over'}"></talk-it-over>`;
}
