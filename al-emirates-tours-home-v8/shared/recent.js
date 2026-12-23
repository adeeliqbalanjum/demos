/* Al Emirates Tours · the recent booking notice (24 Dec 2026, client: "a small booking notification pop-up, similar to the ones
   used on travel websites ... manageable so I can update the names and messages later").
   A small card in the bottom corner: who booked what, and how long ago. It comes in, stays a few seconds, goes, and comes back
   later with another line. One file: the settings and the lines (AET_RECENT), the styles and the script.

   WHERE THE LINES COME FROM. In this preview the lines are SAMPLES and the card says so ("Sample"): there are no bookings in
   a preview. On the live site the lines are meant to come from the bookings the site really takes (the product, the time of the
   booking, and the first name or "Someone"), read from the booking system by the WordPress build; the wording (text), the
   timings and the switch are settings. Invented names and bookings shown as real ones are not built here.

   Settings: on (the switch) · first (seconds before the first card) · show (seconds a card stays) · gapMin / gapMax (seconds
   between two cards, picked at random) · max (cards per page view) · text (the wording; {name} and {product} are filled in).
   The visitor closes it with the X: it then stays away for the rest of the visit.
   The check scripts run in a headless browser, where the notice stays off unless the address carries ?recent=1 (or ?recent=fast
   for short timings), so the older checks measure the pages without a card coming in at a random moment. */
window.AET_RECENT = {
  on: true, sample: true, first: 7, show: 6, gapMin: 18, gapMax: 32, max: 6,
  text: '{name} booked {product}',
  names: ['Someone', 'Victoria', 'Someone', 'A family of four', 'Someone', 'A couple'],
  products: ['desert-safari-dubai-in-99-aed', 'premium-desert-safari', 'global-village-tickets', 'burj-khalifa-at-the-top-tickets', 'dhow-cruise-marina', 'dubai-city-tour', '36-ft-yacht', 'desert-safari-with-quad-bike'],
};
(function () {
'use strict';
const A = window.AET, C = window.AET_RECENT; if (!A || !C || !C.on) return;
const ask = new URLSearchParams(location.search).get('recent'), FAST = ask === 'fast';
if (ask === '0' || (/HeadlessChrome/.test(navigator.userAgent) && !ask)) return;
let off = false; try { off = sessionStorage.getItem('aet-recent-off') === '1'; } catch (e) { }
if (off) return;
const list = C.products.map(A.bySlug).filter(Boolean); if (!list.length) return;
const T = FAST ? { first: 0.5, show: 1.6, gapMin: 0.7, gapMax: 0.9 } : C, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

const css = '.rcn{position:fixed;left:16px;bottom:16px;z-index:59;display:grid;grid-template-columns:52px minmax(0,1fr) 30px;align-items:center;gap:12px;width:min(340px,calc(100% - 32px));padding:10px 8px 10px 10px;border-radius:18px;background:#fff;border:1px solid #ECE6DC;box-shadow:0 18px 40px -18px rgba(5,7,60,.45);font-family:Inter,system-ui,sans-serif;color:#05073C;opacity:0;transform:translateY(18px);pointer-events:none;transition:opacity .35s ease,transform .45s cubic-bezier(.2,.8,.2,1)}'
  + '.rcn.is-on{opacity:1;transform:none;pointer-events:auto}'
  + '.rcn__pic{width:52px;height:52px;border-radius:13px;object-fit:cover;background:#05073C}'
  + '.rcn__ph{display:grid;place-items:center;width:52px;height:52px;border-radius:13px;background:#FFF1E8;color:#FF5A00}.rcn__ph .i{width:22px;height:22px}'
  + '.rcn__t{min-width:0;color:inherit;text-decoration:none}'
  + '.rcn__t p{margin:0;font-size:13.5px;line-height:1.35;color:#3A3C55}.rcn__t p b{font-weight:700;color:#05073C}'
  + '.rcn__t small{display:flex;align-items:center;gap:6px;margin-top:4px;font-size:11.5px;color:#6B6B72}'
  + '.rcn__ok{display:inline-grid;place-items:center;width:16px;height:16px;border-radius:50%;background:#25D366;color:#fff}.rcn__ok .i{width:10px;height:10px;stroke-width:3.2}'
  + '.rcn__s{padding:1px 7px;border-radius:999px;background:#FFF1E8;color:#A83A00;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}'
  + '.rcn__x{display:grid;place-items:center;width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:#6B6B72;cursor:pointer}.rcn__x:hover,.rcn__x:focus-visible{background:#F4EFE7;color:#05073C}.rcn__x .i{width:15px;height:15px}'
  + '@media (prefers-reduced-motion:reduce){.rcn{transform:none;transition:opacity .2s}}'
  + '@media print{.rcn{display:none}}';
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
const el = document.createElement('aside'); el.className = 'rcn'; el.id = 'recent'; el.setAttribute('aria-label', 'A recent booking'); el.hidden = true; document.body.appendChild(el);

const pick = (a) => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.random() * (b - a);
let n = 0, last = null, timer = 0, ago = 1 + Math.floor(Math.random() * 3);
// the card stands above whatever is fixed at the bottom of this page (the booking bar of a tour page, the bar of the home page)
function lift() { let top = innerHeight; for (const x of [40, 180]) { for (let e = document.elementFromPoint(Math.min(x, innerWidth - 4), innerHeight - 26); e && e !== document.body; e = e.parentElement) {
    if (e === el) break; const cs = getComputedStyle(e); if (cs.position === 'fixed' && +cs.opacity > 0.1) { const r = e.getBoundingClientRect(); if (r.height < innerHeight * 0.5 && r.top > innerHeight * 0.4) top = Math.min(top, r.top); break; } } }
  el.style.bottom = (innerHeight - top + (top < innerHeight ? 10 : 16)) + 'px'; }
const busy = () => document.hidden || /menu-open|panel-open|is-loading/.test(document.body.className) || !!document.querySelector('.loader:not([hidden]):not(.is-done), .tlb.is-on, .sheet.is-on');
function show() { if (n >= C.max) return; if (busy()) { timer = setTimeout(show, 2500); return; }
  let t = pick(list); if (list.length > 1) while (t === last) t = pick(list); last = t; n++; ago += 1 + Math.floor(Math.random() * 6);
  const name = A.nameOf(t).replace(/ in 99 AED$/i, ''), who = pick(C.names), has = A.hasPage(t), tag = has ? 'a' : 'div';
  const text = A.esc(C.text).replace('{name}', '<b>' + A.esc(who) + '</b>').replace('{product}', '<b>' + A.esc(name) + '</b>');
  el.innerHTML = (t.img ? '<img class="rcn__pic" src="' + A.esc(t.img) + '" alt="" width="52" height="52">' : '<span class="rcn__ph">' + A.ICO('ticket') + '</span>')
    + '<' + tag + ' class="rcn__t"' + (has ? ' href="' + A.pageOf(t) + '"' : '') + '><p>' + text + '</p><small><i class="rcn__ok">' + A.ICO('check') + '</i>' + ago + (ago === 1 ? ' minute ago' : ' minutes ago') + (C.sample ? '<span class="rcn__s">Sample</span>' : '') + '</small></' + tag + '>'
    + '<button class="rcn__x" type="button" aria-label="Close this notice">' + A.ICO('x') + '</button>';
  el.hidden = false; lift(); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-on')));
  timer = setTimeout(hide, T.show * 1000); }
function hide() { el.classList.remove('is-on'); timer = setTimeout(() => { el.hidden = true; if (n < C.max) timer = setTimeout(show, rnd(T.gapMin, T.gapMax) * 1000); }, RM ? 220 : 480); }
el.addEventListener('click', (e) => { if (!e.target.closest('.rcn__x')) return; clearTimeout(timer); n = C.max; el.classList.remove('is-on'); setTimeout(() => { el.hidden = true; }, 480); try { sessionStorage.setItem('aet-recent-off', '1'); } catch (er) { } });
el.addEventListener('mouseenter', () => clearTimeout(timer)); el.addEventListener('mouseleave', () => { if (el.classList.contains('is-on')) timer = setTimeout(hide, 1800); });
addEventListener('resize', () => { if (!el.hidden) lift(); });
timer = setTimeout(show, T.first * 1000);
})();
