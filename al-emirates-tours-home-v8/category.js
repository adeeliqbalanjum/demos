/* Al Emirates Tours · category page (30 Nov 2026) · page script. The booking engine is shared/core.js (window.AET).
   category.html = all tours; category.html?c=<filter> = one kind or one place (the same filters as the chips on the home page).
   Every card opens the tour's own page. The words about each kind are plain descriptions of what is in the list. */
(function () {
'use strict';
const A = window.AET, { $, $$, ICO, AED, esc, bySlug, RM, P, TOURS, waLink } = A;
const HOME = 'index.html';

/* ---------- small helpers ---------- */
const toastEl = $('#toast'); let toastT = 0;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3800); }
document.addEventListener('click', (e) => { const a = e.target.closest('[data-soon]'); if (a) { e.preventDefault(); toast(a.dataset.soon); } });
const money = (v, pre) => '<span data-aed="' + v + '"' + (pre ? ' data-pre="' + esc(pre) + '"' : '') + '>' + esc(pre || '') + AED(v) + '</span>';

/* ---------- which list ---------- */
const KINDS = {
  all: ['All tours', 'Every desert safari, cruise, city tour and ticket we run in the UAE. Open a tour for its details and its booking form.'],
  safari: ['Desert safaris', 'Evening, morning, overnight and private safaris in the dunes, with pickup by 4x4.'],
  cruise: ['Cruises', 'Dhow dinner cruises on the Creek, the Canal and the Marina, and boat tours on the water.'],
  yacht: ['Yachts', 'Private yachts by the hour, for your group only, and the yacht party on the Marina.'],
  private: ['City tours', 'Guided city tours, sorted by city. Your own car and guide for the day is the Private City Tour: it has its own page.'],
  tickets: ['Tickets and parks', 'Burj Khalifa, the theme parks, the water parks and the sky: tickets confirmed on WhatsApp.'],
  dubai: ['Tours in Dubai', 'Only what happens in Dubai, sorted by service. Four of each are here; "View all" opens the whole list of that service.'],
  abudhabi: ['Tours in Abu Dhabi', 'Only Abu Dhabi: the city tours of the capital, the tickets of its parks and sights, and its desert safari.'],
};
/* 23 Dec 2026 (client): each list holds one place or one service only, in sections (the engine's groupsOf). The Private City Tour and
   the Airport Transfer are pages of their own: the old "private" list leads to the first, and both stand as links beside the chips. */
/* 24 Dec 2026 (client): (1) the top links of a place page are the place, the Private City Tour and the Airport Transfer only: the
   services stand in the sections below and are not repeated above them. (2) A place page shows four of each service, then
   "View all", which opens the page of that service in that place (category.html?c=tickets&p=dubai): the same design, every product,
   no other place mixed in. (3) Every section heading is a box with an icon and one line that says what the section holds
   (SECT: the client sends his own lines; in WordPress one field per category). (4) Yachts are a list of their own (?c=yacht). */
const Q = new URLSearchParams(location.search), ask = Q.get('c'); if (ask === 'privatecar') { location.replace(A.pageOf(A.PCT)); return; }
const KEY = KINDS[ask] ? ask : 'all';
const PLACES = { dubai: 'Dubai', abudhabi: 'Abu Dhabi' }, SVC = { private: 'city', tickets: 'tickets', safari: 'safari', cruise: 'cruise', yacht: 'yacht' }, CATOF = { city: 'private', tickets: 'tickets', safari: 'safari', cruise: 'cruise', yacht: 'yacht' };
const SECT = {   // icon, the line under the heading (drafts: the client sends his own), the word for "View all 27 ..."
  city: ['building-2', 'Guided tours of the landmarks, with pickup and a guide.', 'city tours'],
  tickets: ['ticket', 'Entry tickets for attractions, theme parks and water parks.', 'tickets'],
  safari: ['sun', 'Dune drives, camp evenings and rides in the desert.', 'desert safaris'],
  cruise: ['sailboat', 'Dhow dinner cruises and boat tours on the water.', 'cruises'],
  yacht: ['ship', 'Private yachts by the hour, for your group only.', 'yachts'] };
const ISPLACE = !!PLACES[KEY], inPlace = (p, k) => ((A.groupsOf(p).find((g) => g.id === SVC[k]) || {}).list || []);
const PL = SVC[KEY] && PLACES[Q.get('p')] && inPlace(Q.get('p'), KEY).length ? Q.get('p') : null;   // a service inside one place
const K = PL ? [KINDS[KEY][0].replace(/ and parks$/, '') + ' in ' + PLACES[PL], SECT[SVC[KEY]][1] + ' Every one of them is in ' + PLACES[PL] + '.'] : KINDS[KEY];
const GROUPS = PL ? [{ id: 'all', title: '', list: inPlace(PL, KEY) }] : A.groupsOf(KEY), LIST = PL ? GROUPS[0].list : A.listOf(KEY), MANY = GROUPS.length > 1;
const HERE = ISPLACE ? KEY : PL, LOC = HERE === 'abudhabi' ? '&loc=abudhabi' : '';   // the Private City Tour opens on the location of the page
const OWN = [[A.PCT, 'Private City Tour'], ['airport-transfer', 'Airport Transfer']].filter((p) => A.hasPage(p[0]));
document.title = K[0] + ' · Al Emirates Tours · category page concept';
$('#catName').textContent = K[0]; $('#catLede').textContent = K[1];
$('#crumbName').textContent = K[0]; if (KEY === 'all') { $('#crumbName').hidden = true; $('#crumbSep').style.display = 'none'; $('#crumbAll').outerHTML = '<b>Tours</b>'; }
if (PL) $('#crumbName').outerHTML = '<a href="' + A.catPage(PL) + '">' + PLACES[PL] + '</a>' + ICO('chevron-right') + '<b id="crumbName">' + esc(KINDS[KEY][0].replace(/ and parks$/, '')) + '</b>';
const ownChips = OWN.map(([s, l]) => '<a class="chip chip--page" href="' + A.pageOf(s) + (s === A.PCT ? LOC : '') + '" data-own="' + s + '">' + l + ICO('arrow-right') + '</a>').join('');
$('#catChips').innerHTML = (HERE
  ? '<a class="chip' + (ISPLACE ? ' is-on' : ' chip--back') + '" href="' + A.catPage(HERE) + '"' + (ISPLACE ? ' aria-current="page"' : '') + '>' + (ISPLACE ? '' : ICO('arrow-left')) + PLACES[HERE] + '</a>'
  : A.FILTERS.map(([k, l]) => '<a class="chip' + (k === KEY ? ' is-on' : '') + '" href="' + A.catPage(k) + '"' + (k === KEY ? ' aria-current="page"' : '') + '>' + l + '</a>').join('')) + ownChips;
$('#catChips').setAttribute('aria-label', HERE ? PLACES[HERE] + ' and its two pages' : 'Kinds of tours');
(function () { const box = $('#catChips'), on = $('.chip.is-on', box); if (on && box.scrollWidth > box.clientWidth) box.scrollLeft = Math.max(0, on.offsetLeft - 20); })();
$('#catWa').href = waLink('Hi, I am looking at ' + K[0] + ' and need help choosing');

/* ---------- the cards: 12 at first, sorted as asked ---------- */
const PER = KEY === 'all' ? 12 : 999, LIMIT = ISPLACE ? 4 : 0; let shown = PER, sort = 'top';
const cards = $('#catCards'), more = $('#catMore'), groups = $('#catGroups');
const sorted = (x) => { const l = x.slice(); if (sort === 'low') l.sort((a, b) => a.price - b.price); else if (sort === 'high') l.sort((a, b) => b.price - a.price); return l; };
const lowOfList = (l) => (l.length ? Math.min.apply(null, l.map((t) => t.price)) : 0), nTours = (n) => n + (n === 1 ? ' tour' : ' tours');
// the heading of a section: on a place page a service (its icon and its line), on a service page a place
const headOf = (g) => (ISPLACE ? { ic: SECT[g.id][0], text: SECT[g.id][1], all: 'category.html?c=' + CATOF[g.id] + '&p=' + KEY, word: SECT[g.id][2] }
  : { ic: 'map-pin', text: '', title: KINDS[KEY][0].replace(/ and parks$/, '') + ' in ' + g.title });
function draw() { const l = sorted(LIST);
  $('#catCount').innerHTML = '<b>' + nTours(l.length) + '</b>' + (l.length ? ' · ' + money(lowOfList(l), 'from ') : '');
  if (MANY) {   // sections: a row of links to them, then each section with its boxed heading and its cards
    groups.hidden = false; cards.hidden = true; more.parentNode.hidden = true;
    groups.innerHTML = '<nav class="cjump" aria-label="On this page">' + GROUPS.map((g) => '<a href="#g-' + g.id + '">' + esc(g.title) + '<b>' + g.list.length + '</b></a>').join('') + '</nav>'
      + GROUPS.map((g) => { const gl = sorted(g.list), h = headOf(g), n = LIMIT ? Math.min(LIMIT, gl.length) : gl.length, rest = n < gl.length;
        return '<section class="cgrp" id="g-' + g.id + '" aria-labelledby="gh-' + g.id + '"><header class="cgrp__head"><span class="cgrp__ic">' + ICO(h.ic) + '</span>'
          + '<div class="cgrp__t"><h2 class="cgrp__h" id="gh-' + g.id + '">' + esc(h.title || g.title) + '</h2>' + (h.text ? '<p class="cgrp__d">' + esc(h.text) + '</p>' : '') + '</div>'
          + '<div class="cgrp__m"><p class="cgrp__n"><b>' + nTours(gl.length) + '</b> · ' + money(lowOfList(gl), 'from ') + '</p>' + (rest ? '<a class="cgrp__all" href="' + h.all + '" data-viewall="' + g.id + '">View all' + ICO('arrow-right') + '</a>' : '') + '</div></header>'
          + '<div class="cards catcards">' + gl.slice(0, n).map((t, i) => A.cardHTML(t, i)).join('') + '</div>'
          + (rest ? '<p class="cards__more catmore"><a class="btn btn--ghost" href="' + h.all + '" data-viewall="' + g.id + '">View all ' + gl.length + ' ' + h.word + ICO('arrow-right') + '</a></p>' : '') + '</section>'; }).join('');
    return; }
  const n = Math.min(shown, l.length); cards.innerHTML = l.slice(0, n).map((t, i) => A.cardHTML(t, i)).join('');
  more.hidden = n >= l.length; more.parentNode.hidden = n >= l.length; $('#catShown').textContent = n < l.length ? 'Showing ' + n + ' of ' + l.length : ''; }
more.addEventListener('click', () => { shown += PER; draw(); });
$('#catSort').addEventListener('change', (e) => { sort = e.target.value; shown = PER; draw(); });
draw();

/* ---------- footer, and the links that belong to the home page ---------- */
A.mountFoot($('#foot'));
(function () { const groups = $$('.fgrp'), wide = matchMedia('(min-width:901px)'); const sync = () => groups.forEach((g) => { g.open = wide.matches; }); wide.addEventListener('change', sync); sync();
  groups.forEach((g) => g.addEventListener('toggle', () => { if (g.open && !wide.matches) groups.forEach((o) => { if (o !== g) o.open = false; }); })); })();
$$('a[href^="#"]', $('#foot')).forEach((a) => { const h = a.getAttribute('href'); if (h === '#' || document.getElementById(h.slice(1))) return; const f = a.dataset.filter; a.setAttribute('href', HOME + (f ? '?f=' + f : '') + h); a.removeAttribute('data-filter'); });

/* ---------- side menu, with quick booking (as on the home page) ---------- */
const drawer = $('#drawer'), dScrim = $('#dScrim'), menuBtn = $('#menuBtn'); let dLast = null;
const lowOf = (k) => Math.min.apply(null, A.listOf(k).map((t) => t.price));
const DCARDS = [['safari', 'Desert Safari', 'img/aet-o-desert-safari.jpg'], ['cruise', 'Dhow Cruises', 'img/aet-o-dhow-cruise.jpg'], ['private', 'City Tours', 'img/aet-o-dubai-city-tour.jpg'], ['abudhabi', 'Abu Dhabi', 'img/aet-o-abu-dhabi-city-tour.jpg']];
$('#dGrid').innerHTML = DCARDS.map(([k, l, img]) => '<a class="dcard" href="' + A.catPage(k) + '"><img src="' + P(img) + '" alt="" loading="lazy"><b>' + l + '</b><small>' + money(lowOf(k), 'from ') + '</small></a>').join('');
$('#dSocial').innerHTML = A.socialHTML();
function openDrawer() { dLast = document.activeElement; drawer.hidden = false; dScrim.hidden = false; requestAnimationFrame(() => { drawer.classList.add('is-on'); dScrim.classList.add('is-on'); document.body.classList.add('menu-open'); menuBtn.setAttribute('aria-expanded', 'true'); }); $('#dClose').focus(); }
function closeDrawer() { if (drawer.hidden) return; drawer.classList.remove('is-on'); if (sheet.hidden) dScrim.classList.remove('is-on'); document.body.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); setTimeout(() => { drawer.hidden = true; if (sheet.hidden) dScrim.hidden = true; }, 450); if (dLast && dLast.focus) dLast.focus(); }
menuBtn.addEventListener('click', openDrawer); $('#dClose').addEventListener('click', closeDrawer);
drawer.addEventListener('click', (e) => { if (e.target.closest('a[href]')) closeDrawer(); });
const qbTour = $('#qbTour'), qbDate = $('#qbDate'), qbGuests = $('#qbGuests');
function fillQb() { const cur = qbTour.value || (LIST[0] || {}).slug || A.S.slug; qbTour.innerHTML = A.CATS.map(([k, l]) => '<optgroup label="' + l + '">' + TOURS.filter((t) => t.cat === k).map((t) => '<option value="' + t.slug + '">' + esc(A.nameOf(t)) + ' · ' + AED(t.price) + '</option>').join('') + '</optgroup>').join(''); qbTour.value = cur; }
fillQb(); qbDate.min = A.iso(A.addDays(0)); qbDate.value = A.iso(A.S.date);
qbGuests.innerHTML = Array.from({ length: 12 }, (_, i) => '<option value="' + (i + 1) + '"' + (i === 1 ? ' selected' : '') + '>' + (i + 1) + (i ? ' guests' : ' guest') + '</option>').join('');
$('#qbGo').addEventListener('click', () => { const t = bySlug(qbTour.value); if (!t) return; const p = (qbDate.value || A.iso(A.addDays(0))).split('-').map(Number); const d = new Date(p[0], p[1] - 1, p[2]);
  A.set({ slug: t.slug, tab: t.cat, date: d >= A.addDays(0) ? d : A.addDays(0), adults: +qbGuests.value, children: 0 }); closeDrawer(); setTimeout(() => A.openPanel(), 80); });

/* ---------- language and currency (as on the home page) ---------- */
const sheet = $('#sheet'); let sLast = null;
const LANGS = [['EN', 'English', 'English'], ['AR', 'العربية', 'Arabic'], ['RU', 'Русский', 'Russian'], ['DE', 'Deutsch', 'German'], ['FR', 'Français', 'French'], ['ZH', '中文', 'Chinese']];
$('#langGrid').innerHTML = LANGS.map(([c, n, e], i) => '<button type="button" class="lopt' + (i === 0 ? ' is-on' : '') + '" data-lang="' + c + '"' + (c === 'AR' ? ' dir="ltr"' : '') + '><i>' + c + '</i><span><b>' + n + '</b><small>' + e + '</small></span></button>').join('');
function fillCur() { $('#curGrid').innerHTML = Object.keys(A.CURS).map((c) => '<button type="button" class="lopt' + (c === A.cur ? ' is-on' : '') + '" data-cur="' + c + '"><i>' + (c === 'AED' ? 'AED' : A.CURS[c].sign) + '</i><span><b>' + c + '</b><small>' + A.CURS[c].name + '</small></span></button>').join('');
  $('#curCode').textContent = A.cur; $('#dCur').textContent = A.cur; $('#dCurName').textContent = A.CURS[A.cur].name; }
fillCur();
function openSheet() { sLast = document.activeElement; sheet.hidden = false; dScrim.hidden = false; requestAnimationFrame(() => { sheet.classList.add('is-on'); dScrim.classList.add('is-on', 'is-top'); }); $('#sClose').focus(); }
function closeSheet() { if (sheet.hidden) return; sheet.classList.remove('is-on'); dScrim.classList.remove('is-top'); if (drawer.hidden) dScrim.classList.remove('is-on'); setTimeout(() => { sheet.hidden = true; if (drawer.hidden) dScrim.hidden = true; }, 380); if (sLast && sLast.focus) sLast.focus(); }
$('#curBtn').addEventListener('click', openSheet); $('#sClose').addEventListener('click', closeSheet);
document.addEventListener('click', (e) => { if (e.target.closest('[data-sheet]')) openSheet(); });
dScrim.addEventListener('click', () => { if (!sheet.hidden) closeSheet(); else closeDrawer(); });
$('#curGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-cur]'); if (b) A.setCurrency(b.dataset.cur); });
$('#langGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (!b) return; const note = $('#langNote'); if (b.dataset.lang === 'EN') { note.hidden = true; return; } note.hidden = false; note.textContent = 'This preview is in English only. ' + $('small', b).textContent + ' and the other languages are switched on in the full website.'; });
A.onCurrency(() => { fillCur(); fillQb(); draw(); });
document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!sheet.hidden) closeSheet(); else if (!drawer.hidden) closeDrawer(); });

/* ---------- the rest ---------- */
A.fill(); A.reveal(); A.paint();
})();
