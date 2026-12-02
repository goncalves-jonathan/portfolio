/* Trade-show demo: content key and duplicate check, loaded by the page AND by tests/salon.test.js. */
function fnv(s){ var h = 0x811c9dc5; for (var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); }
/* The key depends only on the CONTENT of the record (never on the time): same record = same key. */
function cle(f){
  return 'c-' + fnv(JSON.stringify([norm(f.email).toLowerCase(), norm(f.nom), norm(f.societe), (f.tel || '').replace(/\D/g, ''),
    f.interets.slice().sort(), f.temp, norm(f.note), f.ctx.salon]));
}
function norm(s){ return String(s || '').trim().replace(/\s+/g, ' '); }
function emailOk(e){ return /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(e); }
function chercherDoublon(fiches, email, sauf){
  var e = norm(email).toLowerCase(); if (!e) return null;
  for (var i = 0; i < fiches.length; i++){ var f = fiches[i]; if (f.id !== sauf && norm(f.email).toLowerCase() === e) return f; }
  return null;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { fnv: fnv, cle: cle, norm: norm, emailOk: emailOk, chercherDoublon: chercherDoublon };
