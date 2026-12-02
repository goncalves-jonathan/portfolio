// Prospecting demo: the priority score is explainable, and the tone guard flags the right phrases.
// Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert/strict');
const { SIG, decompo, score, niveau, GARDE, analyse } = require('../demos/prospection/logic.js');

const prospect = { taille: 120, sig: ['tarifs', 'recrute'] };

test('Score = the sum of the reasons shown to the user (nothing hidden)', () => {
  const total = decompo(prospect).reduce((a, x) => a + x.pts, 0);
  assert.equal(score(prospect), total);
  assert.equal(score(prospect), SIG.tarifs.pts + SIG.recrute.pts + 10 + 5);
});

test('Score is capped at 99', () => {
  assert.equal(score({ taille: 120, sig: Object.keys(SIG) }), 99);
});

test('Hot / warm / cold thresholds', () => {
  assert.equal(niveau(60), 'chaud');
  assert.equal(niveau(59), 'tiede');
  assert.equal(niveau(45), 'tiede');
  assert.equal(niveau(44), 'froid');
});

const flagged = (t) => Object.keys(analyse(t).trouves).map(i => GARDE[i].lib);

test('Tone guard flags the classic weak openers', () => {
  assert.deepEqual(flagged('Just checking in on my last email.'), ['just checking in']);
  assert.ok(flagged('I hope this email finds you well.').includes('I hope this email finds you well'));
  assert.ok(flagged('Quick question about your new office.').includes('quick question'));
  assert.ok(flagged('Happy to touch base next week.').includes('touch base'));
});

test('Tone guard does not flag "just" inside other words', () => {
  assert.deepEqual(flagged('We can adjust the plan, justified by your move.'), []);
});

test('A clean, specific e-mail passes', () => {
  assert.deepEqual(flagged('Your new space opens in March: shall we plan the plants for day one? Fifteen minutes on Tuesday?'), []);
});
