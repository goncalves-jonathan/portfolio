// Quote demo: the price shown is right, and a double click never creates two deals.
// Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert/strict');
const { calcul, cle } = require('../demos/devis/logic.js');

const balance = { moyenne: 10, grande: 5, entretien: 'quinze', pots: true, kit: false, engagement: true };

test('Balance plan: €250 gross, 10% commitment discount, €225 a month', () => {
  const c = calcul(balance);
  assert.equal(c.brut, 250);      // 10×9 + 5×15 plants + 15×3 pots + 40 care
  assert.equal(c.remise, 25);
  assert.equal(c.mois, 225);
  assert.equal(c.ttc, 270);       // incl. 20% VAT
  assert.equal(c.uneFois, 0);     // installation is free with the commitment
});

test('Garden plan with the welcome kit: €418 a month and €180 one-off', () => {
  const c = calcul({ moyenne: 16, grande: 9, entretien: 'hebdo', pots: true, kit: true, engagement: true });
  assert.equal(c.mois, 418);
  assert.equal(c.uneFois, 180);
});

test('Without the 12-month commitment: no discount, installation charged', () => {
  const c = calcul({ ...balance, engagement: false });
  assert.equal(c.remise, 0);
  assert.equal(c.mois, 250);
  assert.equal(c.uneFois, 250);
});

test('Send key: the same quote always gives the same key (a double click is ignored)', () => {
  assert.equal(cle(balance), cle({ ...balance }));
});

test('Send key: any change to the quote gives a new key', () => {
  const k = cle(balance);
  assert.notEqual(cle({ ...balance, moyenne: 11 }), k);
  assert.notEqual(cle({ ...balance, engagement: false }), k);
  assert.notEqual(cle({ ...balance, entretien: 'hebdo' }), k);
});

test('Send key does not depend on the time it is computed', async () => {
  const k = cle(balance);
  await new Promise(r => setTimeout(r, 20));
  assert.equal(cle(balance), k);
});
