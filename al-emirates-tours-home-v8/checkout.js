/* Al Emirates Tours · checkout page (20 Dec 2026, client) · page script. The booking engine is shared/core.js (window.AET).
   "Book now" on a booking card stores the booking in the session storage of the browser (core.js, book(), key AET.BKEY) and opens
   this page. Here: the summary of that booking, the customer's details (the fields of the company's Desert Safari form), the way
   to complete it, and then the Thank You page that belongs to it:
     pay online                       -> thank-you.html          (successful payment)
     send enquiry, or instant enquiry -> thank-you-enquiry.html  (enquiry)
     WhatsApp                         -> WhatsApp opens with the whole booking; this page stays (no Thank You page, 24 Dec 2026)
   The order (booking + details + reference) travels on in the session storage under ORDER. Nothing is sent, nothing is charged:
   this is the preview of the design. In WordPress the form posts to the booking plugin and "pay online" opens the payment service.
   22 Dec 2026 (client, the Airport Transfer page): a booking with "air" = { kind: 'arrival' | 'departure', port } is an airport
   transfer. The set "Your flight" then asks for what belongs to the kind: an arrival = flight number, flight arrival time, drop-off
   address; a departure = flight number, flight departure time, pickup time (and the pickup location of the set below). */
(function () {
'use strict';
const A = window.AET, { $, $$, ICO, AED, esc, RM } = A;
const ORDER = 'aet-order', KEEP = 'aet-customer';
const toastEl = $('#toast'); let toastT = 0;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 4200); }

/* ---------- the booking that was handed over ---------- */
function readBooking() { let raw = null; try { raw = sessionStorage.getItem(A.BKEY); } catch (e) { }
  if (!raw && location.hash.indexOf('#b=') === 0) { try { raw = decodeURIComponent(location.hash.slice(3)); } catch (e) { } }
  try { const b = JSON.parse(raw); return b && b.v === 1 && typeof b.name === 'string' && b.amount > 0 && /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b : null; } catch (e) { return null; } }
const B = readBooking();
if (!B) { $('#cNone').hidden = false; document.title = 'No booking yet · Al Emirates Tours'; return; }

const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = (() => { const p = B.date.split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]); return { long: WD[d.getDay()] + ', ' + d.getDate() + ' ' + MO[d.getMonth()] + ' ' + d.getFullYear(), short: WD[d.getDay()].slice(0, 3) + ', ' + d.getDate() + ' ' + MO[d.getMonth()].slice(0, 3) }; })();
// the page the booking came from: only a page of this site is taken as the way back
const backUrl = (() => { try { const u = new URL(B.back, location.href); return u.protocol === location.protocol && u.host === location.host && /\/(tour|index|category)\.html$|\/$/.test(u.pathname) ? u.href : null; } catch (e) { return null; } })();
const rows = Array.isArray(B.rows) ? B.rows.filter((r) => Array.isArray(r) && r[0] && r[1]) : [];
const sum = Array.isArray(B.sum) ? B.sum.filter((r) => Array.isArray(r) && r[0] && r[1] > 0) : [];

/* ---------- the summary ---------- */
$('#cHas').hidden = false; $('#cBar').hidden = false;
$('#cImg').outerHTML = B.img ? '<img src="' + esc(B.img) + '" alt="" width="68" height="68">' : '<span class="csum__ph">' + ICO('ticket') + '</span>';
$('#cName').textContent = B.name;
$('#cWhen').innerHTML = '<span>' + ICO('calendar-days') + esc(day.long) + '</span>' + (B.time ? '<span>' + ICO('clock') + esc(B.time) + '</span>' : '');
$('#cRows').innerHTML = rows.map((r) => '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('');
if (backUrl) { $('#cEdit').href = backUrl; $('#cBack').href = backUrl; $('#cBackT').textContent = 'Back to ' + B.name; }
// "Change this booking" and "Back": back to the page as the customer left it (the browser keeps it), not to a fresh copy
const cameFrom = backUrl && document.referrer && document.referrer.split('#')[0] === backUrl.split('#')[0] && history.length > 1;
[$('#cEdit'), $('#cBack')].forEach((a) => a.addEventListener('click', (e) => { if (cameFrom) { e.preventDefault(); history.back(); } }));
$('#cBarName').textContent = B.name; $('#cBarSub').textContent = day.short + (B.time ? ' · ' + B.time : '') + ' · ' + B.text;
if (B.img) $('#cBarImg').src = B.img; else $('#cBarImg').remove();
$('#cBarInfo').addEventListener('click', (e) => { e.preventDefault(); $('#cSum').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); });

/* ---------- the way to complete it ---------- */
// 22 Dec 2026 (client, final changes): the ways belong to the product (booking.ways, shared/core.js). Safaris, city tours, cruises
// and tickets are enquiries: Send Enquiry (to the company's e-mail) and WhatsApp (the whole booking as one message). A yacht, a
// ride and the airport transfer keep pay on arrival and pay online, with WhatsApp as the third. Each way has its Thank You page.
const OPTS = { enquiry: ['mail', 'Send Enquiry', 'No payment. Your enquiry reaches our team by e-mail and we confirm it with you.', 'Send enquiry'],
  wa: ['whatsapp', 'WhatsApp', 'Send the complete booking to us on WhatsApp. A person answers you in the chat.', 'Send on WhatsApp'],
  arrival: ['hand-coins', 'Instant enquiry · pay on arrival', 'No payment now. We confirm on WhatsApp and you pay on the day.', 'Send my booking'],
  online: ['credit-card', 'Pay online', 'Pay securely now by card. Your voucher comes on WhatsApp.', 'Continue to payment'] };
const WAYS = (Array.isArray(B.ways) ? B.ways : []).filter((k, i, a) => OPTS[k] && a.indexOf(k) === i); if (!WAYS.length) WAYS.push('enquiry', 'wa');
$('#cPay').innerHTML = WAYS.map((k) => '<button type="button" class="popt popt--' + k + '" role="radio" data-cpay="' + k + '"><span class="popt__ic">' + ICO(OPTS[k][0]) + '</span><span class="popt__t"><b>' + OPTS[k][1] + '</b><small>' + OPTS[k][2] + '</small></span><i class="popt__k">' + ICO('check') + '</i></button>').join('');
let PAY = WAYS.indexOf(B.pay) > -1 ? B.pay : WAYS[0];
// the booking as one WhatsApp message: the product, what was chosen, the day, the guests, the price, then the customer
function waText(o) { const b = o.booking, w = o.who, rows = (Array.isArray(b.rows) ? b.rows : []).filter((r) => Array.isArray(r) && r[0] && r[1]), parts = (Array.isArray(b.sum) ? b.sum : []).filter((r) => Array.isArray(r) && r[0] && r[1] > 0);
  const fly = !AIR ? [] : [['Flight number', w.flight], [ARR ? 'Flight arrival time' : 'Flight departure time', w.flightTime]].concat(ARR ? [['Pickup', AIR.port + ', arrivals'], ['Drop-off address', w.drop]] : [['Pickup time', w.pickupTime], ['Pickup location', w.pick], ['Drop-off', AIR.port + ', departures']]).filter((r) => r[1]);
  return ['*New booking request*', 'Reference: ' + o.ref, '', '*' + b.name + '*', 'Date: ' + day.long].concat(b.time ? ['Time: ' + b.time] : [], rows.map((r) => r[0] + ': ' + r[1]), parts.map((r) => r[0] + ': ' + A.AEDS(r[1])),
    ['*' + (b.label || 'Total') + ': ' + A.AEDS(b.amount) + '*', '', '*Customer*', 'Name: ' + w.name, 'Contact number: ' + w.tel, 'WhatsApp: ' + w.wa], w.mail ? ['E-mail: ' + w.mail] : [], fly.map((r) => r[0] + ': ' + r[1]), w.pick && !AIR ? ['Pickup location: ' + w.pick] : [], w.note ? ['Special requests: ' + w.note] : []).join('\n'); }
let WAREF = '', WASENT = false;   /* one reference for the booking sent on WhatsApp, however often the button is pressed */
function drawPay() {
  $$('[data-cpay]').forEach((b) => { const on = b.dataset.cpay === PAY; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
  const on = PAY === 'online', enq = PAY === 'enquiry' || PAY === 'wa', go = OPTS[PAY][3];
  $('#cGo').textContent = go; $('#cBarGo').textContent = go;
  $('#cNoteT').innerHTML = on ? '<b>Preview of the design:</b> no payment is taken here. On the live site this button opens the secure payment page, and a paid booking ends on its own Thank You page.' : PAY === 'wa' ? (WASENT ? '<b>WhatsApp opened with your booking.</b> Press Send there and a person answers you in the chat. If WhatsApp did not open, press the button again.' : '<b>WhatsApp opens with your whole booking.</b> Press Send there and a person answers you in the chat. Nothing is charged.')
    : PAY === 'enquiry' ? '<b>Nothing is charged.</b> Your enquiry reaches our team at once and we confirm your booking with you on WhatsApp.'
    : '<b>Nothing is charged now.</b> Your booking reaches us at once, we confirm it on WhatsApp, and you pay on the day.';
  const label = B.label || 'Total';
  $('#cTot').innerHTML = sum.map((r) => '<div><span>' + esc(r[0]) + '</span><b>' + AED(r[1]) + '</b></div>').join('') + '<div class="ctot__t"><span>' + esc(label) + '</span><b>' + AED(B.amount) + '</b></div><p class="ctot__n">' + (on ? 'To pay online now.' : enq ? 'An enquiry. Nothing is charged now.' : 'To pay on arrival. Nothing is charged now.') + '</p>';
  $('#cBarTotal').textContent = AED(B.amount); $('#cBarTotal').dataset.label = label; pad(); }
$('#cPay').addEventListener('click', (e) => { const b = e.target.closest('[data-cpay]'); if (!b) return; PAY = b.dataset.cpay; drawPay(); });
$('#cPay').addEventListener('keydown', (e) => { if (!/^Arrow/.test(e.key)) return; e.preventDefault(); PAY = WAYS[(WAYS.indexOf(PAY) + (/Up|Left/.test(e.key) ? WAYS.length - 1 : 1)) % WAYS.length]; drawPay(); $('[data-cpay="' + PAY + '"]').focus(); });
// the bar stands over the end of the page: the page gets that room under its footer
function pad() { document.body.style.paddingBottom = $('#cBar').offsetHeight + 'px'; }
addEventListener('resize', pad); if (window.ResizeObserver) new ResizeObserver(pad).observe($('#cBar')); A.onCurrency(drawPay);

/* ---------- the details ---------- */
const F = { name: $('#fName'), tel: $('#fTel'), wa: $('#fWa'), mail: $('#fMail'), flight: $('#fFlight'), ftime: $('#fFTime'), ptime: $('#fPTime'), drop: $('#fDrop'), pick: $('#fPick'), note: $('#fNote') }, same = $('#fSame');
const ERR = { name: $('#eName'), tel: $('#eTel'), wa: $('#eWa'), mail: $('#eMail'), flight: $('#eFlight'), ftime: $('#eFTime'), ptime: $('#ePTime'), drop: $('#eDrop'), pick: $('#eDPick') };
// the airport transfer: which flight details this booking needs
const AIR = B.air && (B.air.kind === 'arrival' || B.air.kind === 'departure') ? { kind: B.air.kind, port: String(B.air.port || 'the airport') } : null, ARR = !!AIR && AIR.kind === 'arrival', DEP = !!AIR && !ARR;
const needPick = AIR ? DEP : !!B.needPickup;
if (AIR) { $('#cAirSet').hidden = false; $('#cAirH').textContent = ARR ? 'Your flight and drop-off' : 'Your flight and pickup time';
  $('#cAirLine').innerHTML = ICO(ARR ? 'plane-landing' : 'plane-takeoff') + '<span>' + (ARR ? 'Pickup: <b>' + esc(AIR.port) + '</b>, arrivals' : 'Drop-off: <b>' + esc(AIR.port) + '</b>, departures') + '</span>';
  $('#lFTime').textContent = ARR ? 'Flight arrival time' : 'Flight departure time'; $('#hFTime').textContent = ARR ? 'The landing time on your ticket.' : 'The departure time on your ticket.';
  $('#cPTimeFld').hidden = ARR; $('#cDropFld').hidden = DEP; F.flight.required = F.ftime.required = true; F.ptime.required = DEP; F.drop.required = ARR;
  $('.clead').textContent = 'One short form with your flight and your booking is with us. We confirm it on WhatsApp.';
  if (DEP) { $('#fPick').placeholder = 'Hotel name, building or area in Dubai'; } }
$('#cPickSet').hidden = !needPick; F.pick.required = needPick; if (B.pickup) F.pick.value = B.pickup;
// what was typed stays when the customer goes back to change the booking and returns
try { const k = JSON.parse(sessionStorage.getItem(KEEP) || 'null'); if (k) { ['name', 'tel', 'wa', 'mail', 'note'].concat(AIR ? ['flight', 'ftime', 'ptime', 'drop'] : []).forEach((n) => { if (k[n]) F[n].value = k[n]; }); if (k.pick && !F.pick.value) F.pick.value = k.pick; if (k.same === false) same.checked = false; } } catch (e) { }
function syncWa() { F.wa.readOnly = same.checked; if (same.checked) { F.wa.value = F.tel.value; mark('wa', ''); } }
same.addEventListener('change', () => { syncWa(); if (!same.checked) { F.wa.value = ''; F.wa.focus(); } });
F.tel.addEventListener('input', syncWa); syncWa();
const digits = (v) => v.replace(/\D/g, '');
const timeOk = (v) => { const m = /^(\d{1,2}):(\d{2})/.exec(v.trim()); return !!m && +m[1] < 24 && +m[2] < 60; };
// a time as the customer reads it: "14:30" -> "2:30 PM"
const t12 = (v) => { const m = /^(\d{1,2}):(\d{2})/.exec(String(v || '').trim()); if (!m) return ''; const h = +m[1]; return (h % 12 || 12) + ':' + m[2] + (h < 12 ? ' AM' : ' PM'); };
const telOk = (v) => /^[+\d][\d\s().-]*$/.test(v.trim()) && digits(v).length >= 7 && digits(v).length <= 15;
const CHECK = {
  name: (v) => (v.trim().length < 2 || !/\p{L}/u.test(v) ? 'Please enter your full name.' : ''),
  tel: (v) => (!v.trim() ? 'Please enter your contact number.' : !telOk(v) ? 'Please check this number. Add your country code, for example +971.' : ''),
  wa: (v) => (same.checked ? '' : !v.trim() ? 'Please enter your WhatsApp number.' : !telOk(v) ? 'Please check this number. Add your country code, for example +971.' : ''),
  mail: (v) => (v.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Please check this e-mail address, or leave it empty.' : ''),
  flight: (v) => (!AIR ? '' : !v.trim() ? 'Please enter your flight number, for example EK 501.' : !/^[A-Za-z0-9]{2,3}[\s-]?\d{1,4}[A-Za-z]?$/.test(v.trim()) ? 'Please check the flight number: the airline code and the number, for example EK 501.' : ''),
  ftime: (v) => (AIR && !timeOk(v) ? (ARR ? 'Please enter the arrival time of your flight.' : 'Please enter the departure time of your flight.') : ''),
  ptime: (v) => (DEP && !timeOk(v) ? 'Please enter the time we should pick you up.' : ''),
  drop: (v) => (ARR && v.trim().length < 3 ? 'Please tell us where we drop you off: your hotel, building or area.' : ''),
  pick: (v) => (needPick && v.trim().length < 3 ? 'Please tell us where we pick you up: your hotel, building or area.' : '') };
function mark(n, msg) { const box = F[n].closest('.fld'), e = ERR[n]; box.classList.toggle('is-bad', !!msg); F[n].setAttribute('aria-invalid', String(!!msg)); e.hidden = !msg; e.innerHTML = msg ? ICO('info') + '<span>' + esc(msg) + '</span>' : ''; }
Object.keys(CHECK).forEach((n) => { F[n].addEventListener('blur', () => { if (F[n].value.trim() || F[n].closest('.fld').classList.contains('is-bad')) mark(n, CHECK[n](F[n].value)); });
  F[n].addEventListener('input', () => { if (F[n].closest('.fld').classList.contains('is-bad')) mark(n, CHECK[n](F[n].value)); keep(); }); });
F.note.addEventListener('input', keep); same.addEventListener('change', keep);
function details() { const d = { name: F.name.value.trim().replace(/\s+/g, ' '), tel: F.tel.value.trim(), wa: F.wa.value.trim(), mail: F.mail.value.trim(), pick: needPick ? F.pick.value.trim() : '', note: F.note.value.trim(), same: same.checked };
  // the airport transfer: the flight as typed (ftime and ptime keep the 24 hour value for the form) and as read (flightTime, pickupTime)
  if (AIR) Object.assign(d, { flight: F.flight.value.trim().toUpperCase().replace(/[\s-]+/g, ' '), ftime: F.ftime.value.trim(), flightTime: t12(F.ftime.value), ptime: DEP ? F.ptime.value.trim() : '', pickupTime: DEP ? t12(F.ptime.value) : '', drop: ARR ? F.drop.value.trim() : '' });
  return d; }
function keep() { try { sessionStorage.setItem(KEEP, JSON.stringify(details())); } catch (e) { } }

/* ---------- send: check, then the Thank You page of the way that was chosen ---------- */
const ref = () => { const d = new Date(), p = (n) => String(n).padStart(2, '0'); return 'AET-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + String(Math.floor(1000 + Math.random() * 9000)); };
$('#cForm').addEventListener('submit', (e) => { e.preventDefault(); syncWa();
  const bad = Object.keys(CHECK).filter((n) => { const m = CHECK[n](F[n].value); mark(n, m); return !!m; });
  if (bad.length) { const f = F[bad[0]]; f.closest('.fld').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); f.focus({ preventScroll: true });
    toast(bad.length === 1 ? 'One field still needs you.' : bad.length + ' fields still need you.'); return; }
  const order = { v: 1, ref: PAY === 'wa' ? (WAREF = WAREF || ref()) : ref(), pay: PAY, booking: B, who: details(), at: Date.now() };
  /* 24 Dec 2026 (client: "I don't think we need a separate WhatsApp Thank You page"): WhatsApp opens with the whole booking and
     this page stays as it is, with one line that says what to do there. No Thank You page for this way. */
  if (PAY === 'wa') { window.open(A.waLink(waText(order)), '_blank', 'noopener'); keep(); WASENT = true; drawPay();
    $('#cNote').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); toast('WhatsApp opened with your booking. Press Send there.'); return; }
  const data = JSON.stringify(order), page = PAY === 'online' ? 'thank-you.html' : 'thank-you-enquiry.html';
  let kept = true; try { sessionStorage.setItem(ORDER, data); sessionStorage.removeItem(A.BKEY); sessionStorage.removeItem(KEEP); } catch (er) { kept = false; }
  location.href = page + (kept ? '' : '#o=' + encodeURIComponent(data)); });

drawPay(); A.paint();
})();
