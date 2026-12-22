/* Al Emirates Tours · the two Thank You pages (20 Dec 2026, client) · page script. The booking engine is shared/core.js (window.AET).
   thank-you.html (body data-thanks="paid") = after a successful online payment; thank-you-enquiry.html (data-thanks="enquiry") =
   after an instant enquiry, pay on arrival. The checkout page hands the order over in the session storage (key ORDER): the
   booking, the customer's details, the way that was chosen and a reference. With an order the page greets the customer by name,
   shows the booking and the details, and its WhatsApp button carries the whole booking; opened by itself it shows its words alone.
   Nothing is sent and nothing is charged in this preview; the reference is made in the browser. */
(function () {
'use strict';
const A = window.AET, { $, ICO, AED, esc, waLink } = A;
const PAID = document.body.dataset.thanks === 'paid', ORDER = 'aet-order';
function readOrder() { let raw = null; try { raw = sessionStorage.getItem(ORDER); } catch (e) { }
  if (!raw && location.hash.indexOf('#o=') === 0) { try { raw = decodeURIComponent(location.hash.slice(3)); } catch (e) { } }
  try { const o = JSON.parse(raw); return o && o.v === 1 && o.booking && o.who && typeof o.who.name === 'string' && o.booking.amount > 0 ? o : null; } catch (e) { return null; } }
const O = readOrder(), B = O && O.booking, W = O && O.who;
const step = (h, t) => '<li><div><b>' + esc(h) + '</b><span>' + esc(t) + '</span></div></li>';

if (!O) {   // the page by itself: its words, without a booking
  $('#tNext').innerHTML = PAID
    ? step('Your voucher comes on WhatsApp', 'We send it to the WhatsApp number you gave us.') + step('We confirm the details', 'Our team sends you the time and the place for your day.') + step('Enjoy your day', 'Show your voucher on your phone. That is all you need.')
    : step('We check your date', 'Our team looks at the day you chose.') + step('You get your confirmation on WhatsApp', 'With the time and the place for your day.') + step('You pay on the day', 'Nothing is charged before.');
  return; }

const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const p = String(B.date).split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]), dayLong = WD[d.getDay()] + ', ' + d.getDate() + ' ' + MO[d.getMonth()] + ' ' + d.getFullYear();
const first = W.name.split(' ')[0], total = AED(B.amount);
// 22 Dec 2026: an airport transfer carries its flight: the lines of an arrival, or of a ride to the airport
const AIR = B.air && W.flight ? B.air : null, ARR = !!AIR && AIR.kind === 'arrival';
const fly = !AIR ? [] : [['Flight number', W.flight], [ARR ? 'Flight arrival time' : 'Flight departure time', W.flightTime]]
  .concat(ARR ? [['Pickup', String(AIR.port) + ', arrivals'], ['Drop-off address', W.drop]] : [['Pickup time', W.pickupTime], ['Pickup location', W.pick], ['Drop-off', String(AIR.port) + ', departures']]).filter((r) => r[1]);
const rows = (Array.isArray(B.rows) ? B.rows.filter((r) => Array.isArray(r) && r[0] && r[1]) : [])
  .concat([['Name', W.name], ['Contact number', W.tel], ['WhatsApp', W.wa]], W.mail ? [['E-mail', W.mail]] : [], fly, W.pick && !AIR ? [['Pickup location', W.pick]] : [], W.note ? [['Special requests', W.note]] : []);
const sum = Array.isArray(B.sum) ? B.sum.filter((r) => Array.isArray(r) && r[0] && r[1] > 0) : [];

$('#tH1').textContent = PAID ? 'Thank you, ' + first + '. Your booking is confirmed.' : 'Thank you, ' + first + '. We have your booking request.';
$('#tP').innerHTML = PAID
  ? 'Your payment of <b>' + total + '</b> went through and your place is booked. Your voucher comes to you on WhatsApp, at <b>' + esc(W.wa) + '</b>.'
  : 'Nothing is charged now. Our team checks <b>' + esc(dayLong) + '</b> and confirms your booking on WhatsApp, at <b>' + esc(W.wa) + '</b>. You pay on the day.';
$('#tRef').hidden = false; $('#tRefN').textContent = O.ref;
$('#tSum').hidden = false;
$('#tImg').outerHTML = B.img ? '<img src="' + esc(B.img) + '" alt="" width="68" height="68">' : '<span class="csum__ph">' + ICO('ticket') + '</span>';
$('#tName').textContent = B.name;
$('#tWhen').innerHTML = '<span>' + ICO('calendar-days') + esc(dayLong) + '</span>' + (B.time ? '<span>' + ICO('clock') + esc(B.time) + '</span>' : '');
$('#tRows').innerHTML = rows.map((r) => '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('');
function drawTot() { $('#tTot').innerHTML = sum.map((r) => '<div><span>' + esc(r[0]) + '</span><b>' + AED(r[1]) + '</b></div>').join('') + '<div class="ctot__t"><span>' + (PAID ? 'Paid online' : 'To pay on arrival') + '</span><b>' + AED(B.amount) + '</b></div>'; }
drawTot(); A.onCurrency(drawTot);
$('#tNext').innerHTML = PAID
  ? step('Your voucher comes on WhatsApp', 'We send it to ' + W.wa + (W.mail ? ' and to ' + W.mail : '') + '.') + (AIR ? step('We confirm your transfer', 'Our team confirms your vehicle and your driver for flight ' + W.flight + '.') : step(W.pick ? 'We confirm your pickup' : 'We confirm the details', W.pick ? 'Our team sends you the pickup time for ' + W.pick + '.' : 'Our team sends you the time and the place for your day.')) + step('Enjoy your day', 'Show your voucher on your phone. That is all you need.')
  : step('We check your date', 'Our team looks at ' + dayLong + (B.time ? ', ' + B.time : '') + '.') + step('You get your confirmation on WhatsApp', (AIR ? 'With your vehicle and your driver for flight ' + W.flight : W.pick ? 'With the pickup time for ' + W.pick : 'With the time and the place for your day') + ', at ' + W.wa + '.') + step('You pay on the day', total + ' on arrival. Nothing is charged before.');

// the WhatsApp button carries the whole booking, so the customer and the company read the same lines
const lines = ['Hello Al Emirates Tours, ' + (PAID ? 'I have booked and paid online:' : 'I would like to book (pay on arrival):'), 'Reference: ' + O.ref, B.name, dayLong + (B.time ? ', ' + B.time : '')]
  .concat((Array.isArray(B.rows) ? B.rows : []).filter((r) => Array.isArray(r) && r[0] && r[1]).map((r) => r[0] + ': ' + r[1]), [(PAID ? 'Paid online: ' : 'Total, to pay on arrival: ') + A.AEDS(B.amount), 'Name: ' + W.name, 'Contact number: ' + W.tel, 'WhatsApp: ' + W.wa], fly.map((r) => r[0] + ': ' + r[1]), W.pick && !AIR ? ['Pickup location: ' + W.pick] : [], W.note ? ['Special requests: ' + W.note] : []);
$('#tWa').href = waLink(lines.join('\n')); $('#tWaT').textContent = 'Send this booking on WhatsApp';
document.title = (PAID ? 'Booking confirmed' : 'Booking request received') + ' · ' + O.ref + ' · Al Emirates Tours';
})();
