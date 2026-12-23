/* Al Emirates Tours · tour page (27 Nov 2026) · page script. The booking engine is shared/core.js (window.AET), the same one as the home page.
   This file: the pictures, the facts, the booking card, the evening, included / not included, add-ons, questions, reviews, more safaris,
   and the header pieces of the home page (side menu with quick booking, language and currency).
   CONTENT: every fact below is from the live page /to_book/desert-safari-dubai-in-99-aed/ as read on 27 Nov 2026. Nothing is invented.
   In WordPress these lists are the fields of the tour; the page is one template for all tours.
   30 Nov 2026: the template is real now. tour.html = the 99 AED safari with the content below; tour.html?t=<slug> = any other
   tour, filled from its booking data and from shared/pages.js (its own page on the live site, read 30 Nov 2026). */
(function () {
'use strict';
const A = window.AET, { $, $$, ICO, AED, esc, bySlug, RM, P, TOURS, waLink } = A;
const FLAG = A.FLAGSHIP, ASK = new URLSearchParams(location.search).get('t');
const THIS = ASK && bySlug(ASK) && A.hasPage(ASK) ? ASK : FLAG, T = bySlug(THIS), HOME = 'index.html', RICH = THIS === FLAG;
const PG = (window.AET_PAGES || {})[THIS] || {};
const NAME = RICH ? 'Desert Safari Dubai in 99 AED' : T.name;
const KIND = { safari: ['Desert safaris', 'safari', 'More desert safaris', 'Same desert, a different day.'], cruise: ['Cruises', 'cruise', 'More cruises', 'Another way onto the water.'], yacht: ['Yachts', 'yacht', 'More yachts', 'Another boat for your group.'], tickets: ['Tickets and parks', 'tickets', 'More tickets and parks', 'More to see while you are here.'], private: ['City tours', 'tour', 'More city tours', 'Another way around the city.'], visa: ['Visas', 'visa', 'More visas', 'Other visas we arrange.'], transfer: ['Tours', 'transfer', 'City tours in a private vehicle', 'The same vehicles, for a day in the city.'] }[A.inFilter(T, 'yacht') ? 'yacht' : T.cat] || ['Tours', 'tour', 'More tours', 'You may also like.'];   /* 24 Dec 2026: the yachts are a list of their own */
const busy = () => ['panel-open', 'menu-open', 'lb-open'].some((c) => document.body.classList.contains(c));

/* ---------- small helpers ---------- */
const toastEl = $('#toast'); let toastT = 0;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3800); }
document.addEventListener('click', (e) => { const a = e.target.closest('[data-soon]'); if (a) { e.preventDefault(); toast(a.dataset.soon); } });
const money = (v, pre, post) => '<span data-aed="' + v + '"' + (pre ? ' data-pre="' + esc(pre) + '"' : '') + (post ? ' data-post="' + esc(post) + '"' : '') + '>' + esc(pre || '') + AED(v) + esc(post || '') + '</span>';
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const diff = (d) => Math.round((d - A.addDays(0)) / 864e5);

/* ---------- the content of this tour (from the live page) ---------- */
let GALLERY = [
  ['img/v8-hero-desert.jpg', 'Dune driving on the Al Lahbab red sand'],
  ['img/tour-safari-2.jpg', 'Twenty to thirty minutes off-road in a 4x4'],
  ['img/tour-safari-3.jpg', 'The camel ride'],
  ['img/tour-safari-4.jpg', 'The falcon photo point'],
  ['img/v8-film-tanoura.jpg', 'The Tanura show at the camp'],
  ['img/tour-safari-6.jpg', 'A Land Cruiser on the dunes'],
  ['img/v8-film-sunset.jpg', 'Sunset in the desert'],
];
let FACTS = [
  ['clock', 'Duration', '6 hours, evening'],
  ['car', 'Pickup', '3:00 to 3:30 PM'],
  ['map-pin', 'From', 'Any point in Dubai'],
  ['banknote', 'Payment', 'Cash on arrival'],
  ['calendar-check', 'Cancel free', 'Up to 24 hours before'],
  ['baby', 'Children', 'From 3 years'],
];
let HIGHLIGHTS = ['20 to 30 minutes of dune driving in the Al Lahbab red sand desert', 'Camel ride, sand skiing and the falcon photo point at sunset', 'Buffet dinner and BBQ, with vegetarian options', 'Fire show, Tanura show and belly dancing at the camp'];
let INCLUDED = ['Pickup by 4x4 (Land Cruiser or Nissan Patrol) from any point in Dubai', 'Drive through the desert along Al Awir Road', '20 to 30 minutes of dune driving in the Al Lahbab red sand desert', 'Sunset view and falcon photo point', 'Camel rides', 'Sand skiing', 'Fire show', 'Traditional Tanura show', 'Belly dancing (not during Ramadan)', 'Henna painting', 'Shisha, free in the shisha corner', 'Arabic coffee (Gahwa) and fresh dates', 'Traditional costumes for photos', 'Unlimited soft drinks, tea, coffee and mineral water', 'Buffet dinner and BBQ, vegetarian options available', 'Separate washrooms for men and women', 'Free Wi-Fi on board'];
let EXCLUDED = ['Quad biking (additional charge)', 'Dune buggy riding (additional charge)', 'Drinks from the bar (on payment)', 'Shisha at your table (on payment)', 'Private photography', 'Personal expenses'];
/* 1 Dec 2026 (client, his picture of the add-ons through Adeel): six add-ons, each with a picture, its price and a counter.
   Names, prices and "/ person" are the client's, word for word. They replace the list of the live form (quad 150 / 269, buggy
   900 / 1,099). max = the most one booking takes (the live form's limits where it has the line).
   Pictures (shared/img/tour-x-*.jpg, 600 x 400): quad, 4-seat buggy and falcon are cut from the ones already on this page; the
   2-seat buggy and the two dirt bikes are stock (Pexels 20734772, 34414593, 34414650), standing in until the company sends its own. */
/* 3 Dec 2026 (client): only the falcon photo is "Per Person". Every ride carries a zone tag instead: Inside Zone or Outside Zone.
   THE TAG IS EDITABLE: it is the one word "zone" on each line below ('inside' or 'outside'). In WordPress it is a drop-down on
   each add-on, so the company moves a ride from one zone to the other whenever it needs to. An add-on without "zone" is per person.
   The quad bike at AED 150 is the inside-zone ride of the live form; the zone of the two buggies is not written anywhere on the
   live site, so they start as Inside Zone until the company says otherwise. */
const ZONES = { inside: 'Inside Zone', outside: 'Outside Zone' };
const ADDX = [
  { n: 'Quad Bike', v: 150, zone: 'inside', max: 20, img: 'img/tour-x-quad.jpg', alt: 'A quad bike on the sand' },
  { n: '2-Seater Buggy', v: 799, zone: 'inside', max: 10, img: 'img/tour-x-buggy-2.jpg', alt: 'Two guests in a two-seat dune buggy' },
  { n: '4-Seater Buggy', v: 999, zone: 'inside', max: 5, img: 'img/tour-x-buggy-4.jpg', alt: 'A dune buggy on the sand' },
  { n: 'Inside 30 min Bike', v: 150, zone: 'inside', max: 10, img: 'img/tour-x-bike-in.jpg', alt: 'A dirt bike on a dune' },
  { n: 'Outside Bike', v: 199, zone: 'outside', max: 10, img: 'img/tour-x-bike-out.jpg', alt: 'A dirt bike in the open desert' },
  { n: 'Falcon Photo', v: 50, max: 20, img: 'img/tour-x-falcon.jpg', alt: 'A guest with a falcon on her arm' },
];
const xTag = (a) => '<i class="ztag ztag--' + (ZONES[a.zone] ? a.zone : 'person') + '">' + (ZONES[a.zone] || 'Per Person') + '</i>';
const xName = (a) => a.n + (ZONES[a.zone] && !/inside|outside/i.test(a.n) ? ' (' + ZONES[a.zone] + ')' : '');   // the name in the booking text
/* 3 Dec 2026 (client): three ways to go on, as on the company's other booking form: pay on arrival, pay online, WhatsApp */
/* 22 Dec 2026 (client, final changes): "I only need these two options: Send Enquiry, WhatsApp. Please remove Online Payment and
   Pay on Arrival." The choice travels to the checkout page, where the customer's details are asked before either of the two. */
const PAYS = [['enquiry', 'mail', 'Send Enquiry', 'Your enquiry goes to our team by e-mail'], ['wa', 'whatsapp', 'WhatsApp', 'Send the whole booking to us on WhatsApp']];
let PAY = 'enquiry';
const XA = ADDX.map(() => 0); let xOn = false;      // how many of each, and whether the add-ons switch of the card is on
let ADDONS = ADDX;
let KNOW = [
  ['users', 'Who can join', ['No minimum number: even one person can book', 'A group of 7 gets a car to itself, without sharing', 'Car seats for children are provided', 'Not recommended for pregnant women or guests with back problems: a private car straight to the camp is available']],
  ['shield-check', 'Safety', ['Professional, licensed drivers, trained in first aid', 'Roll cages and seat belts for every passenger', 'All passengers are insured during the tour']],
  ['sun', 'What to bring', ['Sunglasses and a scarf for the sand', 'A charged phone or camera for the sunset', 'Tell us in advance about special dietary needs']],
  // 28 Nov 2026 (client): a box of its own. The lines are the company's own advice on its safari pages.
  ['shirt', 'What to wear', ['Light, breathable clothing in light colours', 'Closed, comfortable shoes for the sand', 'Leave jewellery and expensive watches at the hotel']],
];
/* the packages of the booking card (28 Nov 2026, in the shape of the form the client likes). Prices and units are from the
   company's own booking forms: Adult and Children (3 to 12) AED 99 / AED 249 per person; "Private 4x4 Vehicle (Max 6 Adults
   per car)" AED 699. The four lines per package are from the inclusion lists of its three tour pages.
   1 Dec 2026 (client): two packages only, Standard and Private; no Premium card (the Premium safari keeps its own page, with
   its own form). The private car is AED 650 for up to six guests, and every further six guests are one more car (the engine). */
const PKGS = [
  { slug: FLAG, k: 'Standard', tag: 'Bestseller', u: '/ person', inc: ['Pickup and drop-off by 4x4', '20 to 30 min dune driving', 'Camel ride and sand skiing', 'BBQ dinner and live shows'] },
  { slug: 'private-desert-safari', k: 'Private', u: '/ car, up to ' + A.CAR + ' guests', inc: ['A 4x4 for your group only', '30 minutes of dune driving', 'Starter served at the camp', 'BBQ dinner and live shows'] },
].filter((p) => bySlug(p.slug));
const pkgOf = (slug) => PKGS.filter((p) => p.slug === slug)[0];
let QA = [
  ['Is the 99 AED desert safari child-friendly?', 'Yes, it is safe for children over 3 years. Car seats for children are provided.'],
  ['Is there any additional cost?', 'No, the 99 AED covers the activities and dinner. Upgrades like quad bikes or private cars are extra.'],
  ['How is it different from the premium package?', 'The main differences are pick-up type, vehicle upgrades and additional services. Food and entertainment are the same.'],
  ['Can I get a refund?', 'No cancellation fee is charged if you cancel 24 hours before the pickup. A full cancellation fee is charged if the trip is cancelled within 24 hours of the pickup. A refund you are eligible for is paid into your account within 7 working days.'],
  ['Can I change the travel date?', 'Yes, you can change your booking date up to 24 hours before the pickup. Send us a message on WhatsApp.'],
  ['What time is the pickup in summer and in winter?', 'The timings change with the season: in winter the pickup is 2:30 to 3:00 PM, in summer 3:00 to 4:00 PM. Your exact time comes with the voucher.'],
  ['Do we get vegetarian food?', 'Yes, you can get vegetarian food at the BBQ dinner.'],
  ['What payment methods are accepted?', 'Cash on arrival, online payment by credit or debit card, and bank transfer.'],
];
let GUIDE = [
  ['Why choose the Desert Safari Dubai in 99 AED?', null, ['Perfect for budget travelers and solo tourists', 'Ideal for first-time Dubai visitors', 'Family, group, and kids-friendly', 'Same entertainment and food as premium packages', 'Great for social media photos and reels', 'Instant WhatsApp booking and live availability']],
  ['Important information', 'There is no minimum number of people required for this package; even a single person can participate. Groups of 7 benefit from a private car without sharing. Due to the adventurous nature, it is not recommended for pregnant women or older adults with back problems, but private car options to the camp are available. Car seats for children are provided for safety and comfort.', null],
  ['How to book', null, ['Book now and pay later (payment on arrival in cash)', '24/7 booking available', 'Clean luxury AC vehicle', 'No hidden or extra charges', 'Instant WhatsApp booking: +971 58 132 0909']],
  ['Add-on quad bike ATV or dune desert buggy', 'Two types of quad bikes are available: 350cc for adults outside the designated desert area and 250cc within it. Upgrade on the spot. Dune buggies seat 2 to 4 people, with safety gear and instructions provided by our instructor.', null],
];
let ALSO = ['desert-safari-with-falcon-photo', 'premium-desert-safari', 'overnight-desert-safari', 'private-desert-safari'];
/* ---------- every other tour (30 Nov 2026): the same parts, from the tour's own data. Nothing is made up: a part without content is left out ----------
   Pictures: the tour's own photo first (the client's file at 1080 px where we have it), then pictures of the same place and kind.
   The lists and the first lines of the description are from the tour's page on the live site (shared/pages.js). */
const HASPK = PKGS_SLUGS().indexOf(THIS) > -1;
/* ---------- the booking form of this tour, as on the live site (30 Nov 2026; shared/forms.js) ----------
   Adults and children keep the two boxes of the card (bound to the engine's guests). Every other ticket line (infants, a private car,
   a private boat, a choice of service, a jump) is a row with its price and a counter; so are the extras. A time is a chip when the
   live form offers more than one. A tour whose live page has no booking form gets the WhatsApp button only.
   The three safari pages with the package cards (the form the client approved on 28 Nov) keep that card. */
const FM = !HASPK && A.FORMS[THIS] && (A.FORMS[THIS].none || A.FORMS[THIS].l) ? A.FORMS[THIS] : null;
/* 21 Dec 2026 (client: the buggy form, the sixth form). A ride (RD; which product, and everything it offers, in shared/rides.js)
   is counted PER BUGGY or PER BIKE, not per guest:
   1. no Adult and Child boxes; each buggy is a row with its picture, its price and a plus / minus counter;
   2. add-ons, all optional, counted only when chosen: rows with a counter (the quad bike; on the bike page the five buggies), the
      Private Pickup behind a switch, the Desert Safari with the list of its packages;
   3. the facts: Pickup "Optional", Price "Per buggy", Kind "Dune Buggy Ride"; the checkout asks for a pickup place only when the
      Private Pickup or a desert safari is in the booking;
   4. the lines of the live form (Adult, Children, the ATV extras) are not drawn: the rows of shared/rides.js stand in their place. */
const RDS = window.AET_RIDES || { products: {}, safaris: [] }, RD = !RICH && FM && !FM.none ? RDS.products[THIS] || null : null;
const FL = FM && FM.l && !RD ? FM.l : [], FX = FM && FM.x && !RD ? FM.x : [];
/* 13 Dec 2026 (client: the yacht form, the fourth form after the desert safari, the tickets and the cruise). A yacht hired by the
   hour (YA; which one, and its settings, in shared/tickets.js: the first is the 36 FT yacht) takes the tickets form with its own rules:
   1. six facts: guests, feet, location and the hourly price FROM THE PRODUCT'S SETTINGS, then "Confirmed on WhatsApp" and the rating;
   2. no adult and child prices: the price follows the HOURS booked (duration cards, 1 to 6 hours or what the product offers);
   3. the calendar holds the DEPARTURE times (the time slots of the tickets form);
   4. guests: two boxes (adults, children) or one box, never more than the yacht takes (the limits are settings of the product);
   5. the Private Transfer of the tickets form, with the grand total.
   The line of its live form ("Private Tour", per hour) is not drawn as a row: its price is the hourly rate the yacht starts with. */
const TS = window.AET_TICKETS, YA = !RICH && !!FM && !FM.none && TS.isYacht(THIS);
/* 16 Dec 2026 (client: the private city tour, the fifth form). A service in a private vehicle (CT; its choices in shared/city.js and on
   the product settings screen) takes the tickets form with its own rules:
   1. location first, then the vehicle, then the tours OF THAT LOCATION (no Dubai tour under Abu Dhabi, no airport transfer here);
   2. one price per vehicle and tour; adults and children do not change it, and together they never pass the seats of the vehicle;
   3. the calendar with the time slots of the tickets form; a tour with a latest start shows only the slots up to it;
   4. "What's included" in the card and every part of the page below (included, route, comparison, good to know) follow the chosen tour;
   5. the facts Place and Service follow the choice. Nothing about Dubai, Abu Dhabi or these tours is written in the code. */
const CT = !RICH && !!FM && !FM.none && TS.isCity(THIS);
const iAdult = FL.findIndex((x) => /^adult/i.test(x[0])), iChild = FL.findIndex((x) => /^child/i.test(x[0]));
const OTHER = YA || CT ? [] : FL.map((x, i) => i).filter((i) => i !== iAdult && i !== iChild), GUESTS = iAdult > -1;
const LQ = FL.map(() => 0), XQ = FX.map(() => 0); let TI = 0;
if (FM && !FM.none && !GUESTS && OTHER.length) LQ[OTHER[0]] = 1;                       // a form without adults starts with one of its first line
/* 7 Dec 2026 (client, tickets round 3): the ticket options, the time slots, the Private Transfer prices and the place of a ticket
   product are SETTINGS of the product (shared/tickets.js), as they will be fields of the product in WordPress. PS = settings saved
   on the product settings preview (product-settings.html) in this browser; without them the product shows its starting values. */
/* 11 Dec 2026 (client: the cruise form, the third form after the desert safari and the tickets). A cruise product takes the tickets
   form with its own rules (CRU):
   1. its packages (Normal, Standard, Prime, VIP, Premium ... any number) stand in ONE selection box, not in a card each;
   2. its calendar asks for the date only, no time slots; the boarding time is a fact of the product (BOARD);
   3. the facts: "Boarding time" where the ticket page says "Mobile Voucher with QR Code", and the free cancellation;
   4. beside the Private Transfer a Shared Transfer at one fixed price (SH), which goes into the grand total;
   5. the parts of the page as on a ticket page, with Inclusions & Exclusions in the boxes of the desert safari page.
   Which cruise takes the form, and its settings, is in shared/tickets.js (the first one: Dhow Cruise Marina). */
const CRU = !RICH && !!FM && !FM.none && GUESTS && TS.isCruise(THIS), TKT = !RICH && !!FM && !FM.none && (YA || CT || (GUESTS && (T.cat === 'tickets' || CRU)));
const PS = TKT ? TS.load(THIS) : null, CFG = TKT ? TS.toPage(PS || TS.defaults(THIS)) : null;
const BOARD = CRU ? CFG.board : '', SH = CRU ? CFG.shared : null;   // the cruise: its boarding time; its shared transfer { p, per } or null
const Y = YA ? CFG.y : null;                                      // the yacht: { max, split, maxA, maxC, ft, loc, rate }
let TIMES = CRU || CT ? [] : PS || YA ? CFG.times : FM && FM.t ? FM.t.filter((x) => FM.t.length > 1 || !/^12:00 (AM|PM)$/.test(x)) : [];   // a lone "12:00" on the live form is a filler, not a time
const short = (s) => s.replace(/\s*\((Max[^)]*|Maximum[^)]*|[0-9+ -]+years)\)/i, '');
const hint = (s) => { const m = s.match(/\((Max[^)]*|Maximum[^)]*|[0-9+ -]+years)\)/i); return m ? m[1].replace(/^Maximum /i, 'max ').replace(/^Max /i, 'max ').replace(/-/g, ' to ') : ''; };
function PKGS_SLUGS() { return PKGS.map((p) => p.slug); }                             // the pages that carry the package card
/* ---------- THE TICKETS FORM (4 Dec 2026, client: the second form, after the desert safari) ----------
   It holds for every ticket product whose live form has adults and children (TKT). What the client asked for:
   1. the facts under the price: Instant Confirmation (was Duration), Mobile Voucher Accepted (was Kind), Non-refundable (was the
      rating), English;
   2. the calendar holds the time slots: the date and the time are chosen in one place;
   3. above the calendar a box to choose the ticket type. THE TYPES ARE EDITABLE: the list "types" of the product below; in
      WordPress it is a field of the ticket product. Each type may carry its own adult and child price: ['Prime', 249, 229].
      The company has sent the three names for Burj Khalifa and no prices yet, so all three count with the price of the live form;
   4. one add-on, Private Transfer: a switch and one selection box with the vehicles of the fleet (FLEET);
   5. the parts of the page and their tabs: Overview, Highlights, Inclusions & Exclusions, Know Before You Go, FAQs, Reviews.
   ROUND 2 (5 Dec 2026, the client's second list for this form):
   a. no drop-downs (the phone opened its own dark list): the ticket options are cards, each with its own price, and the vehicles of
      the Private Transfer are cards with a picture, the name and the price, one under the other;
   b. ONE product, several ticket options, each with its own price: ['Prime', adult, child]. The chosen one sets the price;
   c. the price of the Private Transfer is set PER PRODUCT ("fleet" on the product) and may differ PER TICKET OPTION (the fourth
      entry of an option: { '7 Seater': 100 }). Order of reading: the option, then the product, then the fleet list;
   d. the fact reads "Mobile Voucher with QR Code";
   e. a part "Google Maps" with its tab: the place of the product ("map" on the product; in WordPress a field of the product).
   The time slots stay as they are on the page: in WordPress they are ticked per product from a generated list (30 or 60 minutes).
   CONTENT of the Burj Khalifa page: every line is from the company's own page /to_book/burj-khalifa-at-the-top-tickets/ as read
   on 4 Dec 2026 (its text, "Important Information", "Cancellation Policy", "Child Policy", "How to Reach"), shortened, nothing
   added. The questions are worded here; their answers are those lines. */
const TICKETS = {
  'burj-khalifa-at-the-top-tickets': {
    /* 7 Dec 2026: the ticket options with their prices and the place moved to the product's settings (shared/tickets.js). Here stay
       the texts of the page. */
    more: 'Ride the fastest double-deck elevator to the observation decks on the 124th and 125th floors, look out over the Arabian Gulf and the city through high-power telescopes, then walk on through Dubai Mall to the Dubai Fountain show.',
    hl: ['The world\'s tallest building: 829.8 metres and 160 floors', 'The high-speed elevator, climbing at 10 metres per second', 'A short multimedia presentation on the history of Dubai and the Burj Khalifa', 'Level 124: views of the Arabian Gulf and high-power telescopes on the city\'s landmarks', 'Level 125: the open-air terrace and observation deck, with Arab art and culture', 'Dubai Mall and the Dubai Fountain show at the foot of the tower'],
    inc: ['Entry to At the Top, the 124th and 125th floors', 'Skip-the-line ticket for your date and time slot', 'The ride in the high-speed elevator', 'The multimedia presentation on Dubai and the Burj Khalifa', 'High-power telescopes on the observation deck'],
    exc: ['Hotel transfer (a Private Transfer can be added when you book)', 'At the Sky on the 148th floor (a separate ticket)', 'The lounge on the 154th floor (a separate ticket)', 'Dubai Aquarium and Underwater Zoo (a combo ticket)'],
    know: [
      ['ticket', 'Your ticket', ['Instant confirmation', 'Mobile voucher accepted', 'Valid only for the date and the time slot chosen at booking', 'Single use and non-transferable']],
      ['info', 'At the entrance', ['Carry your ticket voucher with a copy of your passport or Emirates ID', 'Show them at the "At the Top Will Call" counter', 'The way in is through Dubai Mall', 'By metro: the Red Line to Burj Khalifa / Dubai Mall station']],
      ['ban', 'Cancellation', ['Non-refundable', 'A 100% cancellation charge applies once the tickets are issued', 'Lost or damaged tickets are not replaced or refunded']],
      ['baby', 'Children', ['Entry is free for children below 2 years', 'Children from 3 to 8 years pay the child rate', 'Children above 8 years pay the standard rate']],
    ],
    qa: [
      ['How do I get my ticket?', 'Your booking is confirmed at once and the voucher comes to you on WhatsApp. A mobile voucher is accepted: carry it with a copy of your passport or Emirates ID and show it at the "At the Top Will Call" counter.'],
      ['Can I cancel or get a refund?', 'No. The tickets are non-refundable: a 100% cancellation charge applies once the tickets are issued. Lost or damaged tickets are not replaced or refunded.'],
      ['Can I use the ticket at another time?', 'No. The booking is valid only for the date and the time slot you choose when you book. Tickets are single use and non-transferable.'],
      ['Do children need a ticket?', 'Entry is free for children below 2 years. Children from 3 to 8 years pay the child rate, and children above 8 years pay the standard rate.'],
      ['Which floors does the ticket cover?', 'At the Top is the 124th and the 125th floor. At the Sky on the 148th floor and the lounge on the 154th floor are separate ticket options.'],
      ['How do I get to the Burj Khalifa?', 'By metro, take the Red Line to Burj Khalifa / Dubai Mall station and walk in through Dubai Mall. A private transfer from your hotel can be added to the booking for an additional charge.'],
      ['When is the best time to visit?', 'Between September and February, when the weather in Dubai is most pleasant.'],
    ],
  },
};
/* 11 Dec 2026 (client: the cruise form). THE TEXTS OF A CRUISE PAGE. The included list is the company's own (shared/pages.js, its
   page read on 30 Nov 2026). "cancel" is the client's sentence of 11 Dec. The one line under "not included" follows from the form
   itself: the company's list names no hotel transfer, and the client asked for the two transfer add-ons; the company's own
   exclusions are still to come (its page could not be read on 11 Dec). "board" and "deck" are lines of its own included list. */
const CRUISES = {
  'dhow-cruise-marina': {
    cancel: 'Free cancellation up to 24 hours before the booking',
    exc: ['Hotel transfer (a Shared Transfer or a Private Transfer can be added when you book)'],
    board: ['A 2-hour cruise along Dubai Marina', 'Welcome drinks on arrival'],
    deck: ['Air-conditioned lower deck and open-air upper deck', 'International buffet dinner, veg and non-veg', 'Separate restrooms for men and women'],
    qa: [['Is there vegetarian food?', 'Yes. The international buffet dinner has vegetarian and non-vegetarian dishes.'], ['What is there to see on board?', 'A traditional Tanoura dance performance, cartoon and puppet shows for families, and background music through the cruise.']],
  },
};
/* 13 Dec 2026 (client: the yacht form). THE TEXTS OF A YACHT PAGE. Every line is from the company's own page /to_book/36-ft-yacht/
   as read on 13 Dec 2026 ("Exclusions", "Yacht Specifications", "Facilities Onboard", "Best Routes", "Important Points to Note",
   "Cancellation Policy", its FAQs), shortened, nothing added. The first cancellation line of that page is garbled ("No dissolution
   trusts if the reservation is canceled 24 hours before the journey"); it is read here as no charge 24 hours or more before the
   trip: TO CONFIRM with the company. The numbers (guests, feet, price) are not written here: they come from the product settings. */
const YACHTS = {
  '36-ft-yacht': {
    more: 'Ideal for small groups, couples or family gatherings: a private cruise along Dubai Marina, Palm Jumeirah, Bluewaters Island and the Burj Al Arab, with a professional crew and refreshments on board.',
    hl: ['Dubai Marina Canal and JBR', 'Palm Jumeirah and Atlantis The Palm', 'A photo stop at the Burj Al Arab', 'Ain Dubai and Bluewaters Island'],
    exc: ['Personal expenses', 'Catering and BBQ setup', 'Live DJ and party decorations', 'Hotel transfer', 'Water sports (jet ski, donut ride, banana boat)'],
    board: ['Departure point: Dubai Marina / Jumeirah Beach Residence (JBR)', 'Spacious indoor lounge and outdoor deck', 'Air-conditioned cabin', 'Music system with Bluetooth'],
    day: ['Bring your passport or Emirates ID for confirmation', 'Life jackets are worn as UAE law asks', 'The number of guests must not exceed the number given at booking', 'Pets are not allowed on board'],
    cancel: ['No cancellation charge when you cancel 24 hours or more before the trip', 'A 100% cancellation fee applies within 24 hours of the trip', 'Refunds, where due, are made within 7 working days'],
    qa: [['Can I bring my own food and drinks?', 'Yes. You can bring your own food, or ask us for BBQ or catering.'], ['Is it child-friendly?', 'Yes. Children are welcome, and life jackets are provided.'], ['Can we stay longer on the day?', 'Yes, for an added fee, when the yacht is free after your booking.']],
  },
  /* 15 Dec 2026: the five other yachts, each from its own live page as read on 15 Dec 2026, shortened, nothing added. The texts of
     the 62 and 66 FT pages are garbled on the live site: only the lines with a clear meaning are used, in plain words. */
  '42-ft-yacht': {
    more: 'For birthdays, anniversaries, sunset trips and sightseeing: a private cruise along Dubai Marina, Palm Jumeirah, Bluewaters Island and the Burj Al Arab, with a professional crew and refreshments on board.',
    hl: ['Dubai Marina Canal and the JBR skyline', 'Palm Jumeirah and Atlantis The Palm', 'A photo stop at the Burj Al Arab', 'Ain Dubai and Bluewaters Island'],
    exc: ['Personal expenses', 'Catering and BBQ setup', 'Live DJ and party decorations', 'Hotel transfer', 'Water sports (jet ski, donut ride, banana boat)'],
    board: ['Departure point: Dubai Marina / Jumeirah Beach Residence (JBR)', 'Spacious indoor lounge with air conditioning', 'Outdoor sun deck', 'Music system with Bluetooth', 'Washroom and seating area'],
    day: ['Bring your original passport or Emirates ID', 'Life jackets are worn as UAE law asks', 'The number of guests must not exceed the number given at booking', 'Pets are not allowed on board'],
    cancel: ['Free cancellation 24 hours or more before the trip', 'A 100% cancellation fee applies within 24 hours of the trip', 'Refunds, where due, are made within 7 working days'],
    qa: [['Can I bring my own food and drinks?', 'Yes, you can bring your own. Catering and a BBQ can also be arranged on request.'], ['Is it child-friendly?', 'Yes. Children are welcome, and life jackets are provided.'], ['Can we stay longer on the day?', 'Yes, for an added fee, when the yacht is free after your booking.']],
  },
  '42-ft-sport-yacht-up-to-12-people': {
    more: 'For birthdays, anniversaries, sunset cruises and family gatherings: a sport yacht to yourselves along Dubai Marina, Palm Jumeirah, Atlantis The Palm and the Burj Al Arab, with a professional crew and refreshments on board.',
    hl: ['Dubai Marina Canal and the JBR skyline', 'Palm Jumeirah and Atlantis The Palm', 'A photo stop at the Burj Al Arab', 'Ain Dubai and Bluewaters Island'],
    exc: ['Personal expenses', 'Catering and BBQ setup', 'Live DJ and party decorations', 'Hotel transfer', 'Water sports (jet ski, donut ride, banana boat)'],
    board: ['Departure point: Dubai Marina / Jumeirah Beach Residence (JBR)', 'Indoor lounge and outdoor deck', 'Air-conditioned cabin', 'Music system with Bluetooth'],
    day: ['Bring your original passport or Emirates ID', 'Life jackets are worn as UAE law asks', 'The number of guests must not exceed the number given at booking', 'Pets are not allowed on board'],
    cancel: ['Free cancellation 24 hours or more before the trip', 'A 100% cancellation fee applies within 24 hours of the trip', 'Refunds, where due, are made within 7 working days'],
    qa: [['Can we stay longer on the day?', 'Yes, for an added fee, when the yacht is free after your booking.']],
  },
  '62-ft-yacht-up-to-20-people': {
    more: 'For birthdays, company events, family gatherings and sunset cruises: open decks for sunbathing, dining and meeting, an air-conditioned lounge, and a captain and crew who look after you.',
    exc: ['Personal expenses'],
    board: ['Air-conditioned lounge', 'Open outdoor decks', 'Kitchen on board', 'Sound system'],
    day: ['Bring your original passport or Emirates ID', 'Life jackets are worn as UAE law asks', 'The number of guests must not exceed the number given at booking', 'Pets are not allowed on board'],
    cancel: ['Free cancellation 24 hours or more before the trip', 'A 100% cancellation fee applies within 24 hours of the trip', 'Refunds, where due, are made within 7 working days'],
    qa: [['Can we stay longer on the day?', 'Yes, for an added fee, when the yacht is free after your booking.']],
  },
  '66-ft-yacht-up-to-25-people': {
    more: 'For birthdays, company events, weddings and family outings: a spacious yacht with open decks, an air-conditioned living room and a professional crew.',
    hl: ['Dubai Marina and its skyline', 'Palm Jumeirah', 'The Burj Al Arab', 'Atlantis The Palm', 'The World Islands'],
    exc: ['Personal expenses'],
    board: ['Air-conditioned living room and en-suite rooms', 'A fully equipped galley', 'Sound system', 'Wide open decks'],
    day: ['Bring your original passport or Emirates ID', 'Life jackets are worn as UAE law asks', 'The number of guests must not exceed the number given at booking', 'Pets are not allowed on board'],
    cancel: ['Free cancellation 24 hours or more before the trip', 'A 100% cancellation fee applies within 24 hours of the trip', 'Refunds, where due, are made within 7 working days'],
    qa: [['Can we stay longer on the day?', 'Yes, for an added fee, when the yacht is free after your booking.']],
  },
  '101-ft-yacht-up-to-50-people': {
    more: 'For weddings, company events, birthdays and sunset cruises: the whole yacht for your group, with a sun deck, luxury seating, a BBQ grill and a licensed captain and crew.',
    hl: ['Dubai Marina and JBR', 'Atlantis The Palm', 'Ain Dubai and Bluewaters Island', 'The Burj Al Arab'],
    exc: ['Personal expenses', 'Alcohol', 'Live BBQ catering and drinks (at extra cost)', 'Birthday and event decorations (at extra cost)', 'DJ and live entertainment (at extra cost)', 'Jet ski packages (at extra cost)'],
    board: ['Departure: Dubai Marina / Harbour', 'Kitchen, bedrooms, washrooms and lounge', 'Sound system: connect your own music', 'Barefoot on board, no high heels'],
    day: ['Every guest needs a valid Emirates ID or passport', 'Life jackets are worn as UAE law asks', 'Children are allowed under the supervision of adults', 'The number of guests must not exceed the number given at booking', 'Pets are not allowed on board'],
    cancel: ['Free cancellation 24 hours or more before the trip', 'A 100% cancellation fee applies within 24 hours of the trip', 'Refunds, where due, are made within 7 working days'],
    qa: [['Can we bring our own food and drinks?', 'Yes, outside catering is allowed with prior approval, or choose our live BBQ and catering.'], ['Can we play our own music?', 'Yes. The yacht has a sound system and you can connect your own music.'], ['Can we stay longer on the day?', 'Yes, for an added fee, when the yacht is free after your booking.']],
  },
};
/* 16 Dec 2026: THE TEXTS OF A CITY TOUR PAGE that do not depend on the chosen tour (those are in shared/city.js). The cancellation
   lines are the company's own page; the rest says how the form works. */
const CITIES = {
  'private-city-tour-by-fortuner': {
    intro: 'Dubai or Abu Dhabi in a private vehicle with your own licensed guide. Choose the city, the vehicle and the tour, and we collect your group at the door.',
    qa: [['Are attraction tickets included?', 'No. The price covers the vehicle, the guide, fuel, parking, tolls and water. Tickets are bought separately, and your guide helps you plan the time slots.'],
      ['Can we change the stops?', 'Yes. It is a private tour: skip a stop, stay longer or add a place, as long as the day stays within the hours of your tour.'],
      ['How far is Abu Dhabi from Dubai?', 'About 140 km, roughly an hour and a half each way, depending on traffic. The full-day tour counts the drive in its 8 to 10 hours.'],
      ['Can I cancel my booking?', 'Yes, free of charge up to 24 hours before the tour. Within 24 hours a 100% charge applies. Refunds, where due, are paid within 7 business days.'],
      ['Can I book an airport transfer here?', 'No, this form is for city tours. A ride to or from the airport is booked on its own page, Airport Transfer.']],
  },
  /* 22 Dec 2026 (client: the Airport Transfer page). The services, the vehicles and the prices are in shared/airport.js. */
  'airport-transfer': {
    intro: 'A private vehicle with its driver between the airport and your door. Choose the transfer, the vehicle and the date; your flight details are asked on the next page, and we confirm your booking on WhatsApp.',
    qa: [['Which flight details do you need?', 'Your flight number and the time of your flight. For an arrival we also ask where to drop you off; for a ride to the airport, where and at what time to pick you up. You fill them in on the next page, after Book now.'],
      ['What if my flight is delayed or changed?', 'Send us a message on WhatsApp with your booking reference, and we move your pickup.'],
      ['Do you go to other airports?', 'This page covers Dubai International Airport (DXB) and Abu Dhabi Airport. For Sharjah or Al Maktoum (DWC) send us a message on WhatsApp.'],
      ['Can I book a return transfer?', 'Yes. Book each way as its own transfer, or tell us about the way back under "Special requests".'],
      ['Can I cancel my booking?', 'Yes, free of charge up to 24 hours before the transfer. Within 24 hours a 100% charge applies. Refunds, where due, are paid within 7 business days.']],
  },
};
// the texts of the page, and over them the settings: types (always one or more: [name, adult, child, { vehicle: price }]), fleet
// (the product's price per vehicle), off (vehicles not offered), noTr (no transfer on this product), map (only when saved or set)
const TK = TKT ? Object.assign({}, (CRU ? CRUISES[THIS] : YA ? YACHTS[THIS] : CT ? CITIES[THIS] : TICKETS[THIS]) || {}, { types: CFG.types, fleet: CFG.fleet, off: CFG.off, noTr: CFG.noTr }, PS || (TS.PRODUCTS[THIS] || {}).map ? { map: CFG.map } : {}) : {};
const MANY = TKT && TK.types.length > 1;            // a choice is shown only when the product has two or more ticket options
/* The fleet for the Private Transfer: the twelve vehicles of the company's private tours (the "Private City Tour by ..." products).
   THE PRICE IS A STAND-IN: it is the "DXB Airport Transfer" line of each vehicle's own booking form on the live site (read
   30 Nov 2026), the only transfer price the site shows per vehicle. The company has to confirm the price of a transfer to a
   ticket venue; in WordPress the list is the transport products themselves, so a new vehicle appears here by itself. */
const FLEET = TKT ? TS.FLEET.filter((v) => TK.off.indexOf(v[0]) < 0) : TS.FLEET;   // 7 Dec 2026: the list and the pictures live in shared/tickets.js; a vehicle switched off on the product is left out
/* 5 Dec 2026 (client): each vehicle is a card with its picture = the company's own product picture of the vehicle (all twelve are
   in shared/img since 5 Dec 2026); in WordPress the card takes the picture of the transport product itself. */
const FLEETPIC = TS.PICS;
const VSHOW = 4;                                     // the first four vehicles show at once, a button opens the rest
let TYPE = 0, trOn = false, TR = -1, HL = [], trAll = false;
const typeOf = () => (TKT ? TK.types[TYPE] : null);
const PA = () => { const o = typeOf(); return o && o[1] != null ? o[1] : FL[iAdult][1]; };                       // the adult price: of the ticket type when it has one, else of the form
const PC = () => { const o = typeOf(); return o && o[2] != null ? o[2] : iChild > -1 ? FL[iChild][1] : PA(); };
// the price of a transfer: of the ticket option when it has its own, else of the product, else of the fleet list
const trPrice = (i) => { const n = FLEET[i][0], o = typeOf(), a = o && o[3] ? o[3][n] : null, b = TK.fleet ? TK.fleet[n] : null; return a != null ? a : b != null ? b : FLEET[i][1]; };
const trOf = () => (TKT && trOn && TR > -1 ? [FLEET[TR][0], trPrice(TR)] : null);
// 11 Dec 2026 (client, cruise): the shared transfer, one fixed price: per guest (adults and children) or once for the booking
let shOn = false;
const shOf = (S) => { if (!SH || !shOn) return null; const g = S.adults + S.children, pp = SH.per === 'person'; return { g, pp, p: SH.p, amount: pp ? g * SH.p : SH.p }; };
const gWords = (g) => g + (g === 1 ? ' guest' : ' guests');
/* 13 Dec 2026 (client, yacht): the guests within the limits of the yacht (one adult at least), the sum by the hours, the words.
   A duration is one of TK.types: [name, price, price, {}, hours, own price or not]. Adults and children do not change the price. */
const yaG = (S) => { const a = Math.max(1, Math.min(S.adults, Y.maxA, Y.max)), c = Y.split ? Math.max(0, Math.min(S.children, Y.maxC, Y.max - a)) : 0; return { a, c, g: a + c }; };
const yaWho = (k) => gWords(k.g) + (Y.split && k.c ? ' (' + k.a + (k.a === 1 ? ' adult, ' : ' adults, ') + k.c + (k.c === 1 ? ' child)' : ' children)') : '');
function yaCalc(S) { const k = yaG(S), o = typeOf(), tr = trOf(), ex = tr ? tr[1] : 0;
  return { amount: o[1] + ex, text: o[0] + ' · ' + yaWho(k) + (tr ? ' + private transfer (' + tr[0] + ')' : ''), time: TIMES.length ? 'departure ' + TIMES[TI] : '', noGuests: true, maxG: Y.max, label: ex ? 'Grand total' : '', parts: ex ? 'Yacht ' + A.AEDS(o[1]) + ' + private transfer ' + A.AEDS(ex) : '',
    rows: [['Duration', o[0]], ['Guests', yaWho(k)], tr ? ['Private transfer', tr[0]] : null], sum: ex ? [['Yacht', o[1]], ['Private transfer', ex]] : [], pickup: !!tr, bar: o[0] + ' · ' + gWords(k.g) + (tr ? ' · private transfer' : '') }; }
function yaWa(S, d) { const k = yaG(S), o = typeOf(), tr = trOf();
  return waLink('Hi, I would like to book the ' + NAME + '\nDate: ' + WD[d.getDay()] + ', ' + d.getDate() + ' ' + MO[d.getMonth()] + (TIMES.length ? '\nDeparture: ' + TIMES[TI] : '') + '\nDuration: ' + o[0] + ' (' + A.AEDS(o[1]) + ')\nGuests: ' + yaWho(k) + (tr ? '\nPrivate transfer: ' + tr[0] + ' (' + A.AEDS(tr[1]) + ')\nGrand total: ' + A.AEDS(A.total()) : '')); }
/* 16 Dec 2026 (client, city tour): the choice (location, vehicle, tour), and what follows from it */
const CY = CT ? CFG.cy : null; let cL = 0, cV = 0, cT = 0;
/* 22 Dec 2026 (client: the Airport Transfer page). A city product whose services carry "fly" ('arrival' or 'departure', with the
   airport in "port"; shared/airport.js) is an AIRPORT TRANSFER (AIR): the service is chosen first, then the vehicle; the words say
   transfer, not tour; the booking takes the flight kind along (air), and the checkout page asks for the flight details that
   belong to it. Nothing else of the city form changes. */
const AIR = CT && CY.tours.some((t) => t.fly), CTW = AIR ? 'transfer' : 'tour';
/* 21 Dec 2026 (client, the Dubai City Tour): a city product may carry a SHARED TOUR beside the private one (SHR: the price of an
   adult and of a child, a setting of the product). Two buttons; one of them is chosen, and only that one is counted:
   Shared Tour = adults and children at their price per person (no infants line, no vehicle);
   Private Tour = the form of the Private City Tour: a vehicle, one price for it, the guests within its seats. */
const SHR = CT ? CY.shared || null : null, SHMAX = 20; let cM = SHR ? 'shared' : 'private';
const ctSh = () => !!SHR && cM === 'shared', ctMax = () => (ctSh() ? SHMAX : ctV().max), ctMode = () => (SHR ? (ctSh() ? 'Shared Tour' : 'Private Tour') : '');
const ctV = () => CY.veh[cV], ctT = () => CY.tours[cT], ctL = () => CY.locs[cL], ctP = () => ctT().p[cV];
const ctOf = (l, v) => CY.tours.map((t, i) => i).filter((i) => CY.tours[i].loc === CY.locs[l].id && CY.tours[i].p[v] != null);   // the tours of a location that go with a vehicle
function ctTimes() { const was = TIMES[TI], last = ctT().last, ok = CY.slots.filter((x) => !last || x[0] <= last), l = ok.length ? ok : CY.slots;   // the slots of the product, up to the latest start of the tour
  TIMES = l.map((x) => x[1]); const at = TIMES.indexOf(was), nine = TIMES.indexOf('9:00 AM'); TI = at > -1 ? at : nine > -1 ? nine : 0; }
// a vehicle without a tour in this location is never left standing: the first tour that fits is taken
function ctPick(l, v, t) { cL = l; cV = v; let fit = ctOf(cL, cV); if (!fit.length) { const i = CY.veh.findIndex((x, k) => ctOf(cL, k).length); if (i > -1) { cV = i; fit = ctOf(cL, cV); } } cT = fit.indexOf(t) > -1 ? t : fit[0]; ctTimes(); }
if (CT) ctPick(Math.max(0, CY.locs.findIndex((l) => l.id === new URLSearchParams(location.search).get('loc'))), 0, 0);   /* 24 Dec 2026: a link from a place page opens the form on that location (tour.html?t=...&loc=abudhabi) */
const ctG = (S) => { const m = ctMax(), a = Math.max(1, Math.min(S.adults, m)), c = Math.max(0, Math.min(S.children, m - a)); return { a, c, g: a + c }; };
const ctWho = (k) => gWords(k.g) + ' (' + k.a + (k.a === 1 ? ' adult' : ' adults') + (k.c ? ', ' + k.c + (k.c === 1 ? ' child' : ' children') : '') + ')';
// 20 Dec 2026: rows = the lines of the summary on the checkout page, bar = the words of the bar under the page, pickup = the checkout asks for the pickup place
const ctKids = (k) => k.a + (k.a === 1 ? ' adult' : ' adults') + (k.c ? ', ' + k.c + (k.c === 1 ? ' child' : ' children') : '');
const ctSum = (k) => (ctSh() ? k.a * SHR.a + k.c * SHR.c : ctP());                   // the Shared Tour counts the guests, the Private Tour the vehicle: never both
const ctCalc = (S) => { const k = ctG(S), time = TIMES.length ? TIMES[TI] : '', mode = ctMode();
  if (ctSh()) return { amount: ctSum(k), text: 'Shared Tour · ' + ctWho(k), time, noGuests: true, maxG: SHMAX, label: '', parts: '',
    rows: [['Tour type', 'Shared Tour'], ['Duration', ctT().dur], ['Guests', ctKids(k)]], sum: [], pickup: true, bar: 'Shared Tour · ' + ctKids(k) };
  return { amount: ctP(), text: (mode ? mode + ' · ' : '') + (CY.locs.length > 1 ? ctL().n + ' · ' : '') + (CY.tours.length > 1 ? ctT().n + ' · ' : '') + ctV().n + ' · ' + ctWho(k), time, noGuests: true, maxG: ctV().max, label: '', parts: '',
    rows: [mode ? ['Tour type', mode] : null, CY.locs.length > 1 ? ['Location', ctL().n] : null, CY.tours.length > 1 ? [AIR ? 'Transfer' : 'Tour', ctT().n] : null, AIR ? null : ['Duration', ctT().dur], ['Vehicle', ctV().n + (/private/i.test(ctV().n) ? '' : ', private')], ['Guests', ctKids(k)]], sum: [], pickup: ctT().fly !== 'arrival', air: ctT().fly ? { kind: ctT().fly === 'arrival' ? 'arrival' : 'departure', port: ctT().port || 'the airport' } : null,
    bar: (CY.tours.length > 1 ? ctT().n : mode || ctT().n) + ' · ' + ctV().n + ' · ' + gWords(k.g) }; };
const ctWa = (S, d) => { const k = ctG(S), mode = ctMode(); return waLink('Hi, I would like to book the ' + NAME + (mode ? '\nTour type: ' + mode : '') + (CY.locs.length > 1 ? '\nLocation: ' + ctL().n : '') + (ctSh() ? '' : '\nVehicle: ' + ctV().n) + (CY.tours.length > 1 ? '\n' + (AIR ? 'Transfer' : 'Tour') + ': ' + ctT().n : '') + '\nDate: ' + WD[d.getDay()] + ', ' + d.getDate() + ' ' + MO[d.getMonth()] + (TIMES.length ? '\nTime: ' + TIMES[TI] : '') + '\nGuests: ' + ctWho(k) + '\nPrice: ' + A.AEDS(ctSum(k))); };
const ctPort = () => { const p = ctT().port || '', m = p.match(/\(([A-Z]{3})\)\s*$/); return m ? m[1] : p; };   // "DXB" from "Dubai International Airport (DXB)"
const ctFacts = () => AIR ? [['plane', 'Airport', esc(ctPort())], ['map-pin', 'Direction', ctT().fly === 'arrival' ? 'From the airport' : ctT().fly ? 'To the airport' : 'Door to door'], ['clock', 'On the road', esc(ctT().dur)], ['banknote', 'Price', 'Per vehicle, one way'], ['users', 'Guests', 'Up to ' + ctV().max], ['calendar-check', 'Booking', 'Confirmed on WhatsApp']] : [['clock', 'Duration', esc(ctT().dur)], ['map-pin', 'Place', esc(ctL().n)], ['car', 'Pickup', 'From your hotel'], ['banknote', 'Price', ctSh() ? 'Per person' : 'Per vehicle'], ctSh() ? ['users', 'Tour type', 'Shared Tour'] : ['users', 'Guests', 'Up to ' + ctV().max], ['compass', 'Service', esc(NAME)]];
/* ---------- the ride form (21 Dec 2026, client): what is booked, its add-ons, the sums ----------
   RQ holds the counters: m = the buggies or bikes, a = the add-ons with a counter, s = the desert safari packages. rPick = the
   Private Pickup, rSaf = the Desert Safari switch (off: its packages are out of the booking). Two amounts, kept apart as on the
   safari form: what is booked (main) and the add-ons (add); the grand total is their sum. A booking needs one buggy or bike. */
const rW = (n, one, many) => n + ' ' + (n === 1 ? one : many);
const RSAF = RD && RD.safari ? RDS.safaris.map(bySlug).filter(Boolean).map((t) => { const car = t.unit === 'per car' || /private 4x4|per car/i.test((((A.FORMS[t.slug] || {}).l || [])[0] || [''])[0]); return { t, car, v: car ? t.price : A.pAdult(t), max: car ? 5 : 20 }; }) : [];
const RQ = RD ? { m: RD.main.map(() => 0), a: RD.add.map(() => 0), s: RSAF.map(() => 0) } : null; let rPick = false, rSaf = false;
const rdList = (k) => (k === 'm' ? RD.main : k === 'a' ? RD.add : RSAF);
const rdName = (o) => o.n + (o.note && /zone/i.test(o.note) && !/zone/i.test(o.n) ? ' (' + o.note.replace(/^.*·\s*/, '') + ')' : '');   // "Quad Bike (Inside Zone)" in the words of the booking
function rdSum() { const m = [], x = [], sf = [], sum = (l) => l.reduce((n, r) => n + r[1], 0);
  RD.main.forEach((o, i) => { if (RQ.m[i]) m.push([RQ.m[i] + ' × ' + o.n, RQ.m[i] * o.v]); });
  RD.add.forEach((o, i) => { if (RQ.a[i]) x.push([RQ.a[i] + ' × ' + rdName(o), RQ.a[i] * o.v]); });
  if (rSaf) RSAF.forEach((p, i) => { if (RQ.s[i]) sf.push([p.t.name + ', ' + (p.car ? rW(RQ.s[i], 'car', 'cars') : rW(RQ.s[i], 'guest', 'guests')), RQ.s[i] * p.v]); });
  const pk = rPick && RD.pickup ? [['Private Pickup', RD.pickup]] : [], all = x.concat(pk, sf);
  return { m, x, pk, sf, all, main: sum(m), add: sum(all) }; }
function rdCalc() { const k = rdSum(), names = (l) => l.map((r) => r[0]).join(', ');
  return { amount: k.main + k.add, text: k.m.concat(k.all).map((r) => r[0]).join(' + ') || 'Nothing chosen yet', time: TIMES.length ? TIMES[TI] : '', noGuests: true, hold: !k.main, label: k.add ? 'Grand total' : '', parts: k.add ? RD.label + ' ' + A.AEDS(k.main) + ' + add-ons ' + A.AEDS(k.add) : '',
    rows: [k.m.length ? [RD.label, names(k.m)] : null, k.x.length ? ['Add-ons', names(k.x)] : null, k.pk.length ? ['Private Pickup', 'Yes'] : null, k.sf.length ? ['Desert Safari', names(k.sf)] : null],
    sum: k.add ? [[RD.label, k.main], ['Add-ons', k.add]] : [], pickup: !!(k.pk.length || k.sf.length), bar: k.m.length ? names(k.m.concat(k.all)) : 'Choose your ' + RD.per }; }
function rdWa(S, d) { const k = rdSum(), line = (r) => r[0] + ' = ' + A.AEDS(r[1]);
  return waLink('Hi, I would like to book the ' + NAME + '\nDate: ' + WD[d.getDay()] + ', ' + d.getDate() + ' ' + MO[d.getMonth()] + (TIMES.length ? '\nTime: ' + TIMES[TI] : '') + (k.m.length ? '\n' + k.m.map(line).join('\n') : '') + (k.all.length ? '\nAdd-ons: ' + k.all.map(line).join(', ') + '\nGrand total: ' + A.AEDS(k.main + k.add) : k.main ? '\nTotal: ' + A.AEDS(k.main) : '')); }
// the place for the map: the product's own, else its name without the word "Tickets" (Google finds the venues by their names)
// 15 Dec 2026: a yacht whose departure point is not known (no place in its settings) shows no map and no "Google Maps" tab
const MAP = CT || (YA && !((TK.map || {}).q || (TK.map || {}).name)) ? null : TKT ? TK.map || { q: T.name.replace(/\s+tickets?\b/ig, '').replace(/\s+/g, ' ').trim() + ', ' + T.place, name: T.name.replace(/\s+tickets?\b/ig, '').trim(), addr: T.place } : null;
if (!RICH) {
  const own = PG.big || (T.img ? T.img.replace(/^shared\//, '') : null), dubai = T.place === 'Dubai', n = T.name;
  const pool = T.cat === 'safari' && dubai ? [['img/v8-hero-desert.jpg', 'The red dunes outside Dubai'], ['img/tour-safari-2.jpg', 'Off-road in a 4x4']].concat(/morning|sunrise/i.test(n) ? [] : [['img/v8-film-sunset.jpg', 'Sunset in the desert']])
    : T.cat === 'cruise' && dubai && /dhow|dinner cruise/i.test(n) ? [['img/v8-hero-dhow.jpg', 'A lit dhow at night']].concat(/marina/i.test(n) ? [['img/v8-film-marina.jpg', 'Dubai Marina at night']] : [])
    : T.cat === 'private' && T.place === 'Abu Dhabi' ? [['img/aet-o-abu-dhabi-city-tour.jpg', 'Abu Dhabi']]
    : (T.cat === 'private' || T.cat === 'visa') && dubai ? [['img/v8-hero-dubai.jpg', 'Downtown Dubai and Burj Khalifa']] : [];
  if (CT && T.cat !== 'transfer') pool.push(['img/aet-o-abu-dhabi-city-tour.jpg', 'Abu Dhabi']);
  if (T.cat === 'transfer') pool.push(['img/v8-hero-dubai.jpg', 'Downtown Dubai and Burj Khalifa']);
  GALLERY = (own ? [[own, n]] : []).concat(pool.filter((p) => p[0] !== own));
  const dur = PG.dur || (T.dur ? T.dur.replace(/ h$/, ' hours').replace(/^1 hours$/, '1 hour').replace(/ min$/, ' minutes') : '');
  FACTS = [dur ? ['clock', 'Duration', dur] : null, ['map-pin', 'Place', T.place], T.pickup ? ['car', 'Pickup', 'From your hotel'] : null,
    ['banknote', 'Price', { 'per person': 'Per person', 'per vehicle': 'Per vehicle', 'per hour': 'Per hour', 'per car': 'Per car, up to 6' }[T.unit] || T.unit],
    ['calendar-check', 'Booking', 'Confirmed on WhatsApp'], ['compass', 'Kind', A.CATN[T.cat] || 'Tour'], ['star', 'Rated on our site', T.rating + ' out of 5'], ['message-circle', 'Help', 'WhatsApp, 24/7']].filter(Boolean).slice(0, 6);   // six boxes: two full rows on a phone and on a wide screen
  HIGHLIGHTS = []; INCLUDED = PG.inc || []; EXCLUDED = PG.exc || []; ADDONS = []; KNOW = []; GUIDE = [];
  QA = A.FAQS;                                       // the four questions of the home page: they hold for every booking
  if (RD) {                                          // the ride form (21 Dec 2026): the three facts the client marked; the pickup and the safari evening are add-ons now
    FACTS = [['map-pin', 'Place', T.place], ['car', 'Pickup', RD.pickup ? 'Optional, ' + money(RD.pickup) : 'Not included'], ['banknote', 'Price', 'Per ' + RD.per], ['calendar-check', 'Booking', 'Confirmed on WhatsApp'], ['compass', 'Kind', esc(RD.kind)], ['star', 'Rated on our site', T.rating + ' out of 5']];
    INCLUDED = (PG.inc || []).filter((x) => RD.keep.test(x)); EXCLUDED = (RD.out || []).concat(PG.exc || []); KNOW = RD.know || [];   // 22 Dec 2026 (client): the safety cards, as on the Desert Safari page
    QA = [['How is the price counted?', 'Per ' + RD.per + ', not per person. Choose how many you need of each one: its price stands beside it, and the form adds them up.'],
      RD.pickup ? ['Is hotel pickup included?', 'No, it is optional. You can add the Private Pickup for ' + A.AEDS(RD.pickup) + ' when you book.'] : null,
      RD.safari ? ['Can I add a desert safari?', 'Yes. Switch on Desert Safari in the booking form and choose a package. Its price goes into your total only when you choose one.'] : null].filter(Boolean).concat(A.FAQS);
    RD.main.forEach((o) => { if (o.img && !GALLERY.some((g) => g[0] === o.img)) GALLERY.push([o.img, o.n.replace(/ · .*$/, '')]); }); }
  if (TKT) {                                         // the tickets form (4 Dec 2026): the four facts the client marked, and the six parts of the page
    FACTS = [['zap', 'Booking', 'Instant Confirmation'], ['map-pin', 'Place', T.place], ['banknote', 'Price', 'Per person'], ['globe', 'Language', 'English'], ['smartphone', 'Ticket', 'Mobile Voucher with QR Code'], ['ban', 'Cancellation', 'Non-refundable']];
    // the cruise (11 Dec 2026, client): the boarding time where the voucher stood, and the free cancellation, in his own words
    if (CRU) { FACTS[4] = BOARD ? ['clock', 'Boarding time', BOARD] : ['clock', 'Duration', dur]; FACTS[5] = ['calendar-check', 'Cancellation', 'Free up to 24 hours before']; }
    HL = TK.hl || (PG.k === 'h' ? PG.inc || [] : []); INCLUDED = TK.inc || (PG.k === 'h' ? [] : PG.inc || []); EXCLUDED = TK.exc || PG.exc || []; KNOW = TK.know || []; if (TK.qa) QA = TK.qa;
    // the yacht (13 Dec 2026, client): four facts from the product's settings (guests, feet, location, hourly price), then the two he kept
    if (YA) { const cancel = TK.cancel || [], price = TK.types.slice(0, 3).map((o) => o[0] + ' ' + A.AEDS(o[1])).join(', ');
      FACTS = [['users', 'Capacity', 'Up to ' + gWords(Y.max)], ['ruler', 'Yacht size', Y.ft + ' feet'], ['map-pin', 'Location', esc(Y.loc)], ['banknote', 'Price', money(Y.rate, '', ' per hour')], ['calendar-check', 'Booking', 'Confirmed on WhatsApp'], ['star', 'Rated on our site', T.rating + ' out of 5']];
      EXCLUDED = EXCLUDED.map((x) => (x === 'Hotel transfer' && !TK.noTr ? x + ' (a Private Transfer can be added when you book)' : x));
      KNOW = [['sailboat', 'The yacht', [Y.ft + ' feet, up to ' + gWords(Y.max)].concat(TK.board || [])], ['info', 'On the day', TK.day || []], ['calendar-check', 'Cancellation', cancel]].filter((k) => k[2].length);
      QA = [['How many guests can the yacht take?', 'Up to ' + gWords(Y.max) + (Y.split ? ', adults and children together' : '') + '. The booking form does not let you choose more.'],
        ['How is the price counted?', 'The price is for the whole yacht and follows the hours you book: ' + price + (TK.types.length > 3 ? ', and so on' : '') + '. The number of adults and children does not change it.']]
        .concat(TIMES.length > 1 ? [['What time can we leave?', 'You choose the departure time together with the date when you book: from ' + TIMES[0] + ' to ' + TIMES[TIMES.length - 1] + '.']] : [],
          TK.noTr ? [] : [['Is hotel transfer included?', 'It is not in the price. You can add a Private Transfer when you book, and its price goes into your grand total.']],
          cancel.length ? [['Can I cancel my booking?', cancel.slice(0, 2).join('. ') + '.']] : [], TK.qa || []); }
    if (CT) { FACTS = ctFacts(); INCLUDED = ctT().inc; EXCLUDED = ctT().exc; KNOW = [['info', 'x', ['x']]]; HL = [];   // the parts are drawn by ctPage below, for the chosen tour
      QA = [['Is the price per person or per vehicle?', SHR ? 'That is your choice. Shared Tour: ' + A.AEDS(SHR.a) + ' per adult and ' + A.AEDS(SHR.c) + ' per child. Private Tour: one price for the vehicle, whether you are two guests or the vehicle is full. Only the one you choose is counted.' : 'Per vehicle. One price for your whole group, whether you are two guests or the vehicle is full.'],
        ['How many guests can join?', (SHR ? 'On the Shared Tour every guest books a seat. On the Private Tour: ' : '') + CY.veh.map((v) => 'The ' + esc(v.n) + ' takes up to ' + v.max + ' guests').join('. ') + '. Adults and children count together. For a larger group send us a message on WhatsApp.']].concat(TK.qa || []); }
    if (CRU) { const cancel = TK.cancel || 'Free cancellation up to 24 hours before the booking', anyTr = !!SH || !TK.noTr;
      KNOW = [['clock', 'Boarding', (BOARD ? ['Boarding time: ' + BOARD] : []).concat(TK.board || [])], ['calendar-check', 'Cancellation', [cancel, 'Tell us on WhatsApp and we cancel or move the booking']], TK.deck ? ['sailboat', 'On board', TK.deck] : null].filter((k) => k && k[2].length);
      QA = (BOARD ? [['What time is boarding?', 'Boarding is at ' + BOARD + '. You choose the date when you book; there is no time slot to pick.']] : []).concat([['Can I cancel my booking?', 'Yes. ' + cancel + '.']],
        anyTr ? [['Is hotel transfer included?', 'It is not in the cruise price. You can add a ' + (SH ? 'Shared Transfer' + (TK.noTr ? '' : ' or a Private Transfer') : 'Private Transfer') + ' when you book, and its price goes into your grand total.']] : [], TK.qa || []); } }
  const same = (T.cat === 'visa' ? TOURS : A.ORDER).filter((t) => (T.cat === 'transfer' ? /^private-city-tour|^dubai-city-tour$/.test(t.slug) : t.cat === T.cat) && t.slug !== THIS), near = (t) => (t.img ? 0 : 2) + (t.place === T.place ? 0 : 1);
  ALSO = same.slice().sort((a, b) => near(a) - near(b)).slice(0, 4).map((t) => t.slug);
}
const LABELS = { bestseller: ['Bestseller', 'thumbs-up'], recommended: ['Recommended', 'badge-check'], fresh: ['New', 'sparkles'] };
const CINC = TKT ? PG.inc || [] : INCLUDED;          // the short list inside the booking card stays as it was on a ticket page

/* ---------- pictures: one large + four small on a wide screen, a strip to swipe on a phone; a tap opens the picture large ---------- */
const track = $('#galTrack'), gDots = $('#galDots'), NOPIC = !GALLERY.length;
if (NOPIC) { $('#gal').classList.add('tgal--none'); $('#gal').insertAdjacentHTML('beforeend', '<div class="tgal__none">' + ICO(A.CATICO[T.cat] || 'compass') + '<small>' + esc(A.CATN[T.cat] || 'Tour') + ' · ' + esc(T.place) + '</small><b>' + esc(NAME) + '</b></div>'); }
if (GALLERY.length < 2) $('#gal').classList.add('tgal--one');
if (!RICH && !NOPIC) $('#gal').classList.add('tgal--sq');            // the tour's own photo is a square: keep its upper part in the wide frame
track.innerHTML = GALLERY.map(([src, cap], i) => '<button class="tgal__it" type="button" data-g="' + i + '" aria-label="Photo ' + (i + 1) + ' of ' + GALLERY.length + ': ' + esc(cap) + '"><img src="' + P(src) + '" alt="' + esc(cap) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' draggable="false"></button>').join('');
gDots.innerHTML = GALLERY.map(() => '<i></i>').join('');
$('#galAllW').textContent = 'All ' + GALLERY.length + ' photos';
const dotEls = $$('i', gDots); let gNow = 0;
function galSync() { gNow = Math.max(0, Math.min(GALLERY.length - 1, Math.round(track.scrollLeft / Math.max(1, track.clientWidth)))); dotEls.forEach((d, k) => d.classList.toggle('is-on', k === gNow)); $('#galNow').textContent = (gNow + 1) + ' / ' + GALLERY.length; }
track.addEventListener('scroll', galSync, { passive: true }); addEventListener('resize', galSync); galSync();
const galGo = (i) => track.scrollTo({ left: ((i + GALLERY.length) % GALLERY.length) * track.clientWidth, behavior: RM ? 'instant' : 'smooth' });
$('#galPrev').addEventListener('click', () => galGo(gNow - 1)); $('#galNext').addEventListener('click', () => galGo(gNow + 1));
const lb = $('#lb'), lbImg = $('#lbImg'); let lbi = 0, lbLast = null;
function lbShow(i) { lbi = (i + GALLERY.length) % GALLERY.length; lbImg.src = P(GALLERY[lbi][0]); lbImg.alt = GALLERY[lbi][1]; $('#lbCap').textContent = GALLERY[lbi][1]; $('#lbCount').textContent = (lbi + 1) + ' / ' + GALLERY.length; }
function lbOpen(i) { lbLast = document.activeElement; lbShow(i); lb.hidden = false; document.body.classList.add('lb-open'); document.body.style.overflow = 'hidden'; requestAnimationFrame(() => lb.classList.add('is-on')); $('#lbClose').focus(); }
function lbClose() { if (lb.hidden) return; lb.classList.remove('is-on'); document.body.classList.remove('lb-open'); document.body.style.overflow = ''; setTimeout(() => { lb.hidden = true; }, RM ? 0 : 250); if (lbLast && lbLast.focus) lbLast.focus(); }
track.addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (b) lbOpen(+b.dataset.g); });
$('#galAll').addEventListener('click', () => { if (!NOPIC) lbOpen(gNow); });
$('#lbClose').addEventListener('click', lbClose); $('#lbPrev').addEventListener('click', () => lbShow(lbi - 1)); $('#lbNext').addEventListener('click', () => lbShow(lbi + 1));
lb.addEventListener('click', (e) => { if (e.target === lb || e.target.id === 'lbStage') lbClose(); });
(function swipe() { const st = $('#lbStage'); let x0 = null;
  st.addEventListener('pointerdown', (e) => { if (!e.target.closest('button')) x0 = e.clientX; });
  st.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 44) lbShow(lbi + (dx < 0 ? 1 : -1)); });
  st.addEventListener('pointercancel', () => { x0 = null; }); })();

/* ---------- name, labels, facts ---------- */
$('#tName').textContent = NAME; $('#crumbName').textContent = NAME; document.title = NAME + ' · Al Emirates Tours · tour page concept';
$('#crumbCat').textContent = KIND[0]; $('#crumbCat').href = A.catPage(T.cat === 'transfer' ? 'all' : A.inFilter(T, 'yacht') ? 'yacht' : T.cat); $('#rowUnit').textContent = 'from, ' + T.unit;
$('#tLabels').innerHTML = T.labels.map((k) => '<span class="lab lab--' + k + '">' + ICO(LABELS[k][1]) + LABELS[k][0] + '</span>').join('') + (T.save ? '<span class="lab lab--save">' + ICO('badge-percent') + 'Save ' + T.save + '%</span>' : '') + '<span class="lab lab--place">' + ICO('map-pin') + esc(CT ? CY.locs.map((l) => l.n).join(' and ') : T.place) + '</span>';
$('#tFacts').innerHTML = FACTS.map(([ic, s, b]) => '<li class="tfact"><i class="ic">' + ICO(ic) + '</i><span><small>' + s + '</small><b>' + b + '</b></span></li>').join('');
const FROM = RD ? Math.min.apply(null, RD.main.map((o) => o.v)) : CT ? (SHR ? Math.min(SHR.a, SHR.c) : Math.min.apply(null, CY.tours[0].p.filter((x) => x != null))) : YA ? Y.rate : PS ? Math.min.apply(null, TK.types.map((o) => o[1])) : T.price;   // a yacht: its hourly price   // saved product settings: "from" = the cheapest ticket option
$('#rowPrice').innerHTML = money(FROM); $('#rowOld').innerHTML = T.old && !PS ? money(T.old) : '';
$('#buySave').innerHTML = T.save ? '<span class="lab lab--save">' + ICO('badge-percent') + 'Save ' + T.save + '%</span>' : '';
$('#tHl').innerHTML = HIGHLIGHTS.map((x) => '<li>' + ICO('circle-check') + '<span>' + esc(x) + '</span></li>').join(''); $('#tHl').hidden = !HIGHLIGHTS.length;
if (!RICH) { $('#aboutEb').textContent = AIR ? 'Private transfer' : A.CATN[T.cat] || 'Tour'; $('#aboutH').innerHTML = esc(NAME) + ', <span class="soft">from ' + money(FROM) + '.</span>';
  $('#aboutLede').textContent = (CT && TK.intro) || PG.intro || (NAME + ' with Al Emirates Tours. Reserve in a minute, get your confirmation on WhatsApp.'); }
$('#tShare').addEventListener('click', async () => { const url = location.href.split('#')[0];
  try { if (navigator.share) { await navigator.share({ title: NAME + ' · Al Emirates Tours', url }); return; } await navigator.clipboard.writeText(url); toast('Link copied. Paste it to share this tour.'); } catch (e) { if (e && e.name !== 'AbortError') toast('Copy the address of this page to share the tour.'); } });

/* ---------- the booking card (28 Nov 2026, in the shape of the form the client likes): package, quad bike switch, what is in
   the package, date, guests, the sum. "Book now" opens the reserve panel of the home page with the same choices ---------- */
A.pick(THIS);
let sel = THIS;                                    // the package chosen in the card
const buy = $('#buy'), buyPkgs = $('#buyPkgs'), buyDate = $('#buyDate');
buyDate.min = A.iso(A.addDays(0));
if (!HASPK) { buyPkgs.hidden = true; $('#buyTitle').textContent = { safari: 'Book your safari', cruise: 'Book your cruise', tickets: 'Book your tickets', private: 'Book your tour', visa: 'Apply for this visa' }[T.cat] || 'Book this tour';
  $('#kidsAge').hidden = true; $('#buyIncBox').hidden = !CINC.length; $('#buyIncBox').classList.add('binc--one'); $('#buyIncLabel').textContent = PG.k === 'h' ? 'Highlights' : 'What\'s included';
  $('#buyNote').textContent = CRU ? 'No payment now · free cancellation up to 24 hours before' : 'No payment now · confirmation on WhatsApp' + (T.pickup ? ' · pickup included' : '');
  // "pay on arrival" is the company's line for its safaris, cruises and tours with a driver; tickets and visas only say "Book now"
  if (T.cat === 'tickets' || T.cat === 'visa') $('#buyGo').textContent = 'Book now';
  if (RD) { $('#buyTitle').textContent = RD.title; $('#buyNote').textContent = 'No payment now · confirmation on WhatsApp' + (RD.pickup ? ' · pickup optional' : ''); } }
if (FM && FM.none) {                                                                  // no booking form on the live page: ask on WhatsApp
  ['buyGuests', 'buyTotalRow', 'buyGo'].forEach((id) => { $('#' + id).hidden = true; }); $('.bdate', buy).hidden = true;
  $('#buyAsk').hidden = false; $('#buyAsk').innerHTML = '<b>From ' + money(T.price) + ' ' + esc(T.unit) + '</b><span>This one is arranged by message. Tell us your dates and we answer with the details and the price.</span>';
  $('#buyWa').classList.remove('btn--wa'); $('#buyWa').classList.add('btn--green'); $('#buyNote').textContent = 'A person answers on WhatsApp, 24/7';
} else if (FM) {
  $('#buyGuests').hidden = !GUESTS && !YA && !CT;
  if (GUESTS) { const hc = iChild > -1 ? hint(FL[iChild][0]) : ''; $('#kidsAge').hidden = !hc; $('#kidsAge').textContent = hc.replace(/ ?years/, ''); }
  if (TIMES.length) { $('#buyTimes').hidden = TKT && TIMES.length > 1;   // on a ticket page the time slots stand in the calendar
     $('#buyTimesLabel').textContent = TIMES.length > 1 ? 'Choose a time' : YA ? 'Departure time' : T.cat === 'safari' && !RD ? 'Pickup time' : 'Time'; }
  A.setCalc(THIS, (S) => { if (YA) return yaCalc(S); if (CT) return ctCalc(S); if (RD) return rdCalc(); const parts = []; let sum = 0;
    if (GUESTS) { sum += S.adults * PA() + S.children * PC(); if (S.adults) parts.push(S.adults + (S.adults === 1 ? ' adult' : ' adults')); if (S.children) parts.push(S.children + (S.children === 1 ? ' child' : ' children')); }
    OTHER.forEach((i) => { if (LQ[i]) { sum += LQ[i] * FL[i][1]; parts.push(LQ[i] + ' × ' + short(FL[i][0])); } });
    FX.forEach((x, i) => { if (XQ[i]) { sum += XQ[i] * x[1]; parts.push(XQ[i] + ' × ' + x[0]); } });
    const ty = typeOf(), tr = trOf();                                                  // tickets: the type in the words, the private transfer in the sum
    const sh = shOf(S), ex = tr ? tr[1] : sh ? sh.amount : 0;                          // one transfer at a time: private (a vehicle) or shared (a fixed price)
    return { amount: sum + ex, text: (MANY ? ty[0] + (CRU ? ': ' : ' ticket: ') : '') + (parts.join(' + ') || 'Nothing chosen yet') + (tr ? ' + private transfer (' + tr[0] + ')' : sh ? ' + shared transfer' : ''), time: TIMES.length ? TIMES[TI] : BOARD ? 'boarding ' + BOARD : '', noGuests: !GUESTS, adults0: GUESTS && OTHER.some((i) => FL[i][1] > 0),
      label: ex ? 'Grand total' : '', parts: ex ? (CRU ? 'Cruise ' : 'Tickets ') + A.AEDS(sum) + (tr ? ' + private transfer ' : ' + shared transfer ') + A.AEDS(ex) : '',
      // 20 Dec 2026: the lines for the checkout page and the bar. A pickup place is asked for a safari, a cruise, a private tour, and wherever a transfer is in the booking
      rows: [MANY ? [CRU ? 'Package' : 'Ticket type', ty[0]] : null, parts.length ? [GUESTS && !OTHER.some((i) => LQ[i]) && !XQ.some(Boolean) ? 'Guests' : 'Your choice', parts.join(', ')] : null, tr ? ['Private transfer', tr[0]] : sh ? ['Shared transfer', sh.pp ? gWords(sh.g) + ' × ' + A.AEDS(sh.p) : 'One price for the booking'] : null],
      sum: ex ? [[CRU ? 'Cruise' : 'Tickets', sum], [tr ? 'Private transfer' : 'Shared transfer', ex]] : [], pickup: !!(tr || sh) || (T.cat !== 'tickets' && T.cat !== 'visa' && T.cat !== 'cruise'),
      bar: (MANY ? ty[0] + ' · ' : '') + (parts.join(', ') || 'Nothing chosen yet') + (tr ? ' · private transfer' : sh ? ' · shared transfer' : '') }; });
}
/* ---------- the package card (1 Dec 2026, client): the sum with its lines, and the add-ons ----------
   One count for both packages, handed to the engine, so the reserve panel and the bar under the page show the same sum.
   Standard: adults and children at the price per person. Private: AED 650 per car of six guests (7 to 12 guests two cars, and so on).
   Add-ons count only while the switch is on; switching it off takes them out of the booking. */
const people = (n, one, many) => n + ' ' + (n === 1 ? one : many);
function pkSum(S, t) { const g = S.adults + S.children, car = t.unit === 'per car', n = Math.max(1, Math.ceil(g / A.CAR)), rows = [], who = [];
  if (car) { rows.push([people(g, 'guest', 'guests') + ' · ' + people(n, 'private car', 'private cars') + ' × ' + AED(t.price), n * t.price]); who.push(people(g, 'guest', 'guests') + ' (' + people(S.adults, 'adult', 'adults') + (S.children ? ', ' + people(S.children, 'child', 'children') : '') + '), ' + people(n, 'private car', 'private cars')); }
  else { const pa = A.pAdult(t), pc = A.pChild(t); rows.push([people(S.adults, 'adult', 'adults') + ' × ' + AED(pa), S.adults * pa]); who.push(people(S.adults, 'adult', 'adults'));
    if (S.children) { rows.push([people(S.children, 'child', 'children') + ' × ' + AED(pc), S.children * pc]); who.push(people(S.children, 'child', 'children')); } }
  // 3 Dec 2026 (client): two amounts, kept apart: the price of the tour (rows) and the add-ons (xr); the grand total is their sum
  const xs = [], xr = []; if (xOn) ADDX.forEach((a, i) => { if (XA[i]) { xr.push([XA[i] + ' × ' + a.n, XA[i] * a.v]); xs.push(XA[i] + ' × ' + xName(a)); } });
  const sum = (l) => l.reduce((s, r) => s + r[1], 0), tp = sum(rows), ap = sum(xr);
  return { rows, xr, xs, car, n, g, who: who.join(' + '), tour: tp, add: ap, amount: tp + ap }; }
const xCard = (a, i) => '<div class="bx" data-xcard="' + i + '"><span class="bx__ph"><img src="' + P(a.img) + '" alt="' + esc(a.alt) + '" width="600" height="400" loading="lazy"></span><b class="bx__n">' + esc(a.n) + '</b><span class="bx__p">' + money(a.v) + '</span><span class="bx__tag">' + xTag(a) + '</span>'
  + '<span class="ctl bx__ctl"><button type="button" data-xa="' + i + '" data-by="-1" aria-label="Fewer: ' + esc(a.n) + '">' + ICO('minus') + '</button><b data-xn="' + i + '" aria-live="polite">0</b><button type="button" class="plus" data-xa="' + i + '" data-by="1" aria-label="More: ' + esc(a.n) + '">' + ICO('plus') + '</button></span></div>';
function xSync() { $$('[data-xcard]').forEach((c) => { const i = +c.dataset.xcard, q = xOn ? XA[i] : 0; c.classList.toggle('is-on', q > 0); $('[data-xn]', c).textContent = q; $('[data-by="-1"]', c).disabled = q < 1; $('[data-by="1"]', c).disabled = q >= ADDX[i].max; }); }
if (HASPK) {
  $('#buyAdd').hidden = false; $('#buyXs').innerHTML = ADDX.map(xCard).join(''); $('#buy').classList.add('tbuy--pk');
  A.setCalc(PKGS_SLUGS(), (S, t) => { const k = pkSum(S, t); return { amount: k.amount, text: [k.who].concat(k.xs).join(' + '), time: '', pay: PAY,
    rows: [['Guests', k.who], k.xs.length ? ['Add-ons', k.xs.join(', ')] : null], sum: k.add ? [['Tour price', k.tour], ['Add-ons', k.add]] : [], pickup: true, bar: k.who + (k.xs.length ? ' · ' + k.xs.join(', ') : ''), label: k.add ? 'Grand total' : 'Total', parts: k.add ? 'Tour price ' + A.AEDS(k.tour) + ' + add-ons ' + A.AEDS(k.add) : '' }; });
  // the way of paying, and Confirm Booking: WhatsApp opens the chat with the whole booking; the two others go on to the
  // checkout page (20 Dec 2026: name, contact number, WhatsApp number, pickup place), which ends on its Thank You page
  $('#buyPay').hidden = false; $('#buyWa').hidden = true; $('#buyGo').removeAttribute('data-book'); $('#buyGo').textContent = 'Confirm Booking';
  $('#buyPayList').innerHTML = PAYS.map(([k, ic, h, p]) => '<button type="button" class="popt popt--' + k + '" role="radio" data-pay="' + k + '"><span class="popt__ic">' + ICO(ic) + '</span><span class="popt__t"><b>' + h + '</b><small>' + p + '</small></span><i class="popt__k">' + ICO('check') + '</i></button>').join('');
  $('#buyPayList').addEventListener('click', (e) => { const b = e.target.closest('[data-pay]'); if (!b) return; PAY = b.dataset.pay; A.set({}); });
  $('#buyGo').addEventListener('click', () => A.book());
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-xa]'); if (!b || !HASPK) return; const i = +b.dataset.xa, v = (xOn ? XA[i] : 0) + (+b.dataset.by); if (v < 0 || v > ADDX[i].max) return;
  if (!xOn) { xOn = true; XA.fill(0); } XA[i] = v; A.set({});                           // a card of the page section may add before the switch of the booking card is on
  if (b.closest('#addons')) toast(v ? v + ' × ' + ADDX[i].n + ' in your booking: ' + AED(A.total()) + ' total.' : ADDX[i].n + ' removed from your booking.');
  const f = $('[data-xa="' + i + '"][data-by="' + b.dataset.by + '"]', b.closest('.bxs')); if (f && !f.disabled) f.focus({ preventScroll: true }); });
$('#buyAddon').addEventListener('change', (e) => { xOn = e.target.checked; if (!xOn) XA.fill(0); A.set({}); });
/* ---------- the ride form (21 Dec 2026, client): the rows with their counters, the Private Pickup, the Desert Safari ----------
   A row: the picture (a drawn tile until the company sends one), the name, the price for one and what it is for, the counter.
   The rows are drawn again at every change, so the prices follow the currency; the tapped button keeps the focus. */
const rqRow = (key, i, o, q, small) => { const sub = 'per ' + (o.seats ? 'buggy' : 'bike') + (o.seats ? ' · ' + rW(o.seats, 'seat', 'seats') : '') + (o.note ? ' · ' + o.note : ''), id = key + ':' + i;
  return '<div class="rq' + (small ? ' rq--s' : '') + (q ? ' is-on' : '') + '"><span class="rq__ph">' + (o.img ? '<img src="' + P(o.img) + '" alt="' + esc(o.alt || '') + '" width="400" height="300">' : ICO('image')) + '</span><span class="rq__b"><b>' + esc(o.n) + '</b><span class="rq__f"><small><em>' + AED(o.v) + '</em>' + esc(sub) + '</small>'
    + '<span class="ctl"><button type="button" data-rq="' + id + '" data-by="-1" aria-label="Fewer: ' + esc(o.n) + '"' + (q ? '' : ' disabled') + '>' + ICO('minus') + '</button><b aria-live="polite">' + q + '</b><button type="button" class="plus" data-rq="' + id + '" data-by="1" aria-label="More: ' + esc(o.n) + '"' + (q >= o.max ? ' disabled' : '') + '>' + ICO('plus') + '</button></span></span></span></div>'; };
const rqSaf = (p, i) => { const q = RQ.s[i], n = p.t.name, id = 's:' + i, what = p.car ? 'cars' : 'guests';
  return '<div class="rq rq--n' + (q ? ' is-on' : '') + '"><span class="rq__b"><b>' + esc(n) + '</b><span class="rq__f"><small><em>' + AED(p.v) + '</em>' + (p.car ? 'per car, up to ' + A.CAR + ' guests' : 'per person') + '</small>'
    + '<span class="ctl"><button type="button" data-rq="' + id + '" data-by="-1" aria-label="Fewer ' + what + ': ' + esc(n) + '"' + (q ? '' : ' disabled') + '>' + ICO('minus') + '</button><b aria-live="polite">' + q + '</b><button type="button" class="plus" data-rq="' + id + '" data-by="1" aria-label="More ' + what + ': ' + esc(n) + '"' + (q >= p.max ? ' disabled' : '') + '>' + ICO('plus') + '</button></span></span></span></div>'; };
function rdDraw() { const k = rdSum(), other = A.cur !== 'AED', names = (l) => l.map((r) => r[0]).join(', ');
  $('#rideL').textContent = RD.label; $('#rideN').textContent = 'price per ' + RD.per;
  $('#rideMain').innerHTML = RD.main.map((o, i) => rqRow('m', i, o, RQ.m[i], false)).join('');
  $('#rideAdds').innerHTML = RD.add.map((o, i) => rqRow('a', i, o, RQ.a[i], true)).join(''); $('#rideAdds').hidden = !RD.add.length;
  $('#ridePickSwitch').hidden = !RD.pickup; $('#ridePickOn').checked = rPick; $('#ridePickSub').innerHTML = rPick ? '<em>In your booking · ' + AED(RD.pickup) + '</em>' : 'Optional · ' + AED(RD.pickup || 0);
  $('#rideSafSwitch').hidden = !RSAF.length; $('#rideSafOn').checked = rSaf; $('#rideSafSwitch').classList.toggle('is-open', rSaf); $('#rideSafs').hidden = !rSaf || !RSAF.length;
  $('#rideSafSub').innerHTML = k.sf.length ? '<em>' + esc(names(k.sf)) + '</em>' : RSAF.length ? 'Optional · ' + RSAF.length + ' packages, from ' + AED(Math.min.apply(null, RSAF.map((p) => p.v))) : '';
  $('#rideSafs').innerHTML = rSaf ? RSAF.map(rqSaf).join('') : '';
  // first the price of what is booked alone; the box with the add-ons and the grand total comes once an add-on is chosen
  $('#buyTotalLabel').textContent = k.m.length ? k.m.map((r) => r[0]).join(' + ') + (other ? ' · you pay ' + A.AEDS(k.main) : '') : 'Choose your ' + RD.per;
  $('#buyTotal').textContent = AED(k.main); $('#buyGo').disabled = !k.main;
  $('#buyGrand').hidden = !k.add; if (k.add) { $('#gTourL').textContent = RD.label; $('#gTour').textContent = AED(k.main); $('#gAddL').textContent = 'Add-ons'; $('#gAdd').textContent = AED(k.add); $('#gAddList').textContent = names(k.all); $('#gTotal').textContent = AED(k.main + k.add);
    $('#gNote').hidden = !other; $('#gNote').textContent = other ? 'You pay ' + A.AEDS(k.main + k.add) + ' in UAE Dirham' : ''; }
  $('#buyTimesLabel').textContent = rPick ? 'Pickup time' : 'Time'; }
if (RD) {
  $('#buyRide').hidden = false; $('#buyRideAdd').hidden = !(RD.add.length || RD.pickup || RSAF.length);
  $('#ridePickOn').addEventListener('change', (e) => { rPick = e.target.checked; A.set({}); });
  $('#rideSafOn').addEventListener('change', (e) => { rSaf = e.target.checked; if (!rSaf) RQ.s.fill(0); A.set({}); });
  buy.addEventListener('click', (e) => { const b = e.target.closest('[data-rq]'); if (!b) return; const p = b.dataset.rq.split(':'), i = +p[1], v = RQ[p[0]][i] + (+b.dataset.by); if (v < 0 || v > rdList(p[0])[i].max) return;
    RQ[p[0]][i] = v; A.set({}); const same = $('[data-rq="' + b.dataset.rq + '"][data-by="' + b.dataset.by + '"]', buy), f = same && !same.disabled ? same : $('[data-rq="' + b.dataset.rq + '"]:not(:disabled)', buy); if (f) f.focus({ preventScroll: true }); });
  // "Book now" above the card and in the bar: without a buggy the engine leads back to the card, and the page says why
  document.addEventListener('click', (e) => { if (e.target.closest('[data-book]') && !e.target.closest('.sticky__info') && !rdSum().main) toast('Choose your ' + RD.per + ' first: tap the plus beside it.'); }, true);
}
/* ---------- tickets: the calendar with its time slots, the ticket type, the private transfer (4 Dec 2026, client) ----------
   The date box opens a calendar inside the card: the month (today and later, twelve months ahead), and under it the time slots of
   the product, the ones of its live form. "Done" closes it; the box then shows the day and the time. Today and Tomorrow stay. */
const cal = $('#buyCal'), calBtn = $('#buyCalBtn'), MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
let calOn = false, calM = null, calFor = '';
const dayWord = (d) => WD[d.getDay()] + ', ' + d.getDate() + ' ' + MO[d.getMonth()];
function calDraw() { if (!TKT || !calOn) return; const d = A.S.date, t0 = A.addDays(0), y = calM.getFullYear(), m = calM.getMonth(), lead = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(), ahead = (y - t0.getFullYear()) * 12 + m - t0.getMonth();
  let h = '<div class="bcal__head"><button type="button" data-calm="-1" aria-label="Previous month"' + (ahead < 1 ? ' disabled' : '') + '>' + ICO('chevron-left') + '</button><b aria-live="polite">' + MONTHS[m] + ' ' + y + '</b><button type="button" data-calm="1" aria-label="Next month"' + (ahead > 10 ? ' disabled' : '') + '>' + ICO('chevron-right') + '</button></div>'
    + '<div class="bcal__wd" aria-hidden="true">' + ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((x) => '<span>' + x + '</span>').join('') + '</div><div class="bcal__grid">' + '<span></span>'.repeat(lead);
  for (let k = 1; k <= n; k++) { const x = new Date(y, m, k), on = A.iso(x) === A.iso(d); h += '<button type="button" class="bcal__d' + (on ? ' is-on' : '') + (A.iso(x) === A.iso(t0) ? ' is-today' : '') + '" data-day="' + A.iso(x) + '" aria-label="' + dayWord(x) + '" aria-pressed="' + on + '"' + (x < t0 ? ' disabled' : '') + '>' + k + '</button>'; }
  h += '</div>';
  if (TIMES.length > 1) h += '<p class="blabel bcal__l">' + (YA ? 'Departure times · ' : 'Available times · ') + dayWord(d) + '</p><div class="bcal__slots" role="radiogroup" aria-label="' + (YA ? 'Departure time' : 'Time') + '">' + TIMES.map((x, i) => '<button type="button" class="tchip' + (i === TI ? ' is-on' : '') + '" role="radio" aria-checked="' + (i === TI) + '" data-ti="' + i + '">' + esc(x) + '</button>').join('') + '</div>';
  cal.innerHTML = h + '<button type="button" class="bcal__done" data-caldone>Done · ' + dayWord(d) + (TIMES.length > 1 ? ', ' + TIMES[TI] : '') + '</button>'; }
function calSet(on) { calOn = on; cal.hidden = !on; calBtn.setAttribute('aria-expanded', String(on)); $('.bdate', buy).classList.toggle('is-open', on); if (on) { const d = A.S.date; calM = new Date(d.getFullYear(), d.getMonth(), 1); calFor = A.iso(d); calDraw(); } }
if (PS) {                                           // the page says so when it shows settings saved on the product settings preview
  $('.tbuy__head', buy).insertAdjacentHTML('beforebegin', '<p class="bps" id="buyPs"><span><b>Preview.</b> This page shows the product settings saved in this browser.</span><span class="bps__a"><a href="product-settings.html?t=' + THIS + '">Edit settings</a><button type="button" id="buyPsReset">Reset</button></span></p>');
  $('#buyPsReset').addEventListener('click', () => { TS.clear(THIS); location.reload(); }); }
/* 11 Dec 2026 (client, cruise): ONE selection box for the packages. The box shows the chosen package and its price; a tap opens the
   list inside the card (every package with its price), a tap on a package chooses it and closes the list. Any number of packages:
   the list grows with them and, from about the seventh, scrolls inside its own frame. Escape or a tap outside closes it. */
let selOpen = false;
function selSet(on) { selOpen = on; $('#buySelList').hidden = !on; $('#buySelBtn').setAttribute('aria-expanded', String(on)); $('#buySel').classList.toggle('is-open', on);
  if (on) { const l = $('#buySelList'), f = $('[data-type="' + TYPE + '"]', l); if (f) { l.scrollTop = Math.max(0, f.offsetTop - (l.clientHeight - f.offsetHeight) / 2); f.focus({ preventScroll: true }); } } }
function selInit() { $('#buySel').hidden = false;
  $('#buySelBtn').addEventListener('click', () => selSet(!selOpen));
  $('#buySelList').addEventListener('click', (e) => { const b = e.target.closest('[data-type]'); if (!b) return; TYPE = +b.dataset.type; selSet(false); A.set({}); $('#buySelBtn').focus({ preventScroll: true }); });
  $('#buySel').addEventListener('keydown', (e) => { if (!selOpen) return; if (e.key === 'Escape') { e.stopPropagation(); selSet(false); $('#buySelBtn').focus({ preventScroll: true }); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; e.preventDefault(); const all = $$('[data-type]', $('#buySelList')), n = all[(all.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length]; if (n) n.focus(); });
  document.addEventListener('click', (e) => { if (selOpen && !e.target.closest('#buySel')) selSet(false); }); }
function selDraw() { const o = typeOf(), sub = (x) => (x[1] === x[2] ? 'per person' : 'per adult · child ' + AED(x[2]));
  $('#buySelCount').textContent = TK.types.length + ' options'; $('#buySelName').textContent = o[0]; $('#buySelSub').textContent = sub(o); $('#buySelPrice').textContent = AED(o[1]);
  $('#buySelList').innerHTML = TK.types.map((x, i) => { const on = i === TYPE; return '<button type="button" class="bsel__o' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + on + '" data-type="' + i + '"><span class="bsel__ot"><b>' + esc(x[0]) + '</b><small>' + sub(x) + '</small></span><em>' + AED(x[1]) + '</em><i class="bsel__k" aria-hidden="true">' + ICO('check') + '</i></button>'; }).join(''); }
if (TKT) {
  buyDate.hidden = true; calBtn.hidden = false; if (CRU) calBtn.setAttribute('aria-label', 'Choose the date'); $('#buyDateLabel').textContent = TIMES.length > 1 ? (YA ? 'Date and departure' : 'Date and time') : 'Date'; if (YA) calBtn.setAttribute('aria-label', TIMES.length > 1 ? 'Choose the date and the departure time' : 'Choose the date');
  calBtn.addEventListener('click', () => calSet(!calOn));
  cal.addEventListener('click', (e) => { const m = e.target.closest('[data-calm]'), dd = e.target.closest('[data-day]');
    if (m) { calM = new Date(calM.getFullYear(), calM.getMonth() + (+m.dataset.calm), 1); calDraw(); const f = $('[data-calm="' + m.dataset.calm + '"]', cal); (f && !f.disabled ? f : $('.bcal__head button:not(:disabled)', cal)).focus({ preventScroll: true }); return; }
    if (dd) { const p = dd.dataset.day.split('-').map(Number); A.set({ date: new Date(p[0], p[1] - 1, p[2]) }); if (CRU) { calSet(false); calBtn.focus({ preventScroll: true }); return; }   // a cruise asks for the date only: the day is the whole choice
      const f = $('[data-day="' + dd.dataset.day + '"]', cal); if (f) f.focus({ preventScroll: true }); return; }
    if (e.target.closest('[data-caldone]')) { calSet(false); calBtn.focus({ preventScroll: true }); } });
  cal.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); calSet(false); calBtn.focus({ preventScroll: true }); } });
  // 5 Dec 2026 (client): cards instead of the two drop-downs. A ticket option is chosen like a package; a vehicle is chosen by a
  // tap on its card (a second tap takes it out again). The cards are drawn in the render below, so prices follow the currency.
  if (MANY && CRU) selInit(); else if (MANY) { $('#buyType').hidden = false; $('#buyTypeList').addEventListener('click', (e) => { const b = e.target.closest('[data-type]'); if (!b) return; TYPE = +b.dataset.type; A.set({}); const f = $('[data-type="' + TYPE + '"]', buy); if (f) f.focus({ preventScroll: true }); }); }
  $('#buyTr').hidden = TK.noTr || !FLEET.length;   // the product may offer no transfer (its settings)
  $('#buyTrOn').addEventListener('change', (e) => { trOn = e.target.checked; if (!trOn) { TR = -1; trAll = false; } else shOn = false; A.set({}); });
  // 11 Dec 2026 (client, cruise): the Shared Transfer switch. One transfer at a time: it and the Private Transfer switch each other off
  if (SH) { $('#buySh').hidden = false; $('#buyShOn').addEventListener('change', (e) => { shOn = e.target.checked; if (shOn) { trOn = false; TR = -1; trAll = false; } A.set({}); }); }
  $('#buyTrList').addEventListener('click', (e) => { const b = e.target.closest('[data-veh]'); if (!b) return; const i = +b.dataset.veh; TR = TR === i ? -1 : i; A.set({}); const f = $('[data-veh="' + i + '"]', buy); if (f) f.focus({ preventScroll: true }); });
  $('#buyTrMore').addEventListener('click', () => { trAll = !trAll; A.set({}); const f = trAll ? $('[data-veh="' + VSHOW + '"]', buy) : $('#buyTrMore'); if (f) f.focus({ preventScroll: true }); });
}
/* ---------- the yacht (13 Dec 2026, client): the duration cards, the guest boxes within the limits of the yacht ----------
   The durations are the "ticket options" of this form (one card each, the price of the whole hire on it). The guest boxes carry no
   price. A tap on "more" that would pass a limit never reaches the booking engine, and the plus buttons switch off at the limit. */
if (YA) {
  $('#buyTitle').textContent = 'Book your yacht'; $('.blabel', $('#buyType')).textContent = 'Duration'; $('#buyTypeList').setAttribute('aria-label', 'Duration'); $('#buyTypeList').dataset.kind = 'hours';
  const boxes = $$('.bfield', $('#buyGuests'));
  if (!Y.split) { $('#buyGuests').classList.add('bguests--one'); boxes[1].hidden = true; $('.blabel', boxes[0]).firstChild.textContent = 'Guests ';
    $('[data-step="adults"][data-by="-1"]', buy).setAttribute('aria-label', 'Fewer guests'); $('[data-step="adults"][data-by="1"]', buy).setAttribute('aria-label', 'More guests'); }
  $('#buyCap').hidden = false;
  document.addEventListener('click', (e) => { const b = e.target.closest('#buy [data-step]'); if (!b || +b.dataset.by < 0) return; const k = yaG(A.S);
    if (k.g >= Y.max || (b.dataset.step === 'adults' ? k.a >= Y.maxA : !Y.split || k.c >= Y.maxC)) { e.stopPropagation(); e.preventDefault(); } }, true);
}
// 15 Dec 2026: on a large yacht (up to 50 guests) the plus and minus buttons count on while they are held down
// 20 Dec 2026: the same in the coaches of the private city tour (up to 53 guests)
if (YA || CT) {
  let hT = 0, hI = 0, held = false; const stop = () => { clearTimeout(hT); clearInterval(hI); hT = hI = 0; };
  buy.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-step]'); if (!b || b.disabled || e.button) return; stop(); held = false;
    hT = setTimeout(() => { held = true; hI = setInterval(() => { if (b.disabled) return stop(); b.click(); }, 90); }, 450); });
  ['pointerup', 'pointercancel'].forEach((n) => document.addEventListener(n, stop)); window.addEventListener('blur', stop);
  buy.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-step]')) e.preventDefault(); });
  document.addEventListener('click', (e) => { if (held && e.isTrusted && e.target.closest('#buy [data-step]')) { held = false; e.stopPropagation(); e.preventDefault(); } }, true);   // the finger going up is not one more
}
/* ---------- the private city tour (16 Dec 2026, client): location, vehicle, tour; guests within the seats ---------- */
const ctTour = (i) => { const t = CY.tours[i], on = i === cT; return '<button type="button" class="bsel__o' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + on + '" data-ct="' + i + '"><span class="bsel__ot"><b>' + esc(t.n) + '</b><small>' + esc(AIR && t.sub ? t.sub : t.dur) + '</small></span><em>' + AED(t.p[cV]) + '</em><i class="bsel__k" aria-hidden="true">' + ICO('check') + '</i></button>'; };
/* 20 Dec 2026 (client: "we have many more vehicles ... display two or three in the grid, add View More Vehicles, show the remaining
   vehicles in a list, any of them can be selected"). The first CVSHOW vehicles stand as cards; the others are rows under a button.
   A chosen vehicle of the list stays in view when the list is closed again. A row shows the price of the tour that is chosen; a
   vehicle that is not offered with that tour says so, and a tap on it takes the first tour it is offered with (the page says so). */
const CVSHOW = CT ? Math.max(1, CY.show || 2) : 0; let cvAll = false;
function ctCard() { const sh = ctSh();
  if (SHR) { const ps = CY.tours[cT].p.filter((x) => x != null), pv = Math.min.apply(null, ps);   // 21 Dec 2026: Shared Tour or Private Tour, each with what it costs
    $('#ctModes').innerHTML = [['shared', 'Shared Tour', AED(SHR.a), SHR.c !== SHR.a ? 'per adult · child ' + AED(SHR.c) : 'per person'], ['private', 'Private Tour', AED(pv), ps.some((x) => x !== pv) ? 'from, per vehicle' : 'per vehicle']]
      .map(([k, n, p, u]) => '<button type="button" class="pkg' + (k === cM ? ' is-on' : '') + '" role="radio" aria-checked="' + (k === cM) + '" data-cm="' + k + '"><small>' + n + '</small><b>' + p + '</b><span>' + u + '</span></button>').join(''); }
  $('#ctModeG').hidden = !SHR; $('#ctLocG').hidden = CY.locs.length < 2; $('#ctVehG').hidden = sh; $('#ctTourG').hidden = sh || CY.tours.length < 2;   // a group without a choice is not shown
  $('#ctLocs').innerHTML = CY.locs.map((l, i) => '<button type="button" class="bloc__b' + (i === cL ? ' is-on' : '') + '" role="radio" aria-checked="' + (i === cL) + '" data-cl="' + i + '">' + ICO('map-pin') + '<b>' + esc(l.n) + '</b></button>').join('');
  $('#ctVehs').innerHTML = CY.veh.slice(0, CVSHOW).map((v, i) => { const on = i === cV, none = !ctOf(cL, i).length, pic = FLEETPIC[v.pic]; return '<button type="button" class="bcarx' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + on + '" data-cv="' + i + '"' + (none ? ' disabled' : '') + '><span class="bcarx__ph">' + (pic ? '<img src="' + P(pic) + '" alt="" width="144" height="108">' : ICO('car')) + '</span><b>' + esc(v.n) + '</b><small>' + (CY.tours.length === 1 && CY.tours[0].p[i] != null ? '<em>' + AED(CY.tours[0].p[i]) + '</em>' : '') + 'Max ' + v.max + ' guests</small></button>'; }).join('');   // 21 Dec 2026: with one tour the card of the vehicle carries its price
  const rest = CY.veh.length - CVSHOW, pickd = cV >= CVSHOW;
  $('#ctVehList').innerHTML = CY.veh.map((v, i) => { if (i < CVSHOW) return ''; const on = i === cV, fit = ctOf(cL, i), none = !fit.length, same = fit.indexOf(cT) > -1, pic = FLEETPIC[v.pic];
    return '<button type="button" class="bveh bveh--cv' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + on + '" data-cv="' + i + '"' + (none ? ' disabled' : '') + (cvAll || on ? '' : ' hidden') + '><span class="bveh__ph">' + (pic ? '<img src="' + P(pic) + '" alt="" width="144" height="108" loading="lazy">' : ICO(v.max > 9 ? 'bus' : 'car')) + '</span><span class="bveh__t"><b>' + esc(v.n) + '</b><small>Max ' + v.max + ' guests · ' + (none ? 'not in ' + esc(ctL().n) : same ? '<em>' + AED(CY.tours[cT].p[i]) + '</em>' : 'not with this ' + CTW) + '</small></span><i class="bveh__k" aria-hidden="true">' + ICO('check') + '</i></button>'; }).join('');
  $('#ctVehList').hidden = rest < 1 || (!cvAll && !pickd); $('#ctVehN').textContent = rest > 0 ? CY.veh.length + ' vehicles' : '';
  const more = $('#ctVehMore'); more.hidden = rest < 1; more.textContent = cvAll ? 'Show fewer vehicles' : 'View more vehicles (' + (rest - (pickd ? 1 : 0)) + ')'; more.setAttribute('aria-expanded', String(cvAll));
  $('#ctTours').innerHTML = ctOf(cL, cV).map(ctTour).join(''); }
// 22 Dec 2026 (client: "each tour displays its own relevant itinerary and video"): the film of the chosen tour, above its itinerary.
// It is a field of the tour (a file or an address; its still is the same name with .jpg). Nothing is loaded before the film comes
// into view; it plays without sound and in a loop, stops when it leaves the screen, and the button stops and starts it. With
// "reduce motion" it waits for the button.
let filmOff = RM, filmSeen = false;
function filmSync() { const v = $('#routeVideo'), b = $('#routeVidBtn'), go = !!v.dataset.src && filmSeen && !filmOff; if (go) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
  b.innerHTML = ICO(filmOff ? 'play' : 'pause'); b.setAttribute('aria-label', filmOff ? 'Play the film' : 'Pause the film'); }
function ctFilm(t) { const v = $('#routeVideo'), src = t.video ? (/^(https?:)?\/\//.test(t.video) ? t.video : P(t.video)) : '';
  if (v.dataset.src !== src) { v.pause(); v.dataset.src = src; if (src) { v.poster = src.replace(/\.(mp4|webm|mov)$/i, '.jpg'); v.src = src; } else { v.removeAttribute('src'); v.removeAttribute('poster'); } }
  $('#routeVid').hidden = !src; $('#routeVidCap').textContent = t.n; filmSync(); }
// the parts of the page that belong to the chosen tour. Drawn when the choice changes; a part without content is left out, with its tab
let ctKey = '';
function ctPage() { const t = ctT(), l = ctL(), key = [cM, cL, cV, cT, A.cur].join(); if (key === ctKey) return; ctKey = key;
  const li = (ic) => (x) => '<li>' + ICO(ic) + '<span>' + esc(x) + '</span></li>', tag = (x) => (/photo/i.test(x) ? 'photo' : /drive/i.test(x) ? 'drive' : /option/i.test(x) ? 'opt' : 'visit');
  $('#tFacts').innerHTML = ctFacts().map(([ic, s, b]) => '<li class="tfact"><i class="ic">' + ICO(ic) + '</i><span><small>' + s + '</small><b>' + b + '</b></span></li>').join('');
  $('#incEb').textContent = 'What\'s included'; $('#incH').innerHTML = esc(t.n) + ': <span class="soft">' + (ctSh() ? 'a seat for each guest.' : 'one price for the vehicle.') + '</span>';
  $('#incYes').innerHTML = t.inc.map(li('check')).join(''); $('#incNo').innerHTML = t.exc.map(li('x')).join(''); $('#included').hidden = !t.inc.length; $('#incNoBox').hidden = !t.exc.length;
  // the route
  const n = t.route.length; $('#routeH').innerHTML = esc(t.n) + ', <span class="soft">' + (n > 1 ? n + (AIR ? ' steps, ' : ' stops, ') : '') + esc(t.dur.charAt(0).toLowerCase() + t.dur.slice(1)) + '.</span>';
  $('#rtLocs').innerHTML = CY.locs.map((x, i) => '<button type="button" class="chip' + (i === cL ? ' is-on' : '') + '" aria-pressed="' + (i === cL) + '" data-cl="' + i + '">' + esc(x.n) + '</button>').join('');
  $('#rtTours').innerHTML = ctOf(cL, cV).map((i) => '<button type="button" class="chip' + (i === cT ? ' is-on' : '') + '" aria-pressed="' + (i === cT) + '" data-ct="' + i + '">' + esc(CY.tours[i].n) + '</button>').join('');
  { const one = CY.locs.length < 2, oneT = ctOf(cL, cV).length < 2; $('#rtLocs').hidden = one; $('#rtTours').hidden = oneT; $('#rtLocs').parentNode.hidden = one && oneT; }   // 22 Dec 2026: no row of buttons where there is nothing to choose
  const end = (x, k) => (x ? '<li class="is-end"><i>' + ICO(k) + '</i><div><b>' + esc(x) + '</b></div></li>' : '');
  $('#routeList').innerHTML = end(t.start, t.fly === 'arrival' ? 'plane-landing' : t.fly ? 'house' : 'car') + t.route.map((r, i) => '<li><i>' + (i + 1) + '</i><div><b>' + esc(r[0]) + '</b>' + (r[1] ? '<em class="rtag rtag--' + tag(r[1]) + '">' + esc(r[1]) + '</em>' : '') + (r[2] ? '<p>' + esc(r[2]) + '</p>' : '') + '</div></li>').join('') + end(t.end, t.fly && t.fly !== 'arrival' ? 'plane-takeoff' : 'house');
  $('#routeNote').textContent = t.note || ''; $('#routeNote').hidden = !t.note; $('#route').hidden = !n;
  ctFilm(t);
  $('#planList').innerHTML = t.plan.map((r) => '<li><small>' + esc(r[0]) + '</small><div><b>' + esc(r[1]) + '</b><span>' + esc(r[2]) + '</span></div></li>').join(''); $('#planBox').hidden = !t.plan.length;
  // the tours of the location side by side
  const of = ctOf(cL, cV), cmp = (l.cmp || '').trim() || 'Tour Options'; $('#cmpEb').textContent = cmp; $('#cmpH').innerHTML = esc(l.n) + ', <span class="soft">your choice of ' + CTW + '.</span>'; $('#compare').hidden = of.length < 2;
  $('#cmpList').innerHTML = of.map((i) => { const x = CY.tours[i], on = i === cT, row = (a, b) => (b ? '<div><dt>' + a + '</dt><dd>' + esc(b) + '</dd></div>' : '');
    return '<article class="tcmp__c' + (on ? ' is-on' : '') + '"><h3>' + esc(x.n) + '</h3><p class="tcmp__p"><b>' + AED(x.p[cV]) + '</b> per ' + esc(ctV().n) + '</p><dl>' + row('Duration', x.dur) + row('Stops', !AIR && x.route.length > 1 ? String(x.route.length) : '') + row(AIR ? 'The ride' : 'You see', x.sum) + row('Best for', x.best) + '</dl><button type="button" class="btn ' + (on ? 'btn--ghost' : 'btn--navy') + ' btn--s" data-ct="' + i + '" aria-pressed="' + on + '">' + (on ? ICO('check') + ' Chosen' : 'Choose this ' + CTW) + '</button></article>'; }).join('');
  // good to know: lines with the same heading share a box
  const box = []; t.know.forEach(([h, x]) => { const b = box.filter((y) => y[0] === h)[0]; if (b) b[1].push(x); else box.push([h, [x]]); });
  const kIco = (h) => (/flight|airport/i.test(h) ? 'plane' : /guests|luggage/i.test(h) ? 'users' : /wear|dress/i.test(h) ? 'shirt' : /cancel/i.test(h) ? 'calendar-check' : /mosque|ticket|pass/i.test(h) ? 'ticket' : /route|stop/i.test(h) ? 'map-pin' : 'info');
  $('#knowEb').textContent = 'Before you go'; $('#knowH').textContent = AIR ? 'Good to know before the ride.' : 'Good to know before the tour.'; $('#know').hidden = !box.length;
  $('#tKnow').innerHTML = box.map(([h, list]) => '<li><i class="ic">' + ICO(kIco(h)) + '</i><h3>' + esc(h) + '</h3><ul>' + list.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></li>').join('');
  $$('#tNav [data-part]').forEach((c) => { const e = document.getElementById(c.dataset.part); c.hidden = !e || e.hidden; if (c.dataset.part === 'compare') c.textContent = cmp; }); }
if (CT) {
  $('#routeVidBtn').addEventListener('click', () => { filmOff = !filmOff; filmSync(); });
  new IntersectionObserver((es) => { filmSeen = es[0].isIntersecting; filmSync(); }, { threshold: 0.35 }).observe($('#routeVid'));
  $('#ctVehMore').addEventListener('click', () => { const m = $('#ctVehMore'), y = m.getBoundingClientRect().top; cvAll = !cvAll; A.set({});
    const dy = m.getBoundingClientRect().top - y; if (!cvAll && Math.abs(dy) > 1) scrollBy({ top: dy, behavior: 'instant' });   // closing: the button does not run away from under the finger
    const f = cvAll ? $('#ctVehList [data-cv]:not([disabled])') : m; if (f) f.focus({ preventScroll: true }); });
  if (AIR) { $('#ctTourL').textContent = 'Transfer service'; $('#ctVehG').before($('#ctTourG')); $('#routeEb').textContent = 'How it works'; }
  $('#buyCity').hidden = false; $('#buyTitle').textContent = 'Book your ' + NAME; $('#buySumBox').before($('#buyIncBox')); $('#buyCap').hidden = false;   // the inclusions are read after the choices, before the booking
  document.addEventListener('click', (e) => { const b = e.target.closest('#buy [data-step]'); if (!b || +b.dataset.by < 0) return; if (ctG(A.S).g >= ctMax()) { e.stopPropagation(); e.preventDefault(); } }, true);   // a tap past the seats never reaches the engine
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-cm],[data-cl],[data-cv],[data-ct]'); if (!b || b.disabled) return; const d = b.dataset, was = ctG(A.S), tWas = cT, vWas = cV, root = b.closest('#route, #compare, #buy'), y = b.getBoundingClientRect().top;
    // Shared or Private: going private, the smallest vehicle that seats the guests already counted is taken (22 Dec 2026: a vehicle of the cards first, the rest of the fleet only when none of them seats the guests)
    if (d.cm !== undefined) { if (!SHR || d.cm === cM) return; cM = d.cm; if (cM === 'private' && was.g > ctV().max) { const fit = CY.veh.map((v, i) => i).filter((i) => ctOf(cL, i).length && CY.veh[i].max >= was.g).sort((x, y2) => (x >= CVSHOW) - (y2 >= CVSHOW) || CY.veh[x].max - CY.veh[y2].max)[0]; if (fit !== undefined) ctPick(cL, fit, cT); } }
    else if (d.cl !== undefined) ctPick(+d.cl, cV, cT); else if (d.cv !== undefined) ctPick(cL, +d.cv, cT); else ctPick(cL, cV, +d.ct);
    const k = ctG(A.S); A.set({ adults: k.a, children: k.c });
    if (d.cm !== undefined && cM === 'private' && cV !== vWas) toast('Private Tour for ' + gWords(k.g) + ': the ' + ctV().n + ', ' + AED(ctP()) + '.');
    else if (d.cv !== undefined && cT !== tWas) toast('The ' + ctV().n + ' is not offered with the ' + CY.tours[tWas].n + '. Your booking now shows the ' + ctT().n + ', ' + AED(ctP()) + (k.g < was.g ? ', for ' + ctWho(k) : '') + '.');
    else if (k.g < was.g) toast('The ' + ctV().n + ' takes up to ' + ctV().max + ' guests. Your booking is now ' + ctWho(k) + '.');
    else if (root && root.id !== 'buy') toast('In your booking: ' + ctT().n + ', ' + ctV().n + ', ' + AED(ctP()) + '.');
    const f = $('[data-' + (d.cm !== undefined ? 'cm="' + cM : d.cl !== undefined ? 'cl="' + cL : d.cv !== undefined ? 'cv="' + cV : 'ct="' + cT) + '"]', root || document); if (f) { f.focus({ preventScroll: true }); const dy = f.getBoundingClientRect().top - y; if (Math.abs(dy) > 1) scrollBy({ top: dy, behavior: 'instant' }); } });   // what was tapped stays where it is when the parts above it grow or shrink
}
const rowHTML = (kind, i, label, price, q, max) => '<div class="bline' + (q ? ' is-on' : '') + '"><span class="bline__t"><b>' + esc(short(label)) + '</b><small>' + (price ? AED(price) : 'Free') + (hint(label) ? ' · ' + esc(hint(label)) : '') + '</small></span><span class="ctl"><button type="button" data-' + kind + '="' + i + '" data-by="-1" aria-label="Fewer: ' + esc(short(label)) + '"' + (q ? '' : ' disabled') + '>' + ICO('minus') + '</button><b>' + q + '</b><button type="button" class="plus" data-' + kind + '="' + i + '" data-by="1" aria-label="More: ' + esc(short(label)) + '"' + (q >= max ? ' disabled' : '') + '>' + ICO('plus') + '</button></span></div>';
A.onRender((S, t) => { const pk = pkgOf(t.slug); if (HASPK ? !pk : t.slug !== THIS) return;       // the reserve panel may hold another tour for a moment
  const d = S.date, n = diff(d), per = t.unit === 'per person', g = S.adults + S.children;
  if (HASPK) buyPkgs.innerHTML = PKGS.map((p) => { const pt = bySlug(p.slug), on = p.slug === t.slug; return '<button type="button" class="pkg' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + on + '" data-pkg="' + p.slug + '">' + (p.tag ? '<i class="pkg__tag">' + p.tag + '</i>' : '') + '<small>' + p.k + '</small><b>' + AED(pt.price) + '</b><span>' + p.u + '</span></button>'; }).join('');
  const cinc = CT ? ctT().inc : CINC; if (CT) $('#buyIncBox').hidden = !cinc.length;
  $('#buyInc').innerHTML = (HASPK ? pk.inc : cinc.slice(0, 4)).map((x) => '<li>' + ICO('check') + '<span>' + esc(x) + '</span></li>').join('');
  // every package has its own page now: the row under the list leads to the details of the chosen one
  const own = t.slug === THIS; const hp = A.hasPage(t); $('#buyMore').setAttribute('href', own ? (TKT && PG.k === 'h' ? '#highlights' : '#included') : hp ? A.pageOf(t) : A.catPage('safari')); $('#buyMoreText').textContent = own ? (HASPK ? 'See full package details' : cinc.length > 4 ? 'See all ' + cinc.length + ' points' : 'See the details') : hp ? 'Open the ' + pk.k + ' safari page' : 'See all desert safaris';
  $('#buyDateText').textContent = WD[d.getDay()] + ', ' + d.getDate() + ' ' + MO[d.getMonth()]; buyDate.value = A.iso(d);
  $$('[data-tday]', buy).forEach((b) => { const on = +b.dataset.tday === n; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
  if (FM && !FM.none) { const cu = A.FORMS && A.total(), any = cu > 0;
    $('#buyTimeRow').innerHTML = TKT && TIMES.length > 1 ? '' : TIMES.map((x, i) => '<button type="button" class="tchip' + (i === TI ? ' is-on' : '') + '" role="radio" aria-checked="' + (i === TI) + '" data-ti="' + i + '"' + (TIMES.length > 1 ? '' : ' tabindex="-1"') + '>' + esc(x) + '</button>').join('');
    $('#buyLines').hidden = !OTHER.length; const veh = OTHER.filter((i) => GUESTS && /private|seater/i.test(FL[i][0])), ppl = OTHER.filter((i) => veh.indexOf(i) < 0), rows = (l) => l.map((i) => rowHTML('lq', i, FL[i][0], FL[i][1], LQ[i], FM.max || 10)).join('');
    $('#buyLines').innerHTML = (!GUESTS && OTHER.length > 1 ? '<span class="blabel">Choose</span>' : '') + rows(ppl) + (veh.length ? '<span class="blabel">Or a vehicle to yourselves</span>' + rows(veh) : '');
    $('#buyExtras').hidden = !FX.length; $('#buyExtras').innerHTML = (FX.length ? '<span class="blabel">Add an extra</span>' : '') + FX.map((x, i) => rowHTML('xq', i, x[0], x[1], XQ[i], x[2] || 10)).join('');
    if (GUESTS) { const pa = PA(), pc = PC(); $('#adultNote').hidden = pa === pc; $('#adultNote').textContent = AED(pa); if (pa !== pc && iChild > -1) { $('#kidsAge').hidden = false; $('#kidsAge').textContent = AED(pc); }
      else if (iChild > -1) { const hc = hint(FL[iChild][0]).replace(/ ?years/, ''); $('#kidsAge').hidden = !hc; $('#kidsAge').textContent = hc; } }   // 11 Dec 2026: an option whose child pays the adult price shows the age again, not the child price of the option before
    $('#buyGo').disabled = !any; }
  $('#buyAdults').textContent = S.adults; $('#buyChildren').textContent = S.children;
  const k = HASPK ? pkSum(S, t) : null;
  if (HASPK) {                                                                          // prices in the guest boxes, the lines of the sum, the add-ons
    $('#adultPrice').hidden = $('#childPrice').hidden = k.car; $('#adultPrice').textContent = AED(A.pAdult(t)) + ' / person'; $('#childPrice').textContent = AED(A.pChild(t)) + ' / person';
    $('#buyCar').hidden = !k.car; $('#buyCar').innerHTML = ICO('car') + '<span><b>' + AED(t.price) + ' per car, up to ' + A.CAR + ' guests.</b> ' + (k.n > 1 ? people(k.g, 'guest', 'guests') + ' travel in ' + k.n + ' cars.' : 'From ' + (A.CAR + 1) + ' guests we send a second car.') + '</span>';
    $('#buyAddon').checked = xOn; $('#buyXs').hidden = !xOn; $('#buySwitch').classList.toggle('is-open', xOn); const nx = XA.reduce((s, v) => s + v, 0);
    // 3 Dec 2026 (client): beside the pictures the line names what is chosen, each with its number ("2 × Quad Bike, 1 × Falcon Photo")
    $('#buyAddSub').innerHTML = xOn && nx ? '<em>' + esc(k.xr.map((r) => r[0]).join(', ')) + '</em>' : 'Quad bike, buggy, dirt bike, falcon photo'; xSync();
    // 3 Dec 2026 (client): first the price of the tour alone; the box with Tour price, Add-ons and Grand total comes once an add-on is chosen
    const other = A.cur === 'AED' ? '' : ' · you pay ';
    $('#buyTotalLabel').innerHTML = '<small class="blabel">' + (k.car ? 'Private safari price' : 'Desert Safari price') + '</small><i>' + esc(k.rows.map((r) => r[0]).join(' + ') + (other && !k.add ? other + A.AEDS(k.tour) : '')) + '</i>';
    $('#buyGrand').hidden = !k.add; $('#gTour').textContent = AED(k.tour); $('#gAdd').textContent = AED(k.add); $('#gAddList').textContent = k.xr.map((r) => r[0]).join(', '); $('#gTotal').textContent = AED(k.amount);
    $('#gNote').hidden = !other; $('#gNote').textContent = other ? 'You pay ' + A.AEDS(k.amount) + ' in UAE Dirham' : '';
    $$('[data-pay]', buy).forEach((b) => { const on = b.dataset.pay === PAY; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', String(on)); });
    $('#buyNote').textContent = PAY === 'wa' ? 'Next: your details, then WhatsApp opens with the whole booking' : 'No payment now · free cancellation 24h · pickup included';
    const st = $('#sticky .hide-s'); if (st) st.textContent = 'Book now'; }
  const trv = trOf() ? trOf()[1] : shOf(S) ? shOf(S).amount : 0;                 // tickets: the price box shows the tickets alone; the transfer and the grand total stand in their own box
  if (FM && !FM.none) { const pa = GUESTS ? PA() : 0, pc = GUESTS ? PC() : pa, plain = GUESTS && pa === pc && !OTHER.some((i) => LQ[i]) && !XQ.some(Boolean);
    $('#buyTotalLabel').textContent = (plain ? g + ' × ' + AED(pa) : (function () { const parts = []; if (GUESTS && S.adults) parts.push(S.adults + (S.adults === 1 ? ' adult' : ' adults')); if (GUESTS && S.children) parts.push(S.children + (S.children === 1 ? ' child' : ' children')); OTHER.forEach((i) => { if (LQ[i]) parts.push(LQ[i] + ' × ' + short(FL[i][0])); }); FX.forEach((x, i) => { if (XQ[i]) parts.push(XQ[i] + ' × ' + x[0]); }); return parts.join(' + ') || 'Choose what you would like to book'; })()) + (A.cur === 'AED' ? '' : ' · you pay ' + A.AEDS(A.total() - trv));
  } else if (!HASPK) $('#buyTotalLabel').textContent = (per ? g + ' × ' + AED(t.price) : 'Price ' + t.unit + ' · ' + A.gWord()) + (A.cur === 'AED' ? '' : ' · you pay ' + A.AEDS(A.total()));
  $('#buyTotal').textContent = AED(HASPK ? k.tour : A.total() - trv);
  if (TKT) { const tr = trOf(), other = A.cur !== 'AED';                                // tickets: the date box with its time, the calendar, the transfer and its box
    $('#buyDateTime').hidden = TIMES.length < 2; $('#buyDateTimeText').textContent = TIMES[TI] || '';
    if (calOn && A.iso(d) !== calFor) calM = new Date(d.getFullYear(), d.getMonth(), 1); calFor = A.iso(d); calDraw();
    if (MANY && CRU) selDraw(); else if (MANY) { $('#buyTypeList').dataset.n = TK.types.length; $('#buyTypeList').innerHTML = TK.types.map((o, i) => { const on = i === TYPE, a = o[1] != null ? o[1] : FL[iAdult][1], c = o[2] != null ? o[2] : iChild > -1 ? FL[iChild][1] : a; return '<button type="button" class="pkg' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + on + '" data-type="' + i + '"><small>' + esc(o[0]) + '</small><b>' + AED(a) + '</b><span>' + (YA ? AED(a / o[4]) + ' / hour' : a === c ? 'per person' : 'adult · child ' + AED(c)) + '</span></button>'; }).join(''); }
    const open = trAll || TR >= VSHOW;                 // a chosen vehicle from the rest keeps the whole list open
    $('#buyTrList').innerHTML = FLEET.map((v, i) => { const on = i === TR, pic = FLEETPIC[v[0]]; return '<button type="button" class="bveh' + (on ? ' is-on' : '') + '" data-veh="' + i + '" aria-pressed="' + on + '"' + (i >= VSHOW && !open ? ' hidden' : '') + '><span class="bveh__ph">' + (pic ? '<img src="' + P(pic) + '" alt="" width="144" height="108" loading="lazy">' : ICO(/coach|coaster/i.test(v[0]) ? 'bus' : 'car')) + '</span><span class="bveh__t"><b>' + esc(v[0]) + '</b><small><em>' + AED(trPrice(i)) + '</em> · per vehicle</small></span><i class="bveh__k" aria-hidden="true">' + ICO('check') + '</i></button>'; }).join('');
    $('#buyTrMore').hidden = FLEET.length <= VSHOW || TR >= VSHOW; $('#buyTrMore').textContent = open ? 'Show fewer vehicles' : 'Show all ' + FLEET.length + ' vehicles'; $('#buyTrMore').setAttribute('aria-expanded', String(open));
    $('#buyTrOn').checked = trOn; $('#buyTrBox').hidden = !trOn; $('#buyTrSwitch').classList.toggle('is-open', trOn); $('#buyTrSub').innerHTML = tr ? '<em>' + esc(tr[0]) + ' · ' + AED(tr[1]) + '</em>' : 'A private vehicle from our fleet, for your group only';
    const sh = shOf(S), ex = tr ? tr[1] : sh ? sh.amount : 0;                           // the cruise: the shared transfer counts like the private one
    if (SH) { $('#buyShOn').checked = shOn; $('#buyShSub').innerHTML = sh ? '<em>' + (sh.pp ? gWords(sh.g) + ' × ' + AED(sh.p) + ' · ' : '') + AED(sh.amount) + '</em>' : 'A seat in a shared vehicle · ' + AED(SH.p) + (SH.per === 'person' ? ' per person' : ' per booking'); }
    $('#buyGrand').hidden = !ex; if (ex) { $('#gTourL').textContent = CRU ? 'Cruise' : YA ? 'Yacht' : 'Tickets'; $('#gTour').textContent = AED(A.total() - ex); $('#gAddL').textContent = tr ? 'Private transfer' : 'Shared transfer'; $('#gAdd').textContent = AED(ex); $('#gAddList').textContent = tr ? tr[0] : sh.pp ? gWords(sh.g) + ' × ' + AED(sh.p) : 'One price for the booking'; $('#gTotal').textContent = AED(A.total());
      $('#gNote').hidden = !other; $('#gNote').textContent = other ? 'You pay ' + A.AEDS(A.total()) + ' in UAE Dirham' : ''; } }
  if (YA) { const k = yaG(S), o = typeOf(), full = k.g >= Y.max;                         // the yacht: the guests within its limits, the sum by the hours
    if (k.a !== S.adults || k.c !== S.children) Promise.resolve().then(() => A.set({ adults: k.a, children: k.c }));   // a count from elsewhere (quick booking) above the limit
    $('#buyAdults').textContent = k.a; $('#buyChildren').textContent = k.c;
    $('#adultNote').hidden = false; $('#adultNote').textContent = 'max ' + (Y.split ? Y.maxA : Y.max); $('#kidsAge').hidden = !Y.split; $('#kidsAge').textContent = 'max ' + Y.maxC;
    $('[data-step="adults"][data-by="1"]', buy).disabled = full || k.a >= Y.maxA; $('[data-step="children"][data-by="1"]', buy).disabled = full || k.c >= Y.maxC;
    $('#buyCap').innerHTML = ICO('users') + '<span><b>' + (full ? 'This yacht is full at ' + gWords(Y.max) + '.' : 'Up to ' + gWords(Y.max) + ' on this yacht.') + '</b> The price is per hour, not per person.</span>';
    $('#buyTotalLabel').textContent = (o[5] || o[4] === 1 ? o[0] : o[0] + ' × ' + AED(Y.rate)) + (A.cur === 'AED' ? '' : ' · you pay ' + A.AEDS(o[1])); }
  if (CT) { const sh = ctSh(), k = ctG(S), m = ctMax(), full = k.g >= m;                 // the city tour: the choices, the guests within the seats, one price
    if (k.a !== S.adults || k.c !== S.children) Promise.resolve().then(() => A.set({ adults: k.a, children: k.c }));
    ctCard(); ctPage(); $('#buyDateLabel').textContent = TIMES.length > 1 ? 'Date and time' : 'Date'; $('#buyTimes').hidden = TIMES.length !== 1;
    // Shared Tour: the two boxes carry the price of an adult and of a child. Private Tour: the seats of the vehicle
    $('#buyAdults').textContent = k.a; $('#buyChildren').textContent = k.c; $('#adultNote').hidden = false; $('#adultNote').textContent = sh ? AED(SHR.a) : 'max ' + m; $('#kidsAge').hidden = !sh && m < 2; $('#kidsAge').textContent = sh ? AED(SHR.c) : 'max ' + (m - 1);
    $('[data-step="adults"][data-by="1"]', buy).disabled = full; $('[data-step="children"][data-by="1"]', buy).disabled = full;
    const big = CY.veh.reduce((a, v) => Math.max(a, v.max), 0), age = iChild > -1 ? hint(FL[iChild][0]) : '';
    $('#buyCap').innerHTML = ICO('users') + '<span>' + (sh ? '<b>A seat for each guest in a shared vehicle.</b> ' + (age ? 'Children: ' + esc(age) + '.' : 'The price is per person.')
      : '<b>' + (full ? 'The ' + esc(ctV().n) + ' is full at ' + gWords(m) + '.' : 'Up to ' + gWords(m) + ' in the ' + esc(ctV().n) + '.') + '</b> ' + (full && m < big ? 'Choose a larger vehicle for more guests.' : 'Adults and children count together.')) + '</span>';
    $('#buyTotalLabel').textContent = (sh ? 'Shared Tour · ' + ctKids(k) : SHR ? 'Private Tour · ' + ctV().n : ctT().n + ' · ' + ctV().n) + (A.cur === 'AED' ? '' : ' · you pay ' + A.AEDS(ctSum(k))); }
  if (RD) rdDraw();
  $('#buyWa').href = RD ? rdWa(S, d) : CT ? ctWa(S, d) : FM && FM.none ? waLink('Hi, I would like to ask about ' + NAME) : YA ? yaWa(S, d) : FM ? (function () { const parts = []; if (GUESTS) parts.push(A.gWord()); OTHER.forEach((i) => { if (LQ[i]) parts.push(LQ[i] + ' x ' + short(FL[i][0])); }); FX.forEach((x, i) => { if (XQ[i]) parts.push(XQ[i] + ' x ' + x[0]); }); return waLink('Hi, I would like to book the ' + NAME + '\nDate: ' + WD[d.getDay()] + ', ' + d.getDate() + ' ' + MO[d.getMonth()] + (TIMES.length ? '\nTime: ' + TIMES[TI] : BOARD ? '\nBoarding: ' + BOARD : '') + (MANY ? (CRU ? '\nPackage: ' : '\nTicket type: ') + typeOf()[0] : '') + '\n' + parts.join('\n') + (trOf() ? '\nPrivate transfer: ' + trOf()[0] + ' (' + A.AEDS(trOf()[1]) + ')\nGrand total: ' + A.AEDS(A.total()) : shOf(S) ? '\nShared transfer: ' + (shOf(S).pp ? gWords(shOf(S).g) + ' x ' + A.AEDS(shOf(S).p) + ' = ' : '') + A.AEDS(shOf(S).amount) + '\nGrand total: ' + A.AEDS(A.total()) : '')); })()
    : waLink('Hi, I would like to book the ' + (own ? NAME : t.name) + '\nDate: ' + WD[d.getDay()] + ', ' + d.getDate() + ' ' + MO[d.getMonth()] + '\nGuests: ' + (k ? k.who : A.gWord()) + (k && k.add ? '\nTour price: ' + A.AEDS(k.tour) + '\nAdd-ons: ' + k.xs.join(', ') + ' = ' + A.AEDS(k.add) + '\nGrand total: ' + A.AEDS(k.amount) : k ? '\nTour price: ' + A.AEDS(k.amount) : '')); });
buyPkgs.addEventListener('click', (e) => { const b = e.target.closest('[data-pkg]'); if (!b) return; sel = b.dataset.pkg; A.pick(sel); const f = $('[data-pkg="' + sel + '"]', buyPkgs); if (f) f.focus({ preventScroll: true }); });
buy.addEventListener('click', (e) => { const b = e.target.closest('[data-tday]'); if (b) A.set({ date: A.addDays(+b.dataset.tday) }); });
buy.addEventListener('click', (e) => { const b = e.target.closest('[data-lq],[data-xq],[data-ti]'); if (!b || !FM) return;
  if (b.dataset.ti !== undefined) { TI = +b.dataset.ti; A.set({}); const f = $('[data-ti="' + TI + '"]', buy); if (f && TIMES.length > 1) f.focus({ preventScroll: true }); return; }
  const isL = b.dataset.lq !== undefined, i = +(isL ? b.dataset.lq : b.dataset.xq), arr = isL ? LQ : XQ, max = isL ? (FM.max || 10) : (FX[i][2] || 10), v = arr[i] + (+b.dataset.by); if (v < 0 || v > max) return;
  // a form without adults holds one choice at a time (one service, one boat, one jump): picking another line moves the count
  if (isL && !GUESTS && v > 0 && OTHER.length > 1 && !arr[i]) OTHER.forEach((k) => { arr[k] = 0; });
  arr[i] = v; A.set({}); const f = $('[data-' + (isL ? 'lq' : 'xq') + '="' + i + '"][data-by="' + b.dataset.by + '"]', buy); if (f && !f.disabled) f.focus({ preventScroll: true }); });
buyDate.addEventListener('change', () => { if (!buyDate.value) return; const p = buyDate.value.split('-').map(Number); const d = new Date(p[0], p[1] - 1, p[2]); if (d >= A.addDays(0)) A.set({ date: d }); });
buyDate.addEventListener('click', () => { try { buyDate.showPicker(); } catch (e) { /* the browser opens its own picker */ } });
// a tour booked from "More desert safaris" uses the same panel: when it closes, this page is about its own package again
let pWas = false; new MutationObserver(() => { const on = document.body.classList.contains('panel-open'); if (pWas && !on && A.S.slug !== sel) A.pick(sel); pWas = on; }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
// wide screens: the card follows the page. When it is taller than the window it sticks by its lower edge, so the button is never cut off
(function () { const wide = matchMedia('(min-width:1000px)'); const fit = () => { buy.style.top = wide.matches ? Math.min(92, innerHeight - buy.offsetHeight - 14) + 'px' : ''; };
  if (window.ResizeObserver) new ResizeObserver(fit).observe(buy); addEventListener('resize', fit); fit(); })();

/* ---------- the evening: one picture, five moments (the home page section) ---------- */
// 22 Dec 2026 (client: "add an Itinerary section" on the buggy page): a ride shows its steps here (shared/rides.js), in the same frame
const TL = RICH ? A.TIMELINE : RD && RD.steps ? RD.steps.map((s, i) => ({ t: 'Step ' + (i + 1), k: s[0], h: s[1], p: s[2], img: P(s[3]) })) : [], evePh = $('#evePh'), eveList = $('#eveList');
if (RD && TL.length) { $('#eveEb').textContent = 'Itinerary'; $('#eveH').innerHTML = 'Your ride, <span class="soft">step by step.</span>'; $('#eve').classList.add('eve--steps'); }
evePh.innerHTML = TL.map((s) => '<img src="' + s.img + '" alt="' + esc(s.h) + '" loading="lazy">').join('') + '<span class="eve__time">' + ICO(RD ? 'compass' : 'clock') + '<b id="eveTime"></b></span>';
eveList.innerHTML = TL.map((s, i) => '<li><button class="eve__step" data-eve="' + i + '"><small>' + s.t + '</small><b>' + esc(s.h) + '</b><span>' + esc(s.p) + '</span></button></li>').join('');
const eImgs = $$('img', evePh), eSteps = $$('.eve__step', eveList);
function eve(i) { eImgs.forEach((im, k) => im.classList.toggle('is-on', k === i)); eSteps.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.style.setProperty('--p', 0); b.setAttribute('aria-pressed', String(k === i)); }); $('#eveTime').textContent = TL[i].k || TL[i].t; }
const ec = TL.length ? A.cycle(TL.length, 4200, eve) : { go() {}, pause() {} }; ec.onProgress = (p, i) => eSteps[i].style.setProperty('--p', p.toFixed(3));
eveList.addEventListener('click', (e) => { const b = e.target.closest('[data-eve]'); if (b) ec.go(+b.dataset.eve); });
let eHover = false, eSeen = false; const eSync = () => ec.pause(eHover || !eSeen || busy());
$('#eve').addEventListener('mouseenter', () => { eHover = true; eSync(); }); $('#eve').addEventListener('mouseleave', () => { eHover = false; eSync(); });
new IntersectionObserver((es) => { eSeen = es[0].isIntersecting; eSync(); }, { threshold: 0.4 }).observe($('#eve'));
if (TL.length) eve(0); eSync();

/* ---------- included, not included, add-ons, good to know, questions, the full guide ---------- */
$('#incYes').innerHTML = INCLUDED.map((x) => '<li>' + ICO('check') + '<span>' + esc(x) + '</span></li>').join('');
$('#incNo').innerHTML = EXCLUDED.map((x) => '<li>' + ICO('x') + '<span>' + esc(x) + '</span></li>').join('');
// the add-ons of the page (1 Dec 2026): the same six cards as in the booking card, larger, with the same counters
$('#tAdds').innerHTML = ADDONS.map(xCard).join(''); xSync();
$('#tKnow').innerHTML = KNOW.map(([ic, h, list]) => '<li><i class="ic">' + ICO(ic) + '</i><h3>' + h + '</h3><ul>' + list.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></li>').join('');
$('#evening').hidden = !TL.length; $('#included').hidden = !INCLUDED.length; $('#incNoBox').hidden = !EXCLUDED.length; $('#addons').hidden = !ADDONS.length; $('#know').hidden = !KNOW.length; $('#guide').hidden = !GUIDE.length;
if (RD && KNOW.length) { $('#knowEb').textContent = 'Before you go'; $('#knowH').textContent = 'Who can ride, safety and what to bring.'; }
$('#tHlList').innerHTML = HL.map((x) => '<li>' + ICO('circle-check') + '<span>' + esc(x) + '</span></li>').join(''); $('#highlights').hidden = !HL.length;
if (!RICH) { const hl = PG.k === 'h' && !TKT; $('#incEb').textContent = hl ? 'On this tour' : 'In the price'; $('#incYesH').textContent = hl ? 'Highlights' : 'What\'s included'; $('#incH').innerHTML = hl ? 'What you see and do.' : EXCLUDED.length ? 'What is in the price, <span class="soft">and what is not.</span>' : 'What is in the price.';
  $('#faqH').textContent = 'The questions guests ask before they book.'; $('#faqWa').href = waLink('Hi, I have a question about ' + NAME);
  $('#alsoEb').textContent = KIND[2]; $('#alsoH').textContent = KIND[3]; $('#alsoAllT').textContent = 'All ' + KIND[0].toLowerCase(); $('#alsoAll').href = A.catPage(T.cat === 'transfer' ? 'all' : A.inFilter(T, 'yacht') ? 'yacht' : T.cat); $('#also').hidden = !ALSO.length; }
if (TKT) {                                          // the tickets page: the names of its parts are the client's (4 Dec 2026)
  $('#incEb').textContent = 'Inclusions & Exclusions'; $('#incH').innerHTML = EXCLUDED.length ? 'What the ' + (CRU ? 'cruise' : YA ? 'hire' : 'ticket') + ' includes, <span class="soft">and what it does not.</span>' : 'What the ' + (CRU ? 'cruise' : YA ? 'hire' : 'ticket') + ' includes.';
  $('#knowEb').textContent = 'Know before you go'; $('#knowH').textContent = CRU ? 'What to know before you board.' : YA ? 'What to know before you sail.' : 'What to know before your visit.'; $('#faqEb').textContent = 'FAQs';
  if (TK.more) $('#aboutLede').insertAdjacentHTML('afterend', '<p class="lede">' + esc(TK.more) + '</p>');
  // 5 Dec 2026 (client): the place on Google Maps. The frame is Google's own embed of a search for the place (no key); it loads
  // when the visitor comes near it. The button opens the same place in Google Maps.
  if (MAP) { const q = encodeURIComponent(MAP.q); $('#map').hidden = false; $('#mapName').textContent = MAP.name; $('#mapAddr').textContent = MAP.addr || ''; $('#mapHow').textContent = MAP.how || ''; $('#mapHow').hidden = !MAP.how;
    $('#mapOpen').href = 'https://www.google.com/maps/search/?api=1&query=' + q;
    $('#mapFrame').innerHTML = '<iframe title="' + esc(MAP.name) + ' on Google Maps" src="https://www.google.com/maps?q=' + q + '&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>'; } }
const faq = $('#tFaq'); faq.innerHTML = QA.map(([q, a]) => '<details><summary>' + esc(q) + '<i></i></summary><p>' + esc(a) + '</p></details>').join('');
const fAll = $$('details', faq); fAll.forEach((d) => d.addEventListener('toggle', () => { if (d.open) fAll.forEach((o) => { if (o !== d) o.open = false; }); }));
$('#tGuide').innerHTML = GUIDE.map(([h, p, list]) => '<h3>' + esc(h) + '</h3>' + (p ? '<p>' + esc(p) + '</p>' : '') + (list ? '<ul>' + list.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '')).join('');

if (CT) { ctKey = ''; ctPage(); }                    // after the general parts above: the texts of the chosen tour

/* ---------- "on this page": chips that jump to a part and show where you are ---------- */
/* 4 Dec 2026 (client, tickets): six tabs, each scrolls to its part: Overview, Highlights, Inclusions & Exclusions, Know Before You Go,
   FAQs, Reviews (in the order of the page). A part without content has no tab. 5 Dec 2026: a seventh, Google Maps. */
const PARTS = (CT ? [['about', 'Overview'], ['included', 'What\'s Included'], ['route', AIR ? 'How It Works' : 'Itinerary'], ['compare', 'Tour Options'], ['know', 'Before You Go'], ['questions', 'FAQs'], ['proof', 'Reviews']] : TKT ? [['about', 'Overview'], ['highlights', 'Highlights'], ['included', 'Inclusions & Exclusions'], ['know', 'Know Before You Go'], ['map', 'Google Maps'], ['questions', 'FAQs'], ['proof', 'Reviews']] : [['about', 'Overview'], ['evening', RD ? 'Itinerary' : 'Hour by hour'], ['included', !RICH && PG.k === 'h' ? 'Highlights' : 'Included'], ['addons', 'Add-ons'], ['know', RD ? 'Before You Go' : 'Good to know'], ['questions', 'Questions'], ['proof', 'Reviews']]).filter(([id]) => { const el = document.getElementById(id); return el && (CT || !el.hidden); });
const tNav = $('#tNav'); tNav.innerHTML = PARTS.map(([id, l], i) => '<a class="chip' + (i ? '' : ' is-on') + '" href="#' + id + '" data-part="' + id + '">' + l + '</a>').join(''); if (CT) { ctKey = ''; ctPage(); }   // the tabs of parts the chosen tour does not have are hidden
(function () { const chips = $$('.chip', tNav), seen = new Map();
  const io = new IntersectionObserver((es) => { es.forEach((e) => seen.set(e.target.id, e.isIntersecting)); const cur = PARTS.map((p) => p[0]).filter((id) => seen.get(id))[0]; if (!cur) return; chips.forEach((c) => c.classList.toggle('is-on', c.dataset.part === cur));
    // the row of tabs moves sideways to keep the tab of the part on screen in view (the page itself is not moved)
    const on = chips.filter((c) => c.dataset.part === cur)[0]; if (on && tNav.scrollWidth > tNav.clientWidth + 1) tNav.scrollTo({ left: on.getBoundingClientRect().left - tNav.getBoundingClientRect().left + tNav.scrollLeft - (tNav.clientWidth - on.offsetWidth) / 2, behavior: RM ? 'instant' : 'smooth' }); }, { rootMargin: '-30% 0px -55% 0px' });
  PARTS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); }); })();

/* ---------- reviews: the deck of the home page ---------- */
const deck = $('#deck'), R = A.REVIEWS; let top = 0;
deck.innerHTML = R.map((r) => '<blockquote>' + ICO('quote') + '<p>"' + esc(r.q) + '"</p><footer><i>' + esc(r.i) + '</i>' + esc(r.n) + '<span>· Google</span></footer></blockquote>').join('') + '<span class="deck__hint">Tap the card for the next review ' + ICO('arrow-right') + '</span>';
const dcards = $$('blockquote', deck);
function lay() { dcards.forEach((c, k) => { const d = ((k - top) % R.length + R.length) % R.length; c.style.zIndex = String(R.length - d); c.style.transform = 'translateY(' + d * 14 + 'px) scale(' + (1 - d * 0.045) + ') rotate(' + (d === 0 ? 0 : d % 2 ? 1.6 : -1.6) + 'deg)'; c.style.opacity = d > 2 ? '0' : '1'; c.setAttribute('aria-hidden', String(d !== 0)); }); }
function flip() { const c = dcards[top]; c.style.transform = 'translateX(60%) rotate(14deg)'; c.style.opacity = '0'; top = (top + 1) % R.length; setTimeout(lay, RM ? 0 : 260); }
deck.addEventListener('click', flip); lay();
let dSeen = false; new IntersectionObserver((es) => { dSeen = es[0].isIntersecting; }, { threshold: 0.5 }).observe(deck);
if (!RM) setInterval(() => { if (dSeen && !deck.matches(':hover') && !busy()) flip(); }, 5200);

/* ---------- more safaris: the tour cards of the home page ---------- */
$('#alsoCards').innerHTML = ALSO.map(bySlug).filter(Boolean).map((t, i) => A.cardHTML(t, i)).join('');
A.onCurrency(() => { $('#alsoCards').innerHTML = ALSO.map(bySlug).filter(Boolean).map((t, i) => A.cardHTML(t, i)).join(''); });

/* ---------- footer, and the links that belong to the home page ---------- */
A.mountFoot($('#foot'));
(function () { const groups = $$('.fgrp'), wide = matchMedia('(min-width:901px)'); const sync = () => groups.forEach((g) => { g.open = wide.matches; }); wide.addEventListener('change', sync); sync();
  groups.forEach((g) => g.addEventListener('toggle', () => { if (g.open && !wide.matches) groups.forEach((o) => { if (o !== g) o.open = false; }); })); })();
function homeLinks(root) { $$('a[href^="#"]', root).forEach((a) => { const h = a.getAttribute('href'); if (h === '#' || document.getElementById(h.slice(1))) return; const f = a.dataset.filter; a.setAttribute('href', HOME + (f ? '?f=' + f : '') + h); a.removeAttribute('data-filter'); }); }
homeLinks($('#foot'));

/* ---------- side menu, with quick booking (as on the home page) ---------- */
const drawer = $('#drawer'), dScrim = $('#dScrim'), menuBtn = $('#menuBtn'); let dLast = null;
const shown = TOURS.filter((t) => t.cat !== 'visa'), low = (k) => Math.min.apply(null, shown.filter((t) => (k === 'abudhabi' ? t.place === 'Abu Dhabi' : t.cat === k)).map((t) => t.price));
const DCARDS = [['safari', 'Desert Safari', 'img/aet-o-desert-safari.jpg'], ['cruise', 'Dhow Cruises', 'img/aet-o-dhow-cruise.jpg'], ['private', 'City Tours', 'img/aet-o-dubai-city-tour.jpg'], ['abudhabi', 'Abu Dhabi', 'img/aet-o-abu-dhabi-city-tour.jpg']];
$('#dGrid').innerHTML = DCARDS.map(([k, l, img]) => '<a class="dcard" href="' + A.catPage(k) + '"><img src="' + P(img) + '" alt="" loading="lazy"><b>' + l + '</b><small>' + money(low(k), 'from ') + '</small></a>').join('');
$('#dSocial').innerHTML = A.socialHTML();
function openDrawer() { dLast = document.activeElement; drawer.hidden = false; dScrim.hidden = false; requestAnimationFrame(() => { drawer.classList.add('is-on'); dScrim.classList.add('is-on'); document.body.classList.add('menu-open'); menuBtn.setAttribute('aria-expanded', 'true'); eSync(); }); $('#dClose').focus(); }
function closeDrawer() { if (drawer.hidden) return; drawer.classList.remove('is-on'); if (sheet.hidden) dScrim.classList.remove('is-on'); document.body.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); setTimeout(() => { drawer.hidden = true; if (sheet.hidden) dScrim.hidden = true; }, 450); if (dLast && dLast.focus) dLast.focus(); eSync(); }
menuBtn.addEventListener('click', openDrawer); $('#dClose').addEventListener('click', closeDrawer);
drawer.addEventListener('click', (e) => { if (e.target.closest('a[href]')) closeDrawer(); });
const qbTour = $('#qbTour'), qbDate = $('#qbDate'), qbGuests = $('#qbGuests');
function fillQb() { const cur = qbTour.value || THIS; qbTour.innerHTML = A.CATS.map(([k, l]) => '<optgroup label="' + l + '">' + TOURS.filter((t) => t.cat === k).map((t) => '<option value="' + t.slug + '">' + esc(A.nameOf(t)) + ' · ' + AED(t.price) + '</option>').join('') + '</optgroup>').join(''); qbTour.value = cur; }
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
A.onCurrency(() => { fillCur(); fillQb(); });
document.addEventListener('keydown', (e) => {
  if (!lb.hidden) { if (e.key === 'Escape') lbClose(); else if (e.key === 'ArrowLeft') lbShow(lbi - 1); else if (e.key === 'ArrowRight') lbShow(lbi + 1); return; }
  if (e.key !== 'Escape') return; if (!sheet.hidden) closeSheet(); else if (!drawer.hidden) closeDrawer(); });

/* ---------- the rest ---------- */
new MutationObserver(eSync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
A.fill(); A.reveal(); A.paint(); // 20 Dec 2026 (client): the bar with the chosen booking and its price stands at the bottom of the screen on every booking page
const BOOKS = HASPK || (!!FM && !FM.none);
A.stickyAfter($('#buy'), { always: BOOKS });
if (!HASPK && A.waysOf(T).indexOf('arrival') > -1) $('#buyGo').textContent = 'Book now · pay on arrival';   // 22 Dec 2026: only a product that keeps payments says so (yachts, rides, the airport transfer)
if (BOOKS) { $('#sticky .show-s').textContent = 'Book now'; if (!HASPK) $('#sticky .hide-s').textContent = 'Book now'; $('#sticky .sticky__info').setAttribute('aria-label', 'Your booking. Change it in the booking card'); }
const nav = $('#nav'); const onScroll = () => nav.classList.toggle('is-solid', scrollY > 40); addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
