/* Shared frame of the showcase: navigation rail, top bar, phone tabs, "Behind the scenes" panel, toasts.
   Each page sets on <body>: data-page (accueil|devis|salon|prospection|ventes|catalogue), data-racine (path
   to the site root, e.g. "../../"), data-titre, and data-coulisses="colonne" (the panel goes into [data-coulisses-ici])
   or "flottant" (button in the top bar). The page content is a <main class="content">.
   API: Cadre.ico(name), Cadre.esc(s), Cadre.eur(n), Cadre.toast(text), Cadre.journal(src, title, detail). */
(function(){
'use strict';
var ICONES = '<symbol id="i-home" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></symbol><symbol id="i-devis" viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></symbol><symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></symbol><symbol id="i-chart" viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></symbol><symbol id="i-settings" viewBox="0 0 24 24"><path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/></symbol><symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol><symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol><symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></symbol><symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></symbol><symbol id="i-truck" viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></symbol><symbol id="i-leaf" viewBox="0 0 24 24"><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 12-4 16-9 16Z"/><path d="M4 21c3-6 7-9 12-11"/></symbol><symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol><symbol id="i-apple" viewBox="0 0 24 24"><path d="M12 7.5c-1.6-1.4-4.2-1.8-6-.3S3.2 11.4 4.1 14.7 7.6 21 9.6 21c1.1 0 1.5-.6 2.4-.6s1.3.6 2.4.6c2 0 4.6-3 5.5-6.3s-.2-6.4-2-7.6-4.3-.9-5.9.4z"/><path d="M12 7.5c0-2 1-3.6 3.2-4.3"/></symbol><symbol id="i-cookie" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9 9h.01M15 10h.01M10 15h.01M15.5 15h.01"/></symbol><symbol id="i-coffee" viewBox="0 0 24 24"><path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3v3M12 3v3"/></symbol><symbol id="i-cal" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></symbol><symbol id="i-send" viewBox="0 0 24 24"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></symbol><symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></symbol><symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol><symbol id="i-more" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></symbol><symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol><symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></symbol><symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></symbol><symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></symbol><symbol id="i-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></symbol><symbol id="i-down" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></symbol><symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/></symbol><symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol><symbol id="i-back" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol><symbol id="i-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol><symbol id="i-chevr" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></symbol><symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol><symbol id="i-tent" viewBox="0 0 24 24"><path d="M3 20 12 4l9 16z"/><path d="M9 20l3-6 3 6"/></symbol><symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/></symbol><symbol id="i-building" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/></symbol><symbol id="i-inbox" viewBox="0 0 24 24"><path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z"/></symbol><symbol id="i-pen" viewBox="0 0 24 24"><path d="M15 4l5 5L9 20H4v-5z"/><path d="M13 6l5 5"/></symbol><symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></symbol><symbol id="i-percent" viewBox="0 0 24 24"><path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/></symbol><symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></symbol><symbol id="i-book" viewBox="0 0 24 24"><path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/></symbol><symbol id="i-tag" viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></symbol><symbol id="i-clip" viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 3h6v3H9z"/></symbol><symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol><symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></symbol><symbol id="i-drag" viewBox="0 0 24 24"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></symbol><symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></symbol><symbol id="i-gift" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-1.5-3-5-3.5-5-1.5S10 8 12 8zM12 8c1.5-3 5-3.5 5-1.5S14 8 12 8z"/></symbol><symbol id="i-file" viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></symbol><symbol id="i-hub" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 6.5 10 10M17 6.5 14 10M17 17.5 14 14"/></symbol><symbol id="i-history" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 8v4l3 2"/></symbol><symbol id="i-ext" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></symbol><symbol id="i-logout" viewBox="0 0 24 24"><path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"/><path d="M10 17l-5-5 5-5M5 12h11"/></symbol><symbol id="i-grid" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></symbol>';

var CONTACT = { u:'jgoncalves77280', d:'gmail.com', li:'https://www.linkedin.com/in/jonathan-goncalves-736919170' };

var PAGES = [
  { id:'accueil',     lib:'Home',               ico:'i-home',   href:'index.html' },
  { id:'devis',       lib:'Quote signed online',  ico:'i-devis',  href:'demos/devis/index.html' },
  { id:'salon',       lib:'Trade-show app',       ico:'i-tent',   href:'demos/salon/index.html' },
  { id:'prospection', lib:'Prospecting desk',     ico:'i-target', href:'demos/prospection/index.html' },
  { id:'ventes',      lib:'Sales dashboard',      ico:'i-chart',  href:'demos/ventes/index.html' },
  { id:'catalogue',   lib:'Living catalogue',     ico:'i-leaf',   href:'demos/catalogue/index.html' },
  { id:'hub',         lib:'One hub for the team',  ico:'i-grid',   href:'demos/hub/index.html' },
  { id:'assistant',   lib:'Assistant that learns', ico:'i-spark',  href:'demos/assistant/index.html' },
  { id:'parcours',    lib:'Quote to account',      ico:'i-refresh', href:'demos/parcours/index.html' },
  { id:'methode',     lib:'How I work with AI',    ico:'i-layers', href:'demos/methode/index.html' }
];
var COURT = { accueil:'Home', devis:'Quote', salon:'Show', prospection:'Prospect', ventes:'Sales', catalogue:'Catalogue', hub:'Hub', assistant:'Assistant', parcours:'Chain', methode:'Method' };
var SRC = {
  page:['info','Customer page'], crm:['cta','CRM'], chat:['brand','Team chat'], pdf:['fruit','PDF'], tache:['snack','Task'],
  garde:['bad','Safeguard'], ia:['cafe','AI'], hors:['warn','Offline'], sync:['ok','Sync'], mail:['info','Email']
};

var b = document.body, d = b.dataset, racine = d.racine || '', page = d.page || 'accueil';
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]; }); }
function ico(nom, cls){ return '<svg class="i' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#' + nom + '"/></svg>'; }
var fmt = new Intl.NumberFormat('en-IE', { style:'currency', currency:'EUR', maximumFractionDigits:0 });
function eur(n){ return fmt.format(n); }

/* Demo pages: the eyebrow says the data is made up (the top-bar pill is hidden on phones). */
if (page !== 'accueil'){ var sourcil = document.querySelector('.ecran-tete .eyebrow'); if (sourcil) sourcil.textContent = 'Demo · made-up data'; }

/* Favicon */
if (!document.querySelector('link[rel="icon"]')){
  var fav = document.createElement('link'); fav.rel = 'icon';
  fav.href = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#1D6B45"/><text x="32" y="44" font-family="Arial" font-weight="700" font-size="34" text-anchor="middle" fill="#fff">J</text></svg>');
  document.head.appendChild(fav);
}

/* Icons */
var sprite = document.createElement('div');
sprite.hidden = true;
sprite.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' + ICONES + '</svg>';
b.insertBefore(sprite, b.firstChild);

/* Skeleton */
var contenu = document.querySelector('main.content');
var cadre = document.createElement('div'); cadre.className = 'cadre';
var app = document.createElement('div'); app.className = 'app';
var rail = document.createElement('nav'); rail.className = 'rail'; rail.setAttribute('aria-label', 'Demos');
var main = document.createElement('div'); main.className = 'main';
var barre = document.createElement('header'); barre.className = 'bar-top';
var onglets = document.createElement('nav'); onglets.className = 'tabbar'; onglets.setAttribute('aria-label', 'Demos');

rail.innerHTML = '<a class="word" href="' + racine + 'index.html">Jonathan<span>.</span></a>' +
  '<div class="groupe">Portfolio</div>' +
  [PAGES[0], PAGES[9]].map(lien).join('') +
  '<div class="groupe">Sales tools</div>' +
  PAGES.slice(1, 6).map(lien).join('') +
  '<div class="groupe">Beyond sales</div>' +
  PAGES.slice(6, 9).map(lien).join('') +
  '<div class="rail-foot">' +
    '<div class="me"><img class="av" src="' + racine + 'photo.jpg" alt="" width="38" height="38" style="object-fit:cover"><div><b>Jonathan Goncalves</b><span>Sales pro &amp; tool builder</span></div></div>' +
    '<a class="btn sec sm" href="' + racine + 'index.html#contact">' + ico('i-mail', 's') + 'Get in touch</a>' +
  '</div>';
function lien(p){
  return '<a class="nv' + (p.id === page ? ' on' : '') + '" href="' + racine + p.href + '"' + (p.id === page ? ' aria-current="page"' : '') + '>' +
    ico(p.ico) + '<span>' + p.lib + '</span></a>';
}
onglets.innerHTML = PAGES.map(function(p){
  return '<a class="' + (p.id === page ? 'on' : '') + '" href="' + racine + p.href + '">' + ico(p.ico) + '<span>' + COURT[p.id] + '</span></a>';
}).join('');

var titre = d.titre || 'Home';
barre.innerHTML = '<div class="crumb">' + (page === 'accueil' ? '<b>Jonathan Goncalves</b><span class="crumb-role">· Sales × AI builder</span>' :
    '<a href="' + racine + 'index.html">Portfolio</a>' + ico('i-chevr', 's') + '<b>' + esc(titre) + '</b>') + '</div>' +
  (page === 'accueil' ? '' : '<span class="pill warn fictif">' + ico('i-alert', 's') + 'Made-up data</span>') +
  (d.coulisses ? '<button class="btn sec sm btn-coulisses" type="button" aria-expanded="false" style="' + (page === 'accueil' ? 'margin-left:auto' : '') + '">' +
    ico('i-layers', 's') + 'Behind the scenes <span class="cnt">0</span></button>' : '') +
  '<a class="btn primary sm btn-contact" href="' + racine + 'index.html#contact">' + ico('i-mail', 's') + '<span>Get in touch</span></a>';
if (!d.coulisses && page !== 'accueil') barre.querySelector('.fictif').style.marginLeft = 'auto';
if (page === 'accueil') barre.querySelector('.btn-contact').style.marginLeft = 'auto';

contenu.parentNode.insertBefore(cadre, contenu);
main.appendChild(barre); main.appendChild(contenu); main.appendChild(onglets);
app.appendChild(rail); app.appendChild(main); cadre.appendChild(app);

/* Behind-the-scenes panel */
var volet = null, nb = 0;
if (d.coulisses){
  volet = document.createElement('aside');
  volet.className = 'coulisses';
  volet.setAttribute('aria-label', 'Behind the scenes');
  volet.innerHTML = '<div class="coulisses-h"><div><div class="h3">Behind the scenes</div>' +
    '<p>' + esc(d.coulissesAide || 'What the tool does in the background, live. The customer never sees this panel.') + '</p></div>' +
    '<button class="x btn ic" type="button" aria-label="Close behind the scenes">' + ico('i-x', 's') + '</button></div>' +
    '<ol class="journal" aria-live="polite"><li class="vide">Nothing yet: try the tool on the left.</li></ol>';
  var ici = document.querySelector('[data-coulisses-ici]');
  if (d.coulisses === 'colonne' && ici) ici.appendChild(volet);
  else { volet.classList.add('flottant'); b.appendChild(volet); }
  var bouton = barre.querySelector('.btn-coulisses');
  function ouvrir(o){
    // In column mode on a wide screen the panel is already visible: the button just scrolls to it.
    if (!volet.classList.contains('flottant')){
      if (getComputedStyle(volet).display !== 'none' && volet.getBoundingClientRect().width > 0){ volet.scrollIntoView({ behavior:'smooth', block:'start' }); return; }
    }
    volet.classList.add('flottant');
    volet.classList.toggle('ouvert', o);
    bouton.setAttribute('aria-expanded', o);
  }
  bouton.addEventListener('click', function(){ ouvrir(!volet.classList.contains('ouvert')); });
  volet.querySelector('.x').addEventListener('click', function(){ ouvrir(false); });
  // On a phone the column disappears: the panel becomes floating.
  var mq = window.matchMedia('(max-width: 760px)');
  function adapter(){
    if (d.coulisses !== 'colonne' || !ici) return;
    if (mq.matches){ if (volet.parentNode !== b){ volet.classList.add('flottant'); b.appendChild(volet); } }
    else if (volet.parentNode !== ici){ volet.classList.remove('flottant', 'ouvert'); ici.appendChild(volet); }
  }
  if (mq.addEventListener) mq.addEventListener('change', adapter); adapter();
}
function heure(){ return new Date().toLocaleTimeString('en-GB', { hour:'2-digit', minute:'2-digit', second:'2-digit' }); }
function journal(src, titre, detail){
  if (!volet) return;
  var s = SRC[src] || SRC.page, j = volet.querySelector('.journal');
  var vide = j.querySelector('.vide'); if (vide) vide.remove();
  var li = document.createElement('li');
  if (src === 'garde') li.className = 'garde';
  li.innerHTML = '<div class="l1"><span class="pill ' + s[0] + '">' + s[1] + '</span><span class="h">' + heure() + '</span></div>' +
    '<b>' + esc(titre) + '</b>' + (detail ? '<span class="d">' + esc(detail) + '</span>' : '');
  j.insertBefore(li, j.firstChild);
  nb++;
  var c = barre.querySelector('.btn-coulisses .cnt'); if (c) c.textContent = nb;
}

/* Toasts */
var pile = document.createElement('div'); pile.className = 'toast-pile'; pile.setAttribute('role', 'status'); b.appendChild(pile);
function toast(t){
  var e = document.createElement('div'); e.className = 'toast'; e.textContent = t; pile.appendChild(e);
  setTimeout(function(){ e.remove(); }, 2600);
}

/* Reveal on scroll */
var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
  es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('vu'); io.unobserve(e.target); } });
}, { threshold:.08 }) : null;
function reveler(racineEl){
  (racineEl || document).querySelectorAll('.rev:not(.vu)').forEach(function(el, i){
    el.style.transitionDelay = (i % 4) * 60 + 'ms';
    if (io) io.observe(el); else el.classList.add('vu');
  });
}
reveler();

/* "The story" block: read from <script type="application/json" id="histoire"> and placed at the bottom of <main>. */
(function(){
  var src = document.getElementById('histoire'); if (!src) return;
  var h; try { h = JSON.parse(src.textContent); } catch(e){ console.error('histoire illisible', e); return; }
  var s = document.createElement('section'); s.className = 'hi'; s.id = 'story';
  s.innerHTML =
    '<div class="hi-tete"><span class="eyebrow">The story</span><h2 class="h2">' + esc(h.titre) + '</h2></div>' +
    '<div class="hi-g2">' +
      '<div class="card rev"><div class="h3">' + ico('i-alert') + 'The pain points</div><ul class="hi-douleurs">' +
        h.douleurs.map(function(x){ return '<li>' + ico('i-x', 's') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul></div>' +
      '<div class="card hi-pourquoi rev"><div class="h3">' + ico('i-spark') + 'Why I built it</div><blockquote>' + esc(h.pourquoi) + '</blockquote>' +
        '<div class="sig"><img class="av sm" src="' + racine + 'photo.jpg" alt="" width="28" height="28" style="object-fit:cover">Jonathan</div></div>' +
    '</div>' +
    '<div class="card hi-av rev"><div class="hi-av-t">' +
      '<div class="hi-av-h">Before</div><div class="hi-av-h fl"></div><div class="hi-av-h apres">After</div>' +
      h.avant.map(function(r){
        return '<div class="avant">' + ico('i-minus', 's') + '<span>' + esc(r[0]) + '</span></div><div class="fl l">' + ico('i-arrow', 's') + '</div>' +
          '<div class="apres">' + ico('i-check', 's') + '<span>' + esc(r[1]) + '</span></div>';
      }).join('') +
    '</div></div>' +
    '<div class="hi-g2 hi-comment">' +
      '<div class="card rev"><div class="h3">' + ico('i-pen') + 'How I built it</div><ol class="tl">' +
        h.comment.map(function(c){ return '<li><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></li>'; }).join('') + '</ol></div>' +
      '<div class="card rev"><div class="h3">' + ico('i-layers') + 'Under the hood</div><p class="t2 small" style="margin:0">' + esc(h.dessous) + '</p>' +
        '<div class="hi-pile">' + h.pile.map(function(p){ return '<span class="pill">' + esc(p) + '</span>'; }).join('') + '</div></div>' +
    '</div>' +
    '<div class="hi-gains">' + h.gains.map(function(g){
      return '<div class="card hi-gain rev"><div class="ic">' + ico(g[0]) + '</div><b>' + esc(g[1]) + '</b><p>' + esc(g[2]) + '</p></div>';
    }).join('') + '</div>' +
    '<div class="hi-comp"><span class="lbl">Skills shown:</span>' + h.competences.map(function(c){ return '<span class="pill brand">' + esc(c) + '</span>'; }).join('') + '</div>';
  var ORDRE = ['devis', 'prospection', 'salon', 'ventes', 'catalogue'];
  var suite = ORDRE[ORDRE.indexOf(page) + 1];
  var pSuite = PAGES.filter(function(x){ return x.id === suite; })[0];
  var cta = document.createElement('div'); cta.className = 'hi-cta';
  cta.innerHTML = '<div><h3 class="h3">Want a tool like this for your team?</h3>' +
    '<p>I build sales tools like this one, as part of your team or as a freelance project. Let\'s talk about yours.</p></div>' +
    '<div class="hi-cta-b"><a class="btn primary" data-mail href="' + racine + 'index.html#contact">' + ico('i-mail', 's') + 'Email me</a>' +
    '<a class="btn sec" href="' + CONTACT.li + '" target="_blank" rel="noopener">' + ico('i-link', 's') + 'LinkedIn</a>' +
    (pSuite ? '<a class="btn ghost" href="' + racine + pSuite.href + '">Next demo: ' + esc(pSuite.lib) + ico('i-arrow', 's') + '</a>'
            : '<a class="btn ghost" href="' + racine + 'index.html#about">About me' + ico('i-arrow', 's') + '</a>') + '</div>';
  s.appendChild(cta);
  var mail = cta.querySelector('[data-mail]');
  mail.href = 'mailto:' + CONTACT.u + '@' + CONTACT.d + '?subject=' + encodeURIComponent('A tool like your ' + titre + ' demo');
  contenu.appendChild(s);
  reveler(s);
  var tete = document.querySelector('.ecran-tete > div');
  if (tete){ var a = document.createElement('a'); a.className = 'hi-lien'; a.href = '#story'; a.innerHTML = 'Read the story: before, after, gains' + ico('i-down', 's'); tete.appendChild(a); }
})();

/* Guided tour: the step travels in the URL (?tour=N), no storage. */
var ETAPES = [
  { page:'accueil', t:'Welcome: five tools, two minutes', p:'I\'m a salesperson who builds the tools my team uses. This tour shows each one and the skill it proves. Every demo runs on made-up data: click anything.', comp:['Sales','AI','Automation','Product sense'] },
  { page:'devis', cible:'[data-tour]', t:'A quote the customer signs online', p:'Change the plan or a quantity, then sign at the bottom. Watch the “Behind the scenes” panel: the CRM, the team chat and the tasks update on their own.', comp:['Customer journey','CRM automation','No duplicate deals'] },
  { page:'prospection', cible:'[data-tour]', t:'Who to call today, and why', p:'Pick a prospect: the score is explained by real buying signals. Then draft the follow-up (the AI is simulated here; open \u201cHow it works in my real tool\u201d) and see the tone check at work. Nothing leaves without a human review.', comp:['AI with guardrails','Prioritisation','Sales workflow'] },
  { page:'salon', cible:'[data-tour]', t:'Trade-show capture, even offline', p:'Turn the network off, capture a contact, turn it back on. Nothing is lost, nothing goes to the CRM without a review, and a double send never creates a duplicate.', comp:['Offline-first','Data quality','Reliability'] },
  { page:'ventes', cible:'[data-tour]', t:'Sales numbers you can trust', p:'The dashboard compares the CRM with invoicing and explains every gap, line by line, down to zero. Try the filters.', comp:['Data reconciliation','Dashboards','Business sense'] },
  { page:'catalogue', cible:'[data-tour]', t:'A catalogue people actually read', p:'Pick a city, take the quiz, add plants. The mascot reacts to what you do, and the salesperson is told when the visitor is ready.', comp:['UX & animation','Lead signals','Front-end craft'] },
  { page:'methode', t:'How it is all built: AI agents with guardrails', p:'One lead session hands batches to parallel sessions, hooks refuse risky commands, and every fix is proven by a test that fails on the old code. Try to ship a risky change and watch it get blocked.', comp:['Agentic workflows','Testing','Guardrails'] },
  { page:'accueil', cible:'#contact', ancre:'#contact', t:'That\'s the tour', p:'Every tool on this page is a version of something I built and use at work. If you\'re hiring for an AI role or need a tool like these, let\'s talk.', comp:['Open to AI roles','Freelance'] }
];
function hrefEtape(i){
  var e = ETAPES[i], p = PAGES.filter(function(x){ return x.id === e.page; })[0];
  return racine + p.href + '?tour=' + i + (e.ancre || '');
}
function visite(i){
  var e = ETAPES[i]; if (!e) return;
  var vieille = document.querySelector('.tour'); if (vieille) vieille.remove();
  document.querySelectorAll('.tour-cible').forEach(function(x){ x.classList.remove('tour-cible'); });
  var c = document.createElement('div'); c.className = 'tour'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'Guided tour');
  var dernier = i === ETAPES.length - 1;
  c.innerHTML = '<div class="tour-h"><span class="eyebrow">Guided tour · ' + (i + 1) + ' / ' + ETAPES.length + '</span>' +
      '<button class="x" type="button" aria-label="Close the tour">' + ico('i-x', 's') + '</button></div>' +
    '<p class="t">' + esc(e.t) + '</p><p>' + esc(e.p) + '</p>' +
    '<div class="comp">' + e.comp.map(function(x){ return '<span class="pill">' + esc(x) + '</span>'; }).join('') + '</div>' +
    '<div class="tour-pied"><div class="tour-pts">' + ETAPES.map(function(_, k){ return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      (i > 0 ? '<a class="btn sec sm" href="' + hrefEtape(i - 1) + '">Back</a>' : '') +
      (dernier ? '<button class="btn primary sm fin" type="button">Finish</button>' : '<a class="btn primary sm" href="' + hrefEtape(i + 1) + '">' + (i === 0 ? 'Start the tour' : 'Next') + ico('i-arrow', 's') + '</a>') +
    '</div>';
  b.appendChild(c);
  // On a phone, sit above the page's own bottom bar (total + Sign) instead of hiding it.
  var bbar = document.querySelector('.bbar');
  if (bbar && window.matchMedia('(max-width: 760px)').matches && bbar.getBoundingClientRect().height){
    // The bar is sticky: once stuck, it sits at its CSS "bottom" (above the tab bar), whatever the scroll.
    c.style.bottom = Math.round((parseFloat(getComputedStyle(bbar).bottom) || 0) + bbar.getBoundingClientRect().height + 10) + 'px';
  }
  function fermer(){ c.remove(); document.querySelectorAll('.tour-cible').forEach(function(x){ x.classList.remove('tour-cible'); });
    try { history.replaceState(null, '', location.pathname + location.hash); } catch(err){} }
  c.querySelector('.x').addEventListener('click', fermer);
  var f = c.querySelector('.fin'); if (f) f.addEventListener('click', fermer);
  if (e.cible){
    var cible = document.querySelector(e.cible);
    // Land on the TOP of the tool (it is often taller than the screen), just under the top bar.
    if (cible){ cible.classList.add('tour-cible'); setTimeout(function(){ window.scrollTo({ top: cible.getBoundingClientRect().top + window.scrollY - 92, behavior:'instant' }); }, 300); }
  }
  var suivant = c.querySelector('.tour-pied .btn.primary'); if (suivant) suivant.focus({ preventScroll:true });
}
var n = parseInt(new URLSearchParams(location.search).get('tour'), 10);
if (n >= 0 && ETAPES[n] && ETAPES[n].page === page) setTimeout(function(){ visite(n); }, 400);

/* The frame moves the content, so the browser's jump to #anchor is lost: redo it once everything is in place. */
if (location.hash.length > 1){
  var cibleAncre = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (cibleAncre) setTimeout(function(){ cibleAncre.scrollIntoView({ behavior:'instant', block:'start' }); }, 60);
}

window.Cadre = { ico:ico, esc:esc, eur:eur, toast:toast, journal:journal, reveler:reveler, visite:visite };
})();
