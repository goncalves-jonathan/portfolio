/* Shared frame of the showcase: navigation rail, top bar, phone tabs, "Behind the scenes" panel, toasts.
   Each page sets on <body>: data-page (accueil|devis|salon|prospection|ventes|catalogue), data-racine (path
   to the site root, e.g. "../../"), data-titre, and data-coulisses="colonne" (the panel goes into [data-coulisses-ici])
   or "flottant" (button in the top bar). The page content is a <main class="content">.
   API: Cadre.ico(name), Cadre.esc(s), Cadre.eur(n), Cadre.toast(text), Cadre.journal(src, title, detail). */
(function(){
'use strict';
var ICONES = '<symbol id="i-home" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></symbol><symbol id="i-devis" viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></symbol><symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></symbol><symbol id="i-chart" viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></symbol><symbol id="i-settings" viewBox="0 0 24 24"><path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/></symbol><symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol><symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol><symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></symbol><symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></symbol><symbol id="i-truck" viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></symbol><symbol id="i-leaf" viewBox="0 0 24 24"><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 12-4 16-9 16Z"/><path d="M4 21c3-6 7-9 12-11"/></symbol><symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol><symbol id="i-apple" viewBox="0 0 24 24"><path d="M12 7.5c-1.6-1.4-4.2-1.8-6-.3S3.2 11.4 4.1 14.7 7.6 21 9.6 21c1.1 0 1.5-.6 2.4-.6s1.3.6 2.4.6c2 0 4.6-3 5.5-6.3s-.2-6.4-2-7.6-4.3-.9-5.9.4z"/><path d="M12 7.5c0-2 1-3.6 3.2-4.3"/></symbol><symbol id="i-cookie" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9 9h.01M15 10h.01M10 15h.01M15.5 15h.01"/></symbol><symbol id="i-coffee" viewBox="0 0 24 24"><path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3v3M12 3v3"/></symbol><symbol id="i-cal" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></symbol><symbol id="i-send" viewBox="0 0 24 24"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></symbol><symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></symbol><symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol><symbol id="i-more" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></symbol><symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol><symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></symbol><symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></symbol><symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></symbol><symbol id="i-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></symbol><symbol id="i-down" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></symbol><symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/></symbol><symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol><symbol id="i-back" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol><symbol id="i-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol><symbol id="i-chevr" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></symbol><symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol><symbol id="i-tent" viewBox="0 0 24 24"><path d="M3 20 12 4l9 16z"/><path d="M9 20l3-6 3 6"/></symbol><symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/></symbol><symbol id="i-building" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/></symbol><symbol id="i-inbox" viewBox="0 0 24 24"><path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z"/></symbol><symbol id="i-pen" viewBox="0 0 24 24"><path d="M15 4l5 5L9 20H4v-5z"/><path d="M13 6l5 5"/></symbol><symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></symbol><symbol id="i-percent" viewBox="0 0 24 24"><path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/></symbol><symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></symbol><symbol id="i-book" viewBox="0 0 24 24"><path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/></symbol><symbol id="i-tag" viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></symbol><symbol id="i-clip" viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 3h6v3H9z"/></symbol><symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol><symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></symbol><symbol id="i-drag" viewBox="0 0 24 24"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></symbol><symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></symbol><symbol id="i-gift" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-1.5-3-5-3.5-5-1.5S10 8 12 8zM12 8c1.5-3 5-3.5 5-1.5S14 8 12 8z"/></symbol><symbol id="i-file" viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></symbol><symbol id="i-hub" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 6.5 10 10M17 6.5 14 10M17 17.5 14 14"/></symbol><symbol id="i-history" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 8v4l3 2"/></symbol><symbol id="i-ext" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></symbol><symbol id="i-logout" viewBox="0 0 24 24"><path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"/><path d="M10 17l-5-5 5-5M5 12h11"/></symbol><symbol id="i-grid" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></symbol>';

var CONTACT = { u:'jgoncalves77280', d:'gmail.com', li:'https://www.linkedin.com/in/jonathan-goncalves-736919170' };
var CV_PDF = 'cv/Jonathan_Goncalves_CV.pdf';   /* relative to the site root: always prefixed with `racine` */

/* Case-study frame for every demo page: a night-green banner, then Listen / Blocker / Build, the demo, then Teach / Result.
   Texts describe Jonathan's skills and what was built; the companies and figures inside the demos are made up. */
var QUETES = {
  devis: { n:1, t:'The quote that <em>took a day</em>', p:'How a quote the customer adjusts and signs online replaced the PDF ping-pong, for a sales team that sends quotes every day.',
    listen:['The team and its routine','Sales sent every quote as a PDF. Customers changed quantities over the phone, so each change meant a new PDF, then printing and scanning to sign, then typing it all into the CRM.'],
    blocker:['A day lost per back-and-forth','Every change restarted the PDF loop, signing meant printing or a clunky portal, and nobody knew when the customer actually opened the quote.'],
    build:['A quote that signs itself','A page the customer adjusts, the price updating live, signed with a finger. The CRM, the team chat and the tasks follow on their own, with safeguards so a retry never creates a duplicate.'],
    essai:'Change a quantity, then sign at the bottom.',
    teach:["What I learned rolling it out","Months after launch, I checked real use and found the online signature had stopped being used: customers were sent down another path. I put it back on the customer's path. Lesson: a tool isn't done when it ships, it's done when people use it."],
    photo:{ img:'img/vignette-devis.jpg', legende:'the quote, adjusted by the customer' },
    chiffres:[['1 link','instead of a new PDF for every change'],['Live','price that follows each change'],['0','retyping: the CRM updates itself'],['0','duplicate deals, even after a retry']],
    citation:{ t:'Each back-and-forth on a quote cost me a day, sometimes the deal.', qui:'Jonathan' },
    equipes:['Sales','Order admin','Management'],
    notes:[{ titre:'2. Adjust your basket', t:'change a quantity: the price follows' },{ titre:'3. Sign online', t:'sign here, with a finger or a mouse' }],
    teachCartes:[["Check real use", "Months after launch, I looked at what people actually did."], ["Put it back on the path", "Customers had been sent down another path; I restored the online signature."], ["Done means used", "A tool isn't done when it ships."]] },
  salon: { n:2, t:'The cards lost <em>at the show</em>', p:'How a trade-show app that works with no network got every contact from the stand to the CRM, clean.',
    listen:['The team and its routine','On the stand, salespeople collected business cards and notes on paper or in their phone, then typed them into the CRM days later.'],
    blocker:['Good leads lost between the stand and the CRM','The network drops, cards get lost, and contacts reach the CRM twice or half filled in, long after the conversation.'],
    build:['Capture that never loses a card','Every contact is kept on the phone, even offline, with its status always visible. Nothing is sent before a human review, and a double send never creates a duplicate.'],
    essai:'Turn the network off, capture a contact, then turn it back on.',
    teach:["What I learned rolling it out","At a trade show, 58 of 58 leads came through with no network. Voice notes were dropped by the team on day one, so I kept capture to a few taps and moved qualification to after the show."],
    photo:{"img": "img/vignette-salon.jpg", "legende": "the app on a phone, even offline"},
    chiffres:[["58 / 58", "trade-show cards received, with no network"], ["Offline", "capture keeps working on the stand"], ["0", "duplicates: a double send is blocked"], ["Same day", "reviewed and sent that evening"]],
    citation:{"t": "I come back from a show with a pocket full of cards, and half of them never reach the CRM.", "qui": "a sales rep, back from every show"},
    equipes:["Sales", "Events"],
    notes:[{"titre": "New contact", "t": "capture a contact, even with no network"}, {"titre": "My cards", "t": "every card shows where it stands"}],
    teachCartes:[["58 of 58", "Leads came through at a trade show, with no network."], ["Voice notes dropped", "The team dropped them on day one."], ["A few taps", "Capture stays short; qualification moves to after the show."]] },
  prospection: { n:3, t:'Who do I <em>call today?</em>', p:'How a prospecting desk turned the first hour of the day into calls instead of searching.',
    listen:['The team and its routine','Reps started each morning working out who to call, then spent the afternoon copying their calls into the CRM.'],
    blocker:['More time searching than calling','No clear order, signals seen too late, and follow-ups written from scratch every time.'],
    build:['One screen for the morning','Prospects ranked on concrete buying signals with a readable score, each call outcome recorded with its next step, and an AI first draft of the follow-up that a person reviews before sending.'],
    essai:'Pick a prospect, read why it ranks high, then draft the follow-up.',
    teach:["What I learned rolling it out","Usage stayed low at first. I measured it, then moved the useful parts where people already were: a morning message in the team chat and a queue inside the shared hub."],
    photo:{"img": "img/vignette-prospection.jpg", "legende": "today’s queue, ranked"},
    chiffres:[["1 queue", "ranked every morning"], ["Explained", "a score you can read, signal by signal"], ["Reviewed", "AI drafts are never sent on their own"], ["1 click", "debrief, with a dated next task"]],
    citation:{"t": "I spend the first hour of the day deciding who to call.", "qui": "a sales rep, every morning"},
    equipes:["Sales", "SDRs"],
    notes:[{"titre": "Call queue", "t": "pick a prospect: the score explains itself"}],
    teachCartes:[["Measure first", "Usage stayed low at first."], ["A morning message", "In the team chat, where people already were."], ["A queue in the hub", "Inside the shared hub."]] },
  hub: { n:4, t:'Ten tools, <em>four different numbers</em>', p:'How ten separate tools became one hub where each person opens the app and sees, in order, what to do today.',
    listen:['The teams and their routine','Sales, account management and support each had their own screens, and every meeting started with a debate about which figure was right.'],
    blocker:['The same number counted four ways','Quotes to follow up came out as 9, 11, 15 or 19 depending on the screen. Nobody knew where to look first.'],
    build:['One hub for every team','One app behind the company sign-in, with rights per role, a Today queue of ten cards at most, a morning message and one definition per number.'],
    essai:'Switch between people and see each one’s queue for today.',
    teach:["What I learned rolling it out","I count real actions, not page views, and AI test runs are excluded. The first counts showed uneven use per person, so each person now gets their own short daily queue and a morning message."],
    photo:{"img": "img/vignette-hub.jpg", "legende": "one Today queue per person"},
    chiffres:[["10+ tools", "gathered in one hub for every team"], ["1", "definition per number, everywhere"], ["10 cards", "at most in each person’s Today queue"], ["15 min", "between two cross-checks of quotes with the CRM"]],
    citation:{"t": "Every meeting starts with the same question: which screen is right?", "qui": "the logistics team"},
    equipes:["Sales", "Account management", "Support", "Management"],
    notes:[{"titre": "Quote verdicts", "t": "every quote gets a verdict, checked with the CRM"}, {"titre": "Honest usage", "t": "real actions only, AI agents excluded"}],
    teachCartes:[["Real actions only", "Not page views, and AI test runs are excluded."], ["Uneven use", "The first counts showed it, person by person."], ["A daily queue each", "A short queue and a morning message for each person."]] },
  assistant: { n:5, t:'The same question, <em>ten times a week</em>', p:'How an assistant that cites its sources and says “I don’t know” took the repeated questions off one person’s desk.',
    listen:['The team and its routine','The same questions landed on the same expert ten times a week, by chat, by email and in the corridor.'],
    blocker:['An expert as the bottleneck, and bots that guess','Answers lived in people’s heads, and a chatbot that guesses sounds confident even when it is wrong.'],
    build:['An assistant that learns','It answers with its source, keeps unknown questions for a person to validate, never invents a price, and gets better with every validated answer.'],
    essai:'Ask a question it knows, then one it doesn’t.',
    teach:["What I learned rolling it out","Questions it can't answer are kept, I validate the answer once, and it's reused after."],
    photo:{"img": "img/vignette-assistant.jpg", "legende": "answers with their source"},
    chiffres:[["Sourced", "every answer cites its sheet"], ["0", "invented prices: read from the catalogue"], ["Validated", "unknown questions wait for a person"], ["1 button", "to reach a real person"]],
    citation:{"t": "The same question lands on my desk ten times a week.", "qui": "what I kept hearing from customer care"},
    equipes:["Sales", "Customer care", "Account management"],
    notes:[{"titre": "The same assistant, with a way out", "t": "the customer can always reach a person"}],
    teachCartes:[["Kept", "Questions it can't answer are kept."], ["Validated once", "I validate the answer a single time."], ["Reused", "The validated answer is used afterwards."]] },
  parcours: { n:6, t:'Typed twice <em>after every signature</em>', p:'How a signed quote now starts the whole chain on its own, down to a supplier site that has no API.',
    listen:['The team and its routine','After each signature, order admin retyped the same details into the CRM, the customer record and the supplier’s extranet.'],
    blocker:['A copy-paste chore with real risk','The supplier site has no API, and one slip could create an account for the wrong customer.'],
    build:['One chain from signature to account','The signed form pre-fills everything downstream. A queue and a Chrome extension fill the supplier’s form, with the target checked before every write and a dry run first.'],
    essai:'Run the chain step by step and watch each system update.',
    teach:["What I learned rolling it out","A colleague used to build each account link by hand, about 85 times. Now it's one button, with a check that blocks the wrong customer."],
    photo:{"img": "img/vignette-parcours.jpg", "legende": "from signature to account"},
    chiffres:[["1 entry", "the signed form pre-fills every step"], ["Checked", "the target before anything is written"], ["1 deal", "one account, thanks to a content-based key"], ["Visible", "failures stay, with a replay button"]],
    citation:{"t": "After every signature, I type the same customer three times.", "qui": "order admin, after every signature"},
    equipes:["Order admin", "Sales"],
    notes:[{"titre": "Run it", "t": "run the chain step by step"}, {"titre": "Queue", "t": "each step keeps its status"}],
    teachCartes:[["By hand, about 85 times", "Each account link was built by a colleague."], ["One button", "Now a single click."], ["A check", "It blocks the wrong customer."]] },
  ventes: { n:7, t:'The <em>monthly recount</em>', p:'How a sales dashboard that reconciles two sources ended the monthly spreadsheet and the debate about which figure is right.',
    listen:['The team and its routine','At the start of every month, someone rebuilt the sales figures by hand in a spreadsheet.'],
    blocker:['Two sources, two totals','The CRM said one number, billing another, and nobody knew where the difference came from.'],
    build:['This month’s sales, read in ten seconds','It reads both sources, recomputes everything from the same data, lists each gap with its cause and breaks the difference down to zero.'],
    essai:'Change the period and follow a gap down to its cause.',
    teach:["What I learned rolling it out","I built it for my own monthly recount first, then shared the same screen so the discussion moved from which figure is right to what to do."],
    photo:{"img": "img/vignette-ventes.jpg", "legende": "the month, read in ten seconds"},
    chiffres:[["2 sources", "CRM and billing, one figure"], ["0", "unexplained gap: broken down to zero"], ["Daily", "a dashboard current every morning"], ["Listed", "mismatches, each with its reason"]],
    citation:{"t": "Which figure is right, the CRM or billing?", "qui": "management, before every review"},
    equipes:["Sales", "Management", "Finance"],
    notes:[{"titre": "CRM ↔ billing reconciliation", "t": "the two sources, side by side"}, {"titre": "Explain the gap", "t": "follow a gap down to its cause"}],
    teachCartes:[["Built for my own recount", "First for my monthly recount."], ["Then shared", "The same screen, shared with others."], ["From which to what", "From which figure is right to what to do."]] },
  catalogue: { n:8, t:'The catalogue <em>nobody read</em>', p:'How a living catalogue answers the usual questions and tells the salesperson when a visitor is ready to talk.',
    listen:['The team and its routine','Sales sent a PDF catalogue by email and waited, with no idea who had opened it.'],
    blocker:['A PDF nobody read to the end','The same three questions came back on every call, and the right moment to call was always missed.'],
    build:['A catalogue that advises','The visitor builds their space, a mascot gives advice, prices follow their city, and the quote request arrives ready, with a signal to the salesperson.'],
    essai:'Pick a city, add a few plants, then ask for a quote.',
    teach:["What I learned rolling it out","Nothing is measured yet for this one. What the demo shows: a visitor picks a delivery city, answers three questions and gets a recommended selection, with prices that follow the area, and the salesperson is alerted when a visitor is engaged."],
    photo:{"img": "img/vignette-catalogue.jpg", "legende": "a catalogue that advises"},
    chiffres:[["3 questions", "to a recommended selection"], ["0", "wrong prices: shown once the area is known"], ["Live", "a catalogue that is always current"], ["Alert", "to the salesperson when a visitor is engaged"]],
    citation:{"t": "I send the PDF catalogue and never know if anyone opened it.", "qui": "a sales rep, after every send"},
    equipes:["Sales", "Marketing"],
    notes:[{"titre": "Where should we deliver?", "t": "pick a city: the prices follow it"}, {"titre": "Not sure? Three questions.", "t": "three questions, one selection"}],
    teachCartes:[["Pick a city", "Prices follow the delivery area."], ["Three questions", "They lead to a recommended selection."], ["A signal", "The salesperson is alerted when a visitor is engaged."]] },
  academy: { n:9, t:'Learning <em>on the job</em>', p:'How a five-day path per role made new hires autonomous instead of dependent on whoever was free.',
    listen:['The teams and their routine','New hires in sales, account management and customer care learned by shadowing whoever had time.'],
    blocker:['The same questions for every newcomer','Answers were scattered in old emails and in people’s heads, and nobody checked what had been understood.'],
    build:['A first week that teaches','A path per role over five days: short lessons, quizzes with instant feedback, objection cards and message templates whose figures come from the tools.'],
    essai:'Switch roles, take the quiz, then copy a template.',
    teach:["What I learned rolling it out","Nothing is measured yet for this one. What is in place: a five-day path per role, with lessons I wrote with each team, quizzes with instant feedback and message templates whose figures come from the tools."],
    photo:{"img": "img/vignette-academy.jpg", "legende": "a five-day path per role"},
    chiffres:[["5 days", "a path for each role"], ["1 lesson", "a day, short and focused"], ["Instant", "feedback on every quiz answer"], ["0", "outdated prices in the templates"]],
    citation:{"t": "In my first week, I asked the same questions as everyone before me.", "qui": "a new hire, first week"},
    equipes:["Sales", "Account management", "Customer care"],
    notes:[{"sel": ".ay-roles", "t": "switch roles: the path changes"}, {"sel": "#ay-quiz", "t": "answer: the correction is instant"}],
    teachCartes:[["A path per role", "Five days each."], ["Lessons written with each team", "Short and focused."], ["Quizzes and templates", "Instant feedback; the figures come from the tools."]] },
  methode: { n:0, label:'UNDER THE HOOD', t:'How I work <em>with AI</em>', p:'A small team of AI agents, run like a sales floor: a lead session, parallel work, and guardrails that block mistakes before they happen.',
    listen:['The starting point','AI writes code fast, and it can break things just as fast: a wrong account, real data deleted, one session undoing another’s fix.'],
    blocker:['Speed without proof','An agent can say “fixed” when it isn’t, and a long conversation slowly loses the detail.'],
    build:['A way of working','A coordinating session hands out batches, safety hooks refuse risky commands mechanically, and every fix must be proven by a test that fails on the old code.'],
    essai:'Try to ship a risky change and watch it get blocked.',
    teach:["What I learned rolling it out",'The rules are written down where every session reads them, so a new session works the same way from its first minute.'],
    photo:{"img": "img/vignette-methode.jpg", "legende": "agents, guardrails, tests"},
    chiffres:[["1 lead", "session coordinating parallel ones"], ["Hooks", "that refuse risky commands mechanically"], ["Proof", "a test that fails on the old code, then passes"], ["Memory", "shared by every session"]],
    citation:{"t": "AI made me fast, but speed without proof breaks things in production.", "qui": "Jonathan"},
    notes:[{"titre": "From idea to live, step by step", "t": "watch each step get checked"}, {"titre": "Try to ship a risky change", "t": "try it: the hook says no"}],
    teachCartes:[["Written rules", "Every session reads them first."], ["Shared memory", "What one session learns, the next one knows."], ["Proof before done", "A fix counts once a test proves it."]] }
};

var PICTOS = ['<svg class="picto" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="12" width="36" height="44" rx="4" fill="#FFC83D" stroke="#1F1A14" stroke-width="2.5"/><path d="M18 24h20M18 32h16M18 40h18" stroke="#1F1A14" stroke-width="2.5" stroke-linecap="round"/><path d="M44 44l10-26 4 2-10 26-5 3z" fill="#FF7A45" stroke="#1F1A14" stroke-width="2.5" stroke-linejoin="round"/></svg>','<svg class="picto" viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="10" width="30" height="30" fill="#FFC83D" stroke="#1F1A14" stroke-width="2.5" transform="rotate(-6 23 25)"/><circle cx="38" cy="36" r="13" fill="#FFF8EC" stroke="#1F1A14" stroke-width="3"/><path d="M47 45l10 10" stroke="#1F1A14" stroke-width="5" stroke-linecap="round"/><path d="M33 36h10" stroke="#C42E57" stroke-width="3" stroke-linecap="round"/></svg>','<svg class="picto" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6l5 15 15 5-15 5-5 15-5-15-15-5 15-5z" fill="#FF7A45" stroke="#1F1A14" stroke-width="2.5" stroke-linejoin="round"/><rect x="14" y="46" width="16" height="12" rx="2" fill="#3DAA67" stroke="#1F1A14" stroke-width="2.5"/><rect x="34" y="46" width="16" height="12" rx="2" fill="#1D6B45" stroke="#1F1A14" stroke-width="2.5"/></svg>','<svg class="picto" viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="8" width="52" height="34" rx="3" fill="#1D6B45" stroke="#1F1A14" stroke-width="2.5"/><path d="M14 18h22M14 26h30M14 34h16" stroke="#FFF8EC" stroke-width="3" stroke-linecap="round"/><path d="M48 30l4 4 6-8" stroke="#FFC83D" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="52" r="6" fill="#FFC83D" stroke="#1F1A14" stroke-width="2.5"/><circle cx="44" cy="52" r="6" fill="#FF7A45" stroke="#1F1A14" stroke-width="2.5"/></svg>'];
var AUTOCOLLANT = '<svg class="fruit" viewBox="0 0 80 80" aria-hidden="true"><path d="M40 20c-6-5-16-6-22 0s-8 18-4 28 12 22 20 22c4 0 5-2 6-2s2 2 6 2c8 0 16-12 20-22s2-22-4-28-16-5-22 0z" fill="#C42E57" stroke="#1F1A14" stroke-width="3"/><path d="M40 20c0-7 3-12 10-14" fill="none" stroke="#1F1A14" stroke-width="3" stroke-linecap="round"/><path d="M44 12c6-6 14-4 16 0-6 4-12 4-16 0z" fill="#3DAA67" stroke="#1F1A14" stroke-width="2.5"/><path d="M26 32c-3 4-4 9-3 14" fill="none" stroke="#FFF8EC" stroke-width="4" stroke-linecap="round" opacity=".7"/></svg>';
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
  { id:'academy',     lib:'Onboarding academy',    ico:'i-book',   href:'demos/academy/index.html' },
  { id:'methode',     lib:'How I work with AI',    ico:'i-layers', href:'demos/methode/index.html' }
];
var COURT = { accueil:'Home', devis:'Quote', salon:'Show', prospection:'Prospect', ventes:'Sales', catalogue:'Catalogue', hub:'Hub', assistant:'Assistant', parcours:'Chain', academy:'Academy', methode:'Method' };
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
/* Skip link: first stop of the keyboard tab order, visible only when focused. */
contenu.id = contenu.id || 'contenu';
contenu.setAttribute('tabindex', '-1');
var evite = document.createElement('a'); evite.className = 'skip'; evite.href = '#' + contenu.id; evite.textContent = 'Skip to content';
b.insertBefore(evite, b.firstChild);
var cadre = document.createElement('div'); cadre.className = 'cadre';
var app = document.createElement('div'); app.className = 'app';
var rail = document.createElement('nav'); rail.className = 'rail'; rail.setAttribute('aria-label', 'Demos');
var main = document.createElement('div'); main.className = 'main';
var barre = document.createElement('header'); barre.className = 'bar-top';
var onglets = document.createElement('nav'); onglets.className = 'tabbar'; onglets.setAttribute('aria-label', 'Demos');

rail.innerHTML = '<a class="word" href="' + racine + 'index.html">Jonathan<span>.</span></a>' +
  '<div class="groupe">Portfolio</div>' +
  lien(PAGES[0]) +
  '<div class="groupe">Sales tools</div>' +
  PAGES.slice(1, 6).map(lien).join('') +
  '<div class="groupe">Beyond sales</div>' +
  PAGES.slice(6, 10).map(lien).join('') +
  '<div class="groupe">Under the hood</div>' +
  lien(PAGES[10]) +
  '<div class="rail-foot">' +
    '<div class="me"><img class="av" src="' + racine + 'photo.jpg" alt="" width="38" height="38" style="object-fit:cover"><div><b>Jonathan Goncalves</b><span>Sales &amp; AI tool builder</span></div></div>' +
    '<a class="btn sec sm" href="' + racine + 'index.html#contact">' + ico('i-mail', 's') + 'Get in touch</a>' +
  '</div>';
function lien(p){
  return '<a class="nv' + (p.id === page ? ' on' : '') + '" href="' + racine + p.href + '"' + (p.id === page ? ' aria-current="page"' : '') + '>' +
    ico(p.ico) + '<span>' + p.lib + '</span></a>';
}
var ONGLETS = [{ id:'accueil', lib:'Home', ico:'i-home', href:'index.html' }, { id:'outils', lib:'Tools', ico:'i-grid', href:'index.html#outils' },
  { id:'about', lib:'About', ico:'i-users', href:'index.html#about' }, { id:'contact', lib:'Contact', ico:'i-mail', href:'index.html#contact' }];
onglets.innerHTML = ONGLETS.map(function(p){
  var on = (p.id === 'accueil' && page === 'accueil') || (p.id === 'outils' && page !== 'accueil');
  return '<a class="' + (on ? 'on' : '') + '" href="' + racine + p.href + '">' + ico(p.ico) + '<span>' + p.lib + '</span></a>';
}).join('');

var titre = d.titre || 'Home';
barre.classList.add('nav');
barre.innerHTML = (page === 'accueil'
    ? '<a class="nav-logo" href="' + racine + 'index.html">Jonathan<span>.</span></a>'
    : '<a class="nav-retour" href="' + racine + 'index.html#outils" aria-label="Back to quests">' + ico('i-back', 's') + '<span>Back to quests</span></a>') +
  (d.coulisses ? '<button class="btn sec sm btn-coulisses" type="button" aria-expanded="false">' + ico('i-layers', 's') + '<span class="lib">Behind the scenes</span> <span class="cnt">0</span></button>' : '') +
  '<nav class="nav-liens" aria-label="Sections"><a href="' + racine + 'index.html#outils">Work</a><a href="' + racine + 'index.html#about">About</a>' +
  '<a class="nav-contact btn-contact" href="' + racine + 'index.html#contact">Contact</a>' +
  '<a class="nav-cv" href="' + racine + CV_PDF + '" target="_blank" rel="noopener">CV</a></nav>';

contenu.parentNode.insertBefore(cadre, contenu);
main.appendChild(barre); main.appendChild(contenu);
app.appendChild(main); cadre.appendChild(app);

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


/* Case-study frame, built with the home page's layout ideas: night-green banner with a polaroid, a band of key facts,
   a taped quote, the four illustrated steps of "How I work", hand-written notes around the demo, a green Teach panel,
   and the result as big boxes. Pages without the richer data fall back to the simple version. */
(function(){
  var q = QUETES[page]; if (!q || page === 'accueil') return;
  var tete = document.querySelector('.ecran-tete'); if (!tete) return;
  function carte(lbl, x){ return '<section class="card rev"><span class="cs-n">' + lbl + '</span><h2 class="h3">' + esc(x[0]) + '</h2><p>' + esc(x[1]) + '</p></section>'; }
  function etape(n, lbl, x){ return '<section class="cs-etape rev"><span class="num">' + n + '</span>' + PICTOS[n - 1] + '<span class="cs-n">' + lbl + '</span><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></section>'; }
  var riche = !!q.chiffres;
  var garde = [].slice.call(tete.querySelectorAll('button,[id]'));
  tete.className = 'ecran-tete qb' + (q.photo ? ' qb-photo' : '');
  tete.innerHTML = '<div><span class="quete">' + (q.label ? esc(q.label) : 'QUEST ' + (q.n < 10 ? '0' : '') + q.n + '<span class="badge-px">LIVE</span>') + '</span>' +
    '<h1 class="h1">' + q.t + '</h1><p class="lead">' + esc(q.p) + '</p></div>' +
    (q.photo ? '<figure class="qb-polaroid"><div class="cadre-photo"><img src="' + racine + q.photo.img + '" alt="" width="640" height="360"></div>' +
      '<span class="legende">' + esc(q.photo.legende) + '</span>' + AUTOCOLLANT.replace('class="fruit"', 'class="fruit"') + '</figure>' : '');
  if (garde.length){ var ac = document.createElement('div'); ac.className = 'qb-actions'; garde.forEach(function(x){ ac.appendChild(x); }); tete.firstChild.appendChild(ac); }
  var pq = document.querySelector('.pourquoi'); if (pq) pq.remove();
  document.querySelectorAll('.cs-etapes,.cs-essai').forEach(function(x){ x.remove(); });
  var apres = tete;
  function poser(el){ apres.insertAdjacentElement('afterend', el); apres = el; }
  if (riche){
    var ch = document.createElement('div'); ch.className = 'cs-chiffres';
    ch.innerHTML = q.chiffres.map(function(c){ return '<div class="cs-chiffre rev"><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></div>'; }).join('');
    poser(ch);
    if (q.citation){ var ci = document.createElement('figure'); ci.className = 'cs-citation rev';
      ci.innerHTML = '<span class="scotch" aria-hidden="true"></span><span class="cs-n">THE BLOCKER</span><p>\u201c' + esc(q.citation.t) + '\u201d</p><figcaption>\u2014 ' + esc(q.citation.qui) + '</figcaption>'; poser(ci); }
    var et = document.createElement('section'); et.className = 'cs-quest';
    et.innerHTML = '<div class="sec-h"><h2 class="h2">How this quest went</h2><span>The same four steps as every tool.</span></div>' +
      '<div class="cs-etapes4">' + etape(1, 'LISTEN', q.listen) + etape(2, 'SPOT THE FRICTION', q.blocker) + etape(3, 'BUILD', q.build) + '</div>' +
      (q.equipes ? '<div class="cs-equipes"><span class="t">Teams involved:</span>' + q.equipes.map(function(x){ return '<span class="cs-equipe">' + esc(x) + '</span>'; }).join('') + '</div>' : '');
    poser(et);
  } else {
    var et2 = document.createElement('div'); et2.className = 'cs-etapes';
    et2.innerHTML = carte('1 \u00b7 LISTEN', q.listen) + carte('2 \u00b7 THE BLOCKER', q.blocker) + carte('3 \u00b7 BUILD', q.build);
    poser(et2);
  }
  var essai = document.createElement('p'); essai.className = 'cs-essai';
  essai.innerHTML = '<span class="quete">&#9654; TRY IT</span><span>The real tool, rebuilt on made-up data. ' + esc(q.essai) + '</span>';
  poser(essai);
  // hand-written notes next to the parts of the demo worth trying
  (q.notes || []).forEach(function(n){
    var cible = n.sel ? document.querySelector(n.sel) : [].slice.call(document.querySelectorAll('h3,h2')).filter(function(h){ var x = h.textContent.trim(); return x === n.titre || x.slice(-n.titre.length) === n.titre; })[0];
    if (cible){ var s = document.createElement('span'); s.className = 'cs-note'; s.innerHTML = '<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M38 4 Q18 2 6 18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M4 10 L6 19 L14 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' + esc(n.t); var ancre = cible.parentElement && cible.parentElement.classList.contains('sec-h') ? cible.parentElement : cible; if (n.sel) ancre.insertAdjacentElement('beforebegin', s); else ancre.insertAdjacentElement('afterend', s); }
  });
  var gains = []; try { gains = JSON.parse(document.getElementById('histoire').textContent).gains || []; } catch(e){}
  if (riche){
    var te = document.createElement('section'); te.className = 'cs-teach rev';
    te.innerHTML = '<div><span class="num">4</span>' + PICTOS[3] + '<span class="cs-n">TEACH</span><h2 class="h2">' + esc(q.teach[0]) + '</h2><p>' + esc(q.teach[1]) + '</p></div>' +
      '<ul>' + (q.teachCartes || []).map(function(c){ return '<li><b>' + esc(c[0]) + '</b>' + esc(c[1]) + '</li>'; }).join('') + '</ul>';
    contenu.appendChild(te);
    var re = document.createElement('section'); re.className = 'cs-result';
    re.innerHTML = '<div class="sec-h"><h2 class="h2">What it changes</h2><span>What changed for the team.</span></div><div class="cs-chiffres cs-gains">' +
      gains.map(function(g){ return '<div class="cs-chiffre rev"><b>' + esc(g[1]) + '</b><span>' + esc(g[2]) + '</span></div>'; }).join('') + '</div>';
    contenu.appendChild(re);
  } else {
    var fin = document.createElement('div'); fin.className = 'cs-etapes cs-fin';
    fin.innerHTML = carte('4 \u00b7 TEACH', q.teach) + '<section class="card rev"><span class="cs-n">5 \u00b7 RESULT</span><h2 class="h3">What changed</h2><ul>' +
      gains.map(function(g){ return '<li><b>' + esc(g[1]) + '.</b> ' + esc(g[2]) + '</li>'; }).join('') + '</ul></section>';
    contenu.appendChild(fin);
  }
})();

/* "The story" block: read from <script type="application/json" id="histoire"> and placed at the bottom of <main>,
   folded in a <details> ("Full story, 2 min") so the case study stays short. Then the previous / next quest links
   and the end-of-quest call to action. */
(function(){
  var src = document.getElementById('histoire'); if (!src) return;
  var h; try { h = JSON.parse(src.textContent); } catch(e){ console.error('histoire illisible', e); return; }
  var s = document.createElement('section'); s.className = 'hi'; s.id = 'story';
  var det = document.createElement('details'); det.className = 'hi-det';
  det.innerHTML =
    '<summary><span>Full story, 2 min</span>' + ico('i-chev', 's') + '</summary>' +
    '<div class="hi-corps">' +
    '<div class="hi-tete"><span class="eyebrow">The story</span><h2 class="h2">' + esc(h.titre) + '</h2></div>' +
    '<div class="hi-g1">' +
      '<div class="card hi-pourquoi rev"><div class="h3">' + ico('i-spark') + 'Why I built it</div><blockquote>' + esc(h.pourquoi) + '</blockquote>' +
        '<div class="sig"><img class="av sm" src="' + racine + 'photo.jpg" alt="" width="28" height="28" style="object-fit:cover">Jonathan</div></div>' +
    '</div>' +
    '<div class="hi-g2 hi-comment">' +
      '<div class="card rev"><div class="h3">' + ico('i-pen') + 'How I built it</div><ol class="tl">' +
        h.comment.map(function(c){ return '<li><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></li>'; }).join('') + '</ol></div>' +
      '<div class="card rev"><div class="h3">' + ico('i-layers') + 'Under the hood</div><p class="t2 small" style="margin:0">' + esc(h.dessous) + '</p>' +
        '<div class="hi-pile">' + h.pile.map(function(p){ return '<span class="pill">' + esc(p) + '</span>'; }).join('') + '</div></div>' +
    '</div>' +
    '<div class="hi-gains">' + h.gains.map(function(g){
      return '<div class="card hi-gain rev"><div class="ic">' + ico(g[0]) + '</div><b>' + esc(g[1]) + '</b><p>' + esc(g[2]) + '</p></div>';
    }).join('') + '</div>' +
    '<div class="hi-comp"><span class="lbl">Skills shown:</span>' + h.competences.map(function(c){ return '<span class="pill brand">' + esc(c) + '</span>'; }).join('') + '</div>' +
    '</div>';
  s.appendChild(det);

  /* Previous / next quest: quests 01 to 09 by their number, then "How I work with AI", then Contact. */
  var cles = Object.keys(QUETES).sort(function(a, c){ return (QUETES[a].n || 99) - (QUETES[c].n || 99); });
  function etiquette(k){
    var q = QUETES[k], t = q.t.replace(/<[^>]+>/g, '');
    return (q.n ? 'Quest ' + (q.n < 10 ? '0' : '') + q.n + ' · ' : '') + t;
  }
  function hrefDe(k){ var p = PAGES.filter(function(x){ return x.id === k; })[0]; return racine + p.href; }
  var i = cles.indexOf(page);
  var avant = i > 0 ? { href:hrefDe(cles[i - 1]), t:etiquette(cles[i - 1]) } : { href:racine + 'index.html#outils', t:'All quests' };
  var apres = i >= 0 && i < cles.length - 1 ? { href:hrefDe(cles[i + 1]), t:etiquette(cles[i + 1]) } : { href:racine + 'index.html#contact', t:'Contact' };
  var nav = document.createElement('nav'); nav.className = 'hi-nav'; nav.setAttribute('aria-label', 'Previous and next quest');
  nav.innerHTML =
    '<a class="hi-nav-a av" href="' + avant.href + '">' + ico('i-back', 's') + '<span><small>Previous</small><b>' + esc(avant.t) + '</b></span></a>' +
    '<a class="hi-nav-a ap" href="' + apres.href + '"><span><small>Next</small><b>' + esc(apres.t) + '</b></span>' + ico('i-arrow', 's') + '</a>';
  s.appendChild(nav);

  /* End-of-quest call to action */
  var cta = document.createElement('div'); cta.className = 'hi-cta';
  cta.innerHTML = '<div><h3 class="h3">Hiring for AI enablement or RevOps? Let\'s talk.</h3></div>' +
    '<div class="hi-cta-b"><a class="btn primary" href="' + racine + CV_PDF + '" target="_blank" rel="noopener">' + ico('i-down', 's') + 'CV (PDF)</a>' +
    '<a class="btn sec" data-mail href="' + racine + 'index.html#contact">' + ico('i-mail', 's') + 'Email</a>' +
    '<a class="btn sec" href="' + CONTACT.li + '" target="_blank" rel="noopener">' + ico('i-link', 's') + 'LinkedIn</a></div>';
  s.appendChild(cta);
  cta.querySelector('[data-mail]').href = 'mailto:' + CONTACT.u + '@' + CONTACT.d + '?subject=' + encodeURIComponent('Hello Jonathan (from your portfolio)');
  contenu.appendChild(s);
  reveler(s);

  /* The story is folded: any way of reaching it (header link, #story in the address) opens it. */
  function ouvrirHistoire(){ det.open = true; }
  var tete = document.querySelector('.ecran-tete > div');
  if (tete){ var a = document.createElement('a'); a.className = 'hi-lien'; a.href = '#story'; a.innerHTML = 'Read the full story, 2 min' + ico('i-down', 's'); a.addEventListener('click', ouvrirHistoire); tete.appendChild(a); }
  if (location.hash === '#story') ouvrirHistoire();
  window.addEventListener('hashchange', function(){ if (location.hash === '#story') ouvrirHistoire(); });
})();

/* Guided tour: the step travels in the URL (?tour=N), no storage. */
var ETAPES = [
  { page:'accueil', t:'Welcome: the tools, in two minutes', p:'I\'m a salesperson who builds the tools my team uses. This tour shows each one and the skill it proves. Every demo runs on made-up data: click anything.', comp:['Sales','AI','Automation','Product sense'] },
  { page:'devis', cible:'[data-tour]', t:'A quote the customer signs online', p:'Change the plan or a quantity, then sign at the bottom. Watch the “Behind the scenes” panel: the CRM, the team chat and the tasks update on their own.', comp:['Customer journey','CRM automation','No duplicate deals'] },
  { page:'prospection', cible:'[data-tour]', t:'Who to call today, and why', p:'Pick a prospect: the score is explained by real buying signals. Then draft the follow-up (the AI is simulated here; open \u201cHow it works in my real tool\u201d) and see the tone check at work. Nothing leaves without a human review.', comp:['AI with guardrails','Prioritisation','Sales workflow'] },
  { page:'salon', cible:'[data-tour]', t:'Trade-show capture, even offline', p:'Turn the network off, capture a contact, turn it back on. Nothing is lost, nothing goes to the CRM without a review, and a double send never creates a duplicate.', comp:['Offline-first','Data quality','Reliability'] },
  { page:'ventes', cible:'[data-tour]', t:'Sales numbers you can trust', p:'The dashboard compares the CRM with billing and explains every gap, line by line, down to zero. Try the filters.', comp:['Data reconciliation','Dashboards','Business sense'] },
  { page:'catalogue', cible:'[data-tour]', t:'A catalogue people actually read', p:'Pick a city, take the quiz, add plants. The mascot reacts to what you do, and the salesperson is told when the visitor is ready.', comp:['UX & animation','Lead signals','Front-end craft'] },
  { page:'methode', t:'How it is all built: AI agents with guardrails', p:'One lead session hands batches to parallel sessions, hooks refuse risky commands, and every fix is proven by a test that fails on the old code. Try to ship a risky change and watch it get blocked.', comp:['Agentic workflows','Testing','Guardrails'] },
  { page:'accueil', cible:'#contact', ancre:'#contact', t:'That\'s the tour', p:'Every tool on this page is a version of something I built and use at work. If you\'re hiring for an AI enablement role, let\'s talk.', comp:['Open to AI enablement roles'] }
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
