// The third part has nine scenes on one subject, how to catch the mistakes. This line above the title says which of its questions is being answered.
export const QUESTIONS = [
  { de: 'Warum prüfen?', en: 'Why check?', in: ['shannon', 'chan'] }, { de: 'Womit?', en: 'With what?', in: ['layers', 'wheel'] }, { de: 'Wie viel?', en: 'How much?', in: ['radar'] },
  { de: 'Wann fertig?', en: 'When done?', in: ['found'] }, { de: 'Was nachbessern?', en: 'What to improve?', in: ['learn', 'road'] }, { de: 'Wann du selbst?', en: 'When to step in?', in: ['radius'] },
];
export const railOf = (id) => QUESTIONS.findIndex((q) => q.in.includes(id));
export const rail = (id, L) => { const now = railOf(id); return now < 0 ? '' : `<div data-k="rail" class="nw" style="left:90px;top:18px;font-size:25px;line-height:32px;display:flex;gap:34px">${QUESTIONS.map((q, i) => `<span data-l="rq" style="${i === now ? 'font-weight:800;color:var(--thread)' : 'color:var(--dim)'}">${q[L]}</span>`).join('')}</div>`; };
// a stage version without a scene does not ask its question
export const asked = (set) => QUESTIONS.map((q) => !set || q.in.some((id) => set.includes(id)));
