/* Prospecting demo: explainable priority score and tone guard, loaded by the page AND by tests/prospection.test.js. */
/* ---------- Signals: what counts, and how much ---------- */
var SIG = {
  tarifs:   { court:'Pricing page ×2', lib:'Viewed the pricing page twice this week', pts:30, ton:'cta' },
  tarifs1:  { court:'Pricing page', lib:'Viewed the pricing page once this month', pts:15, ton:'cta' },
  demenage: { court:'Moving offices', lib:'Moving into new offices in January', pts:25, ton:'cta' },
  ouverture:{ court:'New space', lib:'Opening a second space in March', pts:25, ton:'cta' },
  recrute:  { court:'Hiring an office manager', lib:'Hiring an office manager (job ad posted 5 days ago)', pts:20, ton:'info' },
  rappel:   { court:'Asked for a call', lib:'Asked to be called back in December', pts:20, ton:'warn' },
  concurrent:{ court:'Contract ending', lib:'Contract with another supplier ends in January', pts:20, ton:'warn' },
  ancien:   { court:'Former client', lib:'Former client, left a year ago', pts:15, ton:'brand' },
  levee:    { court:'Funding round', lib:'Just announced a funding round', pts:15, ton:'info' },
  nouvelom: { court:'New office manager', lib:'New office manager, in the role for two weeks', pts:15, ton:'info' },
  salon:    { court:'Met at trade show', lib:'Met at the Workplace & Wellbeing show last month', pts:15, ton:'brand' },
  croissance:{ court:'Headcount +20%', lib:'Headcount up 20% over the year', pts:10, ton:'info' },
  mail:     { court:'Opened the e-mail', lib:'Opened the last e-mail (twice)', pts:10, ton:'brand' }
};
function fit(p){
  var l = [];
  if (p.taille >= 30 && p.taille <= 500) l.push({ lib:'Size in target range (30 to 500 staff)', pts:10, fit:true });
  else if (p.taille > 500) l.push({ lib:'Large account: slower decision', pts:5, fit:true });
  else l.push({ lib:'Small team: modest order size', pts:0, fit:true });
  l.push({ lib:'In an area we deliver to every week', pts:5, fit:true });
  return l;
}
function decompo(p){
  return p.sig.map(function(k){ return { lib:SIG[k].lib, pts:SIG[k].pts }; }).concat(fit(p));
}
function score(p){ return Math.min(99, decompo(p).reduce(function(a, x){ return a + x.pts; }, 0)); }
function niveau(s){ return s >= 60 ? 'chaud' : s >= 45 ? 'tiede' : 'froid'; }

/* Tone guard: English phrases to avoid, and what to put instead */
var GARDE = [
  { re:/just\s+checking\s+in/giu, lib:'just checking in', conseil:'Give a reason to reply: a fact, a date or a question.' },
  { re:/(?:i\s+)?hope\s+(?:this|that|the)\s+(?:e-?mail|message|note)\s+finds\s+you\s+well/giu, lib:'I hope this email finds you well', conseil:'Cut it and open with what matters to them.' },
  { re:/(?<!\p{L})quick\s+(?:question|call|chat)(?!\p{L})/giu, lib:'quick question', conseil:'State the length instead: "fifteen minutes".' },
  { re:/(?<!\p{L})touch(?:ing)?\s+base(?!\p{L})/giu, lib:'touch base', conseil:'Say what you want to discuss, and when.' },
  { re:/(?<!\p{L})sorry\s+to\s+(?:bother|disturb)(?!\p{L})/giu, lib:'sorry to bother you', conseil:'No need to apologise: your message is useful.' },
  { re:/(?<!\p{L})just(?!\p{L})(?!\s+checking)/giu, lib:'just', conseil:'Remove "just": it weakens the request.' }
];
function analyse(t){
  var marques = [], trouves = {};
  GARDE.forEach(function(g, gi){
    g.re.lastIndex = 0; var m;
    while ((m = g.re.exec(t))){ marques.push([m.index, m.index + m[0].length]); trouves[gi] = (trouves[gi] || 0) + 1; if (!m[0].length) g.re.lastIndex++; }
  });
  marques.sort(function(a, b){ return a[0] - b[0]; });
  return { marques:marques, trouves:trouves };
}

if (typeof module !== 'undefined' && module.exports) module.exports = { SIG: SIG, fit: fit, decompo: decompo, score: score, niveau: niveau, GARDE: GARDE, analyse: analyse };
