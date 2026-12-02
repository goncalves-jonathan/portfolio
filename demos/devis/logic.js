/* Quote demo: pricing and send-key logic, loaded by the page AND by tests/devis.test.js. */
var PRIX = { moyenne:9, grande:15, pot:3, kit:180, installation:250 };
var ENTRETIEN = {
  mensuel:{ lib:'Once a month', prix:0 },
  quinze:{ lib:'Every two weeks', prix:40 },
  hebdo:{ lib:'Every week', prix:110 }
};

function calcul(e){
  var plantes = e.moyenne * PRIX.moyenne + e.grande * PRIX.grande;
  var pots = e.pots ? (e.moyenne + e.grande) * PRIX.pot : 0;
  var brut = plantes + pots + ENTRETIEN[e.entretien].prix;
  var remise = e.engagement ? Math.round(brut * 0.10) : 0;
  var mois = brut - remise;
  var uneFois = (e.kit ? PRIX.kit : 0) + (e.engagement ? 0 : PRIX.installation);
  return { pots:pots, brut:brut, remise:remise, mois:mois, uneFois:uneFois, ttc:Math.round(mois * 1.2) };
}

// Stable key computed from the CONTENT: a double click or a replay never creates two deals.
function cle(e){
  var s = JSON.stringify(['Q-2026-0142', e.moyenne, e.grande, e.entretien, e.pots, e.kit, e.engagement]), h = 0;
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h.toString(16);
}

// A quote with no plant cannot be signed (care alone would be billed for nothing).
function aDesPlantes(e){ return (e.moyenne || 0) + (e.grande || 0) > 0; }

// Selection made in the living catalogue: small and medium plants count as "medium", large ones as "large".
function depuisCatalogue(sel){
  var r = { moyenne: 0, grande: 0 };
  if (!sel || !Array.isArray(sel.lignes)) return r;
  sel.lignes.forEach(function(l){
    var q = Math.max(0, Math.min(60, Math.floor(Number(l.q) || 0)));
    if (l.taille === 'grande') r.grande += q; else r.moyenne += q;
  });
  r.moyenne = Math.min(60, r.moyenne); r.grande = Math.min(60, r.grande);
  return r;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { PRIX: PRIX, ENTRETIEN: ENTRETIEN, calcul: calcul, cle: cle, aDesPlantes: aDesPlantes, depuisCatalogue: depuisCatalogue };
