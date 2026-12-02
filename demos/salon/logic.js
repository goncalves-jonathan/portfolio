/* Trade-show demo: content key and duplicate check, loaded by the page AND by tests/salon.test.js. */
function fnv(s){ var h = 0x811c9dc5; for (var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); }
/* The key depends only on the CONTENT of the record (never on the time): same record = same key. */
function cle(f){
  return 'c-' + fnv(JSON.stringify([norm(f.email).toLowerCase(), norm(f.nom), norm(f.societe), (f.tel || '').replace(/\D/g, ''),
    f.interets.slice().sort(), f.temp, norm(f.note), f.ctx.salon]));
}
function norm(s){ return String(s || '').trim().replace(/\s+/g, ' '); }
function emailOk(e){ return /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(e); }
// Duplicate check. Two emails are compared when both cards have one; when either card has no email,
// the same phone number, or the same name and company, also count as the same person.
function chercherDoublon(fiches, email, sauf, autre){
  var e = norm(email).toLowerCase();
  var tel = autre ? String(autre.tel || '').replace(/\D/g, '') : '';
  var nomSoc = autre && norm(autre.nom) ? (norm(autre.nom) + '|' + norm(autre.societe)).toLowerCase() : '';
  if (!e && tel.length < 6 && !nomSoc) return null;
  for (var i = 0; i < fiches.length; i++){
    var f = fiches[i]; if (f.id === sauf) continue;
    var fe = norm(f.email).toLowerCase();
    if (e && fe){ if (fe === e) return f; continue; }
    if (tel.length >= 6 && String(f.tel || '').replace(/\D/g, '') === tel) return f;
    if (nomSoc && (norm(f.nom) + '|' + norm(f.societe)).toLowerCase() === nomSoc) return f;
  }
  return null;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { fnv: fnv, cle: cle, norm: norm, emailOk: emailOk, chercherDoublon: chercherDoublon };
