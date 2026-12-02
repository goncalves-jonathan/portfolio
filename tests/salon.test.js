// Trade-show demo: no duplicate contacts, and the send key depends only on the content.
// Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert/strict');
const { cle, emailOk, chercherDoublon } = require('../demos/salon/logic.js');

const fiche = (o) => ({
  id: 'f1', nom: 'Claire Martin', societe: 'Nova Studio', email: 'claire@nova.example', tel: '+34 600 000 000',
  interets: ['plants', 'care'], temp: 'chaud', note: 'Moving in March', ctx: { salon: 'paris' }, ...o,
});

test('Send key: the same contact typed differently gives the same key', () => {
  const a = fiche();
  const b = fiche({ email: '  CLAIRE@nova.example ', nom: 'Claire  Martin', tel: '+34 600-000-000', interets: ['care', 'plants'] });
  assert.equal(cle(a), cle(b));
});

test('Send key: a real change (note, temperature, show) gives a new key', () => {
  const k = cle(fiche());
  assert.notEqual(cle(fiche({ note: 'Moving in April' })), k);
  assert.notEqual(cle(fiche({ temp: 'tiede' })), k);
  assert.notEqual(cle(fiche({ ctx: { salon: 'barcelona' } })), k);
});

test('Duplicate check: the same e-mail is found whatever its case or spaces', () => {
  const fiches = [fiche({ email: ' Claire@Nova.example' })];
  assert.equal(chercherDoublon(fiches, 'claire@nova.EXAMPLE  ', null), fiches[0]);
});

test('Duplicate check: a record is never its own duplicate', () => {
  const fiches = [fiche()];
  assert.equal(chercherDoublon(fiches, 'claire@nova.example', 'f1'), null);
});

test('Duplicate check: an empty e-mail is not treated as a duplicate', () => {
  assert.equal(chercherDoublon([fiche({ email: '' })], '', null), null);
});

test('E-mail check: obvious typos are refused before anything is sent', () => {
  assert.equal(emailOk('claire@nova.example'), true);
  assert.equal(emailOk('paul@renaud'), false);
  assert.equal(emailOk('paul renaud@nova.example'), false);
});

test('Duplicate check without e-mail: the same name and company is the same person', () => {
  const fiches = [fiche({ email: '' })];
  assert.equal(chercherDoublon(fiches, '', null, { nom: 'claire  martin', societe: 'NOVA STUDIO' }), fiches[0]);
  assert.equal(chercherDoublon(fiches, '', null, { nom: 'Claire Martin', societe: 'Other Ltd' }), null);
});

test('Duplicate check without e-mail: the same phone number is the same person', () => {
  const fiches = [fiche({ email: '' })];
  assert.equal(chercherDoublon(fiches, '', null, { nom: 'C. Martin', tel: '+34 600-000-000' }), fiches[0]);
});
