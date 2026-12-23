/* Al Emirates Tours · the two Thank You pages (20 Dec 2026, client) · page script. The booking engine is shared/core.js (window.AET).
   thank-you.html (body data-thanks="paid") = after a successful online payment; thank-you-enquiry.html (data-thanks="enquiry") =
   after an enquiry (Send Enquiry, or Instant enquiry · pay on arrival). The checkout page hands the order over in the session
   storage (key ORDER): the booking, the customer's details, the way that was chosen and a reference. With an order the page greets
   the customer by name and shows the VOUCHER; opened by itself it shows its words alone.
   Nothing is sent and nothing is charged in this preview; the reference is made in the browser.
   24 Dec 2026 (client): (1) no Thank You page for WhatsApp any more (the checkout opens WhatsApp and stays). (2) A picture of the
   booked tour behind the words, and the booking as a voucher in the shape of a travel ticket: the tour, the day, what was booked,
   the guest, the price lines, the total, the payment status, and a tear-off part with the reference as a barcode (Code 39, the
   reference itself, so the company can scan or read it). (3) One event per page in the dataLayer for Google Tag Manager:
   "aet_payment_complete" on the payment page, "aet_enquiry_submitted" on the enquiry page, with the reference and the amount. */
(function () {
'use strict';
const A = window.AET, { $, ICO, AED, esc, waLink } = A;
const KIND = document.body.dataset.thanks, PAID = KIND === 'paid', ORDER = 'aet-order';
function readOrder() { let raw = null; try { raw = sessionStorage.getItem(ORDER); } catch (e) { }
  if (!raw && location.hash.indexOf('#o=') === 0) { try { raw = decodeURIComponent(location.hash.slice(3)); } catch (e) { } }
  try { const o = JSON.parse(raw); return o && o.v === 1 && o.booking && o.who && typeof o.who.name === 'string' && o.booking.amount > 0 ? o : null; } catch (e) { return null; } }
const O = readOrder(), B = O && O.booking, W = O && O.who;
const step = (h, t) => '<li><div><b>' + esc(h) + '</b><span>' + esc(t) + '</span></div></li>';

if (!O) {   // the page by itself: its words, without a booking
  $('#tNext').innerHTML = PAID
    ? step('Your voucher comes on WhatsApp', 'We send it to the WhatsApp number you gave us.') + step('We confirm the details', 'Our team sends you the time and the place for your day.') + step('Enjoy your day', 'Show your voucher on your phone. That is all you need.')
    : step('We check your date', 'Our team looks at the day you chose.') + step('You get your confirmation on WhatsApp', 'With the time and the place for your day.') + step('Nothing is charged now', 'Ask us anything on WhatsApp.');
  return; }

const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const p = String(B.date).split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]), dayLong = WD[d.getDay()] + ', ' + d.getDate() + ' ' + MO[d.getMonth()] + ' ' + d.getFullYear(), dayShort = d.getDate() + ' ' + MO[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear();
const first = W.name.split(' ')[0], total = AED(B.amount), ENQ = !PAID && O.pay !== 'arrival';
// 22 Dec 2026: an airport transfer carries its flight: the lines of an arrival, or of a ride to the airport
const AIR = B.air && W.flight ? B.air : null, ARR = !!AIR && AIR.kind === 'arrival';
const fly = !AIR ? [] : [['Flight number', W.flight], [ARR ? 'Flight arrival time' : 'Flight departure time', W.flightTime]]
  .concat(ARR ? [['Pickup', String(AIR.port) + ', arrivals'], ['Drop-off address', W.drop]] : [['Pickup time', W.pickupTime], ['Pickup location', W.pick], ['Drop-off', String(AIR.port) + ', departures']]).filter((r) => r[1]);
const booked = Array.isArray(B.rows) ? B.rows.filter((r) => Array.isArray(r) && r[0] && r[1]) : [];
const guest = [['Name', W.name], ['Contact number', W.tel], ['WhatsApp', W.wa]].concat(W.mail ? [['E-mail', W.mail]] : [], fly, W.pick && !AIR ? [['Pickup location', W.pick]] : [], W.note ? [['Special requests', W.note]] : []);
const sum = Array.isArray(B.sum) ? B.sum.filter((r) => Array.isArray(r) && r[0] && r[1] > 0) : [];

$('#tH1').textContent = PAID ? 'Thank you, ' + first + '. Your booking is confirmed.' : ENQ ? 'Thank you, ' + first + '. We have your enquiry.' : 'Thank you, ' + first + '. We have your booking request.';
$('#tP').innerHTML = PAID
  ? 'Your payment of <b>' + total + '</b> went through and your place is booked. Your voucher comes to you on WhatsApp, at <b>' + esc(W.wa) + '</b>.'
  : ENQ ? 'Nothing is charged. Our team checks <b>' + esc(dayLong) + '</b> and confirms your booking with you on WhatsApp, at <b>' + esc(W.wa) + '</b>.' + (W.mail ? ' A copy of your enquiry goes to <b>' + esc(W.mail) + '</b>.' : '')
  : 'Nothing is charged now. Our team checks <b>' + esc(dayLong) + '</b> and confirms your booking on WhatsApp, at <b>' + esc(W.wa) + '</b>. You pay on the day.';
if (B.img) $('#tPic').src = B.img;   // the picture of the booked tour stands behind the words

/* ---------- the voucher ---------- */
const STATUS = PAID ? 'Paid' : 'Awaiting confirmation', PAYS = PAID ? 'Paid in full · online' : ENQ ? 'Nothing charged · awaiting confirmation' : 'Pay on arrival · awaiting confirmation';
const dl = (rows) => '<dl class="crows">' + rows.map((r) => '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('') + '</dl>';
$('#tSum').hidden = false; $('#tPrint').hidden = false;
$('#tRefN').textContent = O.ref; $('#tStatusT').textContent = STATUS; $('#tPay').textContent = PAYS;
$('#tImg').outerHTML = B.img ? '<img src="' + esc(B.img) + '" alt="" width="76" height="76">' : '<span class="csum__ph">' + ICO('ticket') + '</span>';
$('#tName').textContent = B.name;
$('#tWhen').innerHTML = '<span>' + ICO('calendar-days') + esc(dayLong) + '</span>' + (B.time ? '<span>' + ICO('clock') + esc(B.time) + '</span>' : '');
$('#tRows').innerHTML = (booked.length ? '<section><h3 class="vch__sub">Booking details</h3>' + dl(booked) + '</section>' : '') + '<section><h3 class="vch__sub">Lead guest</h3>' + dl(guest) + '</section>';
function drawTot() { $('#tTot').innerHTML = sum.map((r) => '<div><span>' + esc(r[0]) + '</span><b>' + AED(r[1]) + '</b></div>').join('') + '<div class="ctot__t"><span>' + (PAID ? 'Total paid' : ENQ ? esc(B.label || 'Total') : 'To pay on arrival') + '</span><b>' + AED(B.amount) + '</b></div>';
  $('#tMini').innerHTML = [['Date', dayShort]].concat(B.time ? [['Time', B.time]] : [], [[PAID ? 'Total paid' : 'Total', AED(B.amount)], ['Status', STATUS]]).map((r) => '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>').join(''); }
drawTot(); A.onCurrency(drawTot);
// the reference as a Code 39 barcode (bars and spaces, narrow 1 and wide 3, a star at each end): the reference itself, nothing else
const C39 = { 0: 'nnnwwnwnn', 1: 'wnnwnnnnw', 2: 'nnwwnnnnw', 3: 'wnwwnnnnn', 4: 'nnnwwnnnw', 5: 'wnnwwnnnn', 6: 'nnwwwnnnn', 7: 'nnnwnnwnw', 8: 'wnnwnnwnn', 9: 'nnwwnnwnn',
  A: 'wnnnnwnnw', B: 'nnwnnwnnw', C: 'wnwnnwnnn', D: 'nnnnwwnnw', E: 'wnnnwwnnn', F: 'nnwnwwnnn', G: 'nnnnnwwnw', H: 'wnnnnwwnn', I: 'nnwnnwwnn', J: 'nnnnwwwnn', K: 'wnnnnnnww', L: 'nnwnnnnww', M: 'wnwnnnnwn',
  N: 'nnnnwnnww', O: 'wnnnwnnwn', P: 'nnwnwnnwn', Q: 'nnnnnnwww', R: 'wnnnnnwwn', S: 'nnwnnnwwn', T: 'nnnnwnwwn', U: 'wwnnnnnnw', V: 'nwwnnnnnw', W: 'wwwnnnnnn', X: 'nwnnwnnnw', Y: 'wwnnwnnnn', Z: 'nwwnwnnnn',
  '-': 'nwnnnnwnw', '.': 'wwnnnnwnn', ' ': 'nwwnnnwnn', '*': 'nwnnwnwnn' };
(function () { const text = '*' + String(O.ref).toUpperCase().replace(/[^0-9A-Z. -]/g, '-') + '*'; let x = 0, bars = '';
  for (const ch of text) { const pat = C39[ch]; for (let i = 0; i < 9; i++) { const w = pat[i] === 'w' ? 3 : 1; if (i % 2 === 0) bars += '<rect x="' + x + '" y="0" width="' + w + '" height="40"/>'; x += w; } x += 1; }
  $('#tBar').innerHTML = '<svg viewBox="0 0 ' + (x - 1) + ' 40" preserveAspectRatio="none" fill="#05073C" aria-hidden="true">' + bars + '</svg>'; })();
$('#tPrint').addEventListener('click', () => window.print());

/* ---------- what happens next ---------- */
$('#tNext').innerHTML = PAID
  ? step('Your voucher comes on WhatsApp', 'We send it to ' + W.wa + (W.mail ? ' and to ' + W.mail : '') + '.') + (AIR ? step('We confirm your transfer', 'Our team confirms your vehicle and your driver for flight ' + W.flight + '.') : step(W.pick ? 'We confirm your pickup' : 'We confirm the details', W.pick ? 'Our team sends you the pickup time for ' + W.pick + '.' : 'Our team sends you the time and the place for your day.')) + step('Enjoy your day', 'Show your voucher on your phone. That is all you need.')
  : step('We check your date', 'Our team looks at ' + dayLong + (B.time ? ', ' + B.time : '') + '.') + step('You get your confirmation on WhatsApp', (AIR ? 'With your vehicle and your driver for flight ' + W.flight : W.pick ? 'With the pickup time for ' + W.pick : 'With the time and the place for your day') + ', at ' + W.wa + '.') + (ENQ ? step('Nothing is charged now', 'An enquiry costs nothing. Ask us anything on WhatsApp.') : step('You pay on the day', total + ' on arrival. Nothing is charged before.'));

// the WhatsApp button carries the whole booking, so the customer and the company read the same lines
const lines = ['Hello Al Emirates Tours, ' + (PAID ? 'I have booked and paid online:' : ENQ ? 'I have sent this enquiry:' : 'I would like to book (pay on arrival):'), 'Reference: ' + O.ref, B.name, dayLong + (B.time ? ', ' + B.time : '')]
  .concat(booked.map((r) => r[0] + ': ' + r[1]), [(PAID ? 'Paid online: ' : ENQ ? 'Total: ' : 'Total, to pay on arrival: ') + A.AEDS(B.amount), 'Name: ' + W.name, 'Contact number: ' + W.tel, 'WhatsApp: ' + W.wa], fly.map((r) => r[0] + ': ' + r[1]), W.pick && !AIR ? ['Pickup location: ' + W.pick] : [], W.note ? ['Special requests: ' + W.note] : []);
$('#tWa').href = waLink(lines.join('\n')); $('#tWaT').textContent = 'Send this booking on WhatsApp';
document.title = (PAID ? 'Booking confirmed' : ENQ ? 'Enquiry received' : 'Booking request received') + ' · ' + O.ref + ' · Al Emirates Tours';

// Google Tag Manager: one event per page, once per order (a reload does not count it again). No personal details in it.
try { const key = 'aet-tagged:' + O.ref; if (!sessionStorage.getItem(key)) { sessionStorage.setItem(key, '1'); (window.dataLayer = window.dataLayer || []).push({ event: PAID ? 'aet_payment_complete' : 'aet_enquiry_submitted', booking_reference: O.ref, value: B.amount, currency: 'AED', item_name: B.name, item_slug: B.slug || '', payment_status: PAID ? 'paid' : 'awaiting_confirmation' }); } } catch (e) { }
})();
