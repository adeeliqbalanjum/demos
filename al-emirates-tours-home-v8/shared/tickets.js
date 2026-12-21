/* Al Emirates Tours · V8 · the settings of a ticket product (7 Dec 2026, client: the third message on the tickets form)
   The client asked how three things will look in the WordPress product editor: ticket options (any number, each with its name and
   prices), time slots (generated at 30 or 60 minutes, ticked per product) and Private Transfer prices (per product and per ticket
   option). This file is the ONE place those settings live in the prototype:
   - the tickets page (tour.js) draws its form from them, nothing about them is written in the page code;
   - the product settings preview (product-settings.html) edits them and saves them in this browser (localStorage), so a change
     made there shows on the tickets page. In WordPress the same fields are saved with the product.
   Shape of the settings of one product:
     { v: 1,
       types: [{ n: 'Standard', a: 199, c: 199 }, ...],                   ticket options: name, adult price, child price (AED). One = no choice shown
       slots: { step: 60, fmt: 12, on: ['09:00', '10:00', ...] },         interval in minutes, 12 or 24 hour display, the ticked times (24 hour)
       tr:    { on: true, veh: [{ n: '7 Seater', on: true, p: 200, by: [null, 100, null] }, ...] },
                                                                          transfer: offered or not; per vehicle: offered, the price, and a price
                                                                          per ticket option (same order as types; null = the vehicle's price)
       map:   { q, name, addr, how } }                                    the place for Google Maps
   11 Dec 2026 (client: the cruise form). A CRUISE product (the cruise category, adults and children on its live form) keeps its
   settings here too, with three differences: its options are the cruise PACKAGES (any number; the page shows them in ONE selection
   box), it has no time slots (the calendar asks for the date only) but a BOARDING TIME ("board": '20:00'), and it may offer a
   SHARED TRANSFER at one fixed price ("shared": { on, p, per }; per = 'person' or 'booking').
   Cruise starting values: Normal Cruise = the prices of the live form (adult AED 129, child AED 99); the other four names are the
   client's own list, THEIR PRICES ARE EXAMPLES. Boarding 8:00 PM is the time of the live form and of his message. Shared transfer
   AED 30 per person: he wrote "30 or 35" and did not say per person or per booking, so both are a setting.
   13 Dec 2026 (client: the yacht form, the fourth form). A YACHT product (a boat hired by the hour, with its entry in PRODUCTS below)
   keeps its settings here too, in a block of its own:
     yacht: { max: 8,                      the most guests on board (the customer cannot choose more)
              split: true, maxA: 8, maxC: 8,   two boxes (adults, children) with a limit each, or ONE box "Guests" (split: false)
              ft: 36, loc: 'Dubai Marina', the length in feet and the place: with "max" and "rate" they fill the four boxes on the page
              rate: 459,                   the price of ONE hour (AED). Adults and children do not change the price
              hours: [{ h: 1, on: true, p: null }, ...] }   the durations 1 to 8 hours: offered or not, and an OWN price for a duration
                                           (null = hours x rate; the client's example "3 hours = AED 1,200" is an own price)
   Its time slots are the DEPARTURE times (the same generator as a ticket product), its Private Transfer the same table. "types"
   holds one line (the hire, at the hourly rate) so the rest of the shape stays the same.
   Yacht starting values (36 FT): 36 feet, Dubai Marina, AED 459 per hour and 8 guests are the company's own live page and booking
   form (read 13 Dec 2026; its text also says "up to 10 guests", and its listing says "from AED 399"). The durations 1 to 6 hours
   are the client's message. THE DEPARTURE TIMES (every hour, 9:00 AM to 9:00 PM) ARE EXAMPLES: his page says "flexible timing".
   STARTING VALUES. Standard AED 199 is the price of the company's live form. Prime 279 and Non-Prime 229 are EXAMPLES (the company
   sent the names, no prices). The vehicle prices are a STAND-IN: the "DXB Airport Transfer" line of each vehicle's own booking form
   on the live site (read 30 Nov 2026). The 7 Seater at AED 100 with the Prime ticket is the company's own example of 5 Dec 2026. */
(function () {
  /* 16 Dec 2026 (client: the private city tour form, the fifth form). A CITY product keeps its settings in a block of its own:
       city: { locs: [{ id, n, cmp }], veh: [{ n, max, pic }], tours: [{ n, loc, dur, last, p: [price per vehicle], sum, best, inc, exc,
               start, route, end, note, plan, know }] }          (every field is explained in shared/city.js, where the starting values are)
     Its time slots are the generator of the ticket product; a tour may carry a latest start ("last"), so a ten-hour day cannot be
     booked for the late afternoon. It has no separate Private Transfer (pick-up and drop-off are in the price) and no map. */
  const CITY = window.AET_CITY || {};
  // 20 Dec 2026: the city block got the other vehicles of the fleet and "show" (how many vehicles stand as cards). Settings saved in a
  // browser before that day carry the two vehicles only, so they are left aside and the new starting values show (rev).
  const CITYREV = 3;   // 22 Dec 2026: 3 = the tours carry a film, the Dubai City Tour its itinerary and the whole fleet
  const FLEET = [['7 Seater', 200], ['Fortuner', 300], ['Lexus', 350], ['Nissan Patrol', 399], ['Luxury GMC', 400], ['Land Cruiser', 400], ['15 Seater Coach', 450], ['Prado', 500], ['Mercedes Benz Viano', 500], ['28 Seater Coaster', 900], ['37 Seater Coach', 1200], ['53 Seater Coach', 1800]];
  // the company's own product picture of each vehicle (300 px copies, taken from alemiratestours.com on Adeel's OK, 5 Dec 2026)
  const PICS = { Fortuner: 'img/aet-t-private-city-tour-by-fortuner.jpg', '7 Seater': 'img/fleet-7-seater.jpg', Lexus: 'img/fleet-lexus.jpg', 'Nissan Patrol': 'img/fleet-nissan-patrol.jpg', 'Luxury GMC': 'img/fleet-luxury-gmc.jpg', 'Land Cruiser': 'img/fleet-land-cruiser.jpg', '15 Seater Coach': 'img/fleet-15-seater-coach.jpg', Prado: 'img/fleet-prado.jpg', 'Mercedes Benz Viano': 'img/fleet-mercedes-benz-viano.jpg', '28 Seater Coaster': 'img/fleet-28-seater-coaster.jpg', '37 Seater Coach': 'img/fleet-37-seater-coach.jpg', '53 Seater Coach': 'img/fleet-53-seater-coach.jpg' };
  // what a product starts with beyond its live form: [name, adult, child, { vehicle: price with this option }]; no entry = one ticket
  const PRODUCTS = {
    'burj-khalifa-at-the-top-tickets': {
      // 12 Dec 2026 (Adeel: "lets try 4 options"): Fast Track added as the fourth card. Its price (AED 329) is an EXAMPLE too.
      types: [['Standard'], ['Prime', 279, 279, { '7 Seater': 100 }], ['Non-Prime', 229, 229], ['Fast Track', 329, 329]],
      // the address of the tower; the way in and the metro line are from the company's page ("How to Reach")
      map: { q: 'Burj Khalifa', name: 'Burj Khalifa, At the Top', addr: '1 Sheikh Mohammed bin Rashid Boulevard, Downtown Dubai', how: 'The way in is through Dubai Mall. By metro: the Red Line to Burj Khalifa / Dubai Mall station.' },
    },
    // 11 Dec 2026: the five package names are the client's; only the first carries real prices (his live form), the rest are examples.
    // The place is the district his own list names ("cruise along Dubai Marina"); the exact boarding point is his to give.
    'dhow-cruise-marina': {
      types: [['Normal Cruise'], ['Standard Cruise', 149, 119], ['Prime Cruise', 179, 149], ['VIP Cruise', 249, 199], ['Premium Cruise', 299, 249]],
      shared: 30,
      map: { q: 'Dubai Marina', name: 'Dubai Marina', addr: 'Dubai Marina, Dubai', how: '' },
    },
    // 13 Dec 2026: the first yacht. Feet, place and the limit of 8 are the company's page and form; the departure point is its
    // "Yacht Specifications" line. The hourly price is the line of its live booking form (no "rate" here = that line).
    '36-ft-yacht': {
      yacht: { max: 8, ft: 36, loc: 'Dubai Marina', hours: [1, 2, 3, 4, 5, 6], from: '09:00', to: '21:00' },
      map: { q: 'Dubai Marina', name: 'Dubai Marina', addr: 'Dubai Marina / Jumeirah Beach Residence (JBR), Dubai', how: '' },
    },
    // 15 Dec 2026 (client: "for a 40 ft yacht the data changes, the cards, the adults limit, right?"): the five other yachts, each
    // from its OWN live page as read on 15 Dec 2026 (guests, feet, departure point, packages); the hourly price is its own live form.
    // 42 FT pages: "choose 1hr, 2hr, 3hr or 4hr". 101 FT page: "Minimum 2 hours". 62 and 66 FT pages name no departure point and no
    // packages: location "Dubai", no map, 1 to 6 hours. The departure times (9:00 AM to 9:00 PM) are EXAMPLES on every yacht.
    '42-ft-yacht': {
      yacht: { max: 12, ft: 42, loc: 'Dubai Marina', hours: [1, 2, 3, 4], from: '09:00', to: '21:00' },
      map: { q: 'Dubai Marina', name: 'Dubai Marina', addr: 'Dubai Marina / Jumeirah Beach Residence (JBR), Dubai', how: '' },
    },
    '42-ft-sport-yacht-up-to-12-people': {
      yacht: { max: 12, ft: 42, loc: 'Dubai Marina', hours: [1, 2, 3, 4], from: '09:00', to: '21:00' },
      map: { q: 'Dubai Marina', name: 'Dubai Marina', addr: 'Dubai Marina / Jumeirah Beach Residence (JBR), Dubai', how: '' },
    },
    '62-ft-yacht-up-to-20-people': { yacht: { max: 20, ft: 62, loc: 'Dubai', hours: [1, 2, 3, 4, 5, 6], from: '09:00', to: '21:00' } },
    '66-ft-yacht-up-to-25-people': { yacht: { max: 25, ft: 66, loc: 'Dubai', hours: [1, 2, 3, 4, 5, 6], from: '09:00', to: '21:00' } },
    '101-ft-yacht-up-to-50-people': {
      yacht: { max: 50, ft: 101, loc: 'Dubai Marina', hours: [2, 3, 4, 5, 6], from: '09:00', to: '21:00' },
      map: { q: 'Dubai Marina', name: 'Dubai Marina', addr: 'Dubai Marina, Dubai', how: '' },
    },
  };
  const YHOURS = [1, 2, 3, 4, 5, 6, 7, 8];             // the durations a yacht can offer, in hours
  const KEY = (slug) => 'aet-product-settings:' + slug;
  const pad = (n) => (n < 10 ? '0' : '') + n;
  // '9:00 AM' or '14:30' -> '09:00' / '14:30'
  const parse = (s) => { const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i.exec(String(s).trim()); if (!m) return null; let h = +m[1]; const ap = (m[3] || '').toUpperCase(); if (ap === 'PM' && h < 12) h += 12; if (ap === 'AM' && h === 12) h = 0; return h > 23 || +m[2] > 59 ? null : pad(h) + ':' + m[2]; };
  // '14:00' -> '2:00 PM' (12) or '14:00' (24)
  const fmt = (hm, f) => { const h = +hm.slice(0, 2), m = hm.slice(3); return +f === 24 ? hm : (h % 12 || 12) + ':' + m + (h < 12 ? ' AM' : ' PM'); };
  // every time of the day at the interval: 24 times at 60 minutes, 48 at 30
  const gen = (step) => { const out = []; for (let t = 0; t < 1440; t += step) out.push(pad(Math.floor(t / 60)) + ':' + pad(t % 60)); return out; };
  const tour = (slug) => (window.AET_TOURS || []).find((t) => t.slug === slug) || null;
  const form = (slug) => (window.AET_FORMS || {})[slug] || null;
  const bare = (name) => name.replace(/\s+tickets?\b/ig, '').replace(/\s+/g, ' ').trim();
  // a ticket product with adults (and children) on its live form: the products the tickets form holds for
  const guests = (slug, cat) => { const t = tour(slug), f = form(slug); return !!t && t.cat === cat && !!f && !f.none && !!f.l && f.l.some((x) => /^adult/i.test(x[0])); };
  const isTicket = (slug) => guests(slug, 'tickets');
  // 11 Dec 2026: a cruise product with adults (and children) on its live form: the products the cruise form holds for
  // The form is set up product by product (the client goes one page at a time): a cruise takes it once it has its entry in PRODUCTS
  // above (its packages, its boarding time). The first one is Dhow Cruise Marina; the other cruises keep their page until then.
  const isCruise = (slug) => guests(slug, 'cruise') && !!PRODUCTS[slug];
  // 13 Dec 2026: a yacht: a boat of the cruise category with a booking form on the live site and its entry (a "yacht" block) above
  const isYacht = (slug) => { const t = tour(slug), f = form(slug); return !!t && t.cat === 'cruise' && !!f && !f.none && !!(PRODUCTS[slug] || {}).yacht; };
  const isCity = (slug) => { const t = tour(slug), f = form(slug); return !!t && !!f && !f.none && !!CITY[slug]; };
  const title = (slug) => (CITY[slug] ? CITY[slug].name : (tour(slug) || {}).name || '');   // the name the page shows
  const kind = (slug) => (isCity(slug) ? 'city' : isYacht(slug) ? 'yacht' : isCruise(slug) ? 'cruise' : isTicket(slug) ? 'ticket' : '');
  const hWord = (h) => h + (h === 1 ? ' hour' : ' hours');
  // the price of a duration: its own price where one is set, else hours x the hourly rate
  const hPrice = (y, x) => (num(x.p) ? x.p : Math.round(x.h * y.rate * 100) / 100);
  function defaults(slug) {
    const t = tour(slug), f = form(slug) || {}, l = f.l || [], ad = l.find((x) => /^adult/i.test(x[0])), ch = l.find((x) => /^child/i.test(x[0]));
    const a0 = ad ? ad[1] : t ? t.price : 0, c0 = ch ? ch[1] : a0, p = PRODUCTS[slug] || {}, ty = p.types || [['Standard']];
    const times = (f.t || []).filter((x) => f.t.length > 1 || !/^12:00 (AM|PM)$/.test(x)).map(parse).filter(Boolean);   // a lone "12:00" on the live form is a filler, not a time
    const cr = isCruise(slug), out = { v: 1,
      types: ty.map((o) => ({ n: o[0], a: o[1] != null ? o[1] : a0, c: o[2] != null ? o[2] : c0 })),
      slots: cr ? { step: 60, fmt: 12, on: [] } : { step: times.some((x) => x.slice(3) !== '00') ? 30 : 60, fmt: 12, on: times.slice().sort() },
      tr: { on: true, veh: FLEET.map((v) => ({ n: v[0], on: true, p: v[1], by: ty.map((o) => (o[3] && o[3][v[0]] != null ? o[3][v[0]] : null)) })) },
      map: p.map ? Object.assign({}, p.map) : { q: t ? bare(t.name) + ', ' + (t.dest || 'Dubai') : '', name: t ? bare(t.name) : '', addr: t ? t.dest || 'Dubai' : '', how: '' } };
    // a cruise: the one time of its live form is its boarding time; a shared transfer at one fixed price
    if (cr) { out.board = times[0] || ''; out.shared = { on: true, p: p.shared != null ? p.shared : 30, per: 'person' }; }
    // a yacht: its block, the hire as the one line of "types", and its departure times (every hour between "from" and "to")
    if (isYacht(slug) && !p.map) out.map = { q: '', name: '', addr: '', how: '' };   // no departure point known: the page shows no map until one is typed in
    if (isYacht(slug)) { const y = p.yacht, rate = y.rate != null ? y.rate : l.length ? l[0][1] : t.price, max = y.max || f.max || 8;
      out.yacht = { max, split: y.split !== false, maxA: y.maxA || max, maxC: y.maxC != null ? y.maxC : max, ft: y.ft, loc: y.loc, rate, hours: YHOURS.map((h) => ({ h, on: (y.hours || [1, 2, 3, 4, 5, 6]).indexOf(h) > -1, p: (y.own || {})[h] != null ? y.own[h] : null })) };
      out.types = [{ n: 'Yacht hire', a: rate, c: rate }]; out.tr.veh.forEach((v) => { v.by = [null]; });
      out.slots = { step: 60, fmt: 12, on: gen(60).filter((x) => x >= (y.from || '09:00') && x <= (y.to || '21:00')) }; }
    if (isCity(slug)) { const c = JSON.parse(JSON.stringify(CITY[slug]));
      out.city = { rev: CITYREV, show: c.show || 2, locs: c.locs, veh: c.veh, tours: c.tours };
      // 21 Dec 2026: the Shared Tour of a city product (adult and child price); the Private Tour is the rest of the block
      if (c.shared) out.city.shared = { on: true, a: c.shared.a, c: c.shared.c };
      out.slots = { step: 60, fmt: 12, on: gen(60).filter((x) => x >= c.from && x <= c.to) };
      out.types = [{ n: c.name, a: 0, c: 0 }]; out.tr.on = false; out.tr.veh.forEach((v) => { v.by = [null]; }); out.map = { q: '', name: '', addr: '', how: '' }; }
    return out;
  }
  const num = (x) => typeof x === 'number' && isFinite(x) && x >= 0;
  const valid = (s) => !!s && s.v === 1 && Array.isArray(s.types) && s.types.length > 0 && s.types.every((o) => o && typeof o.n === 'string' && o.n.trim() && num(o.a) && num(o.c))
    && !!s.slots && (s.slots.step === 30 || s.slots.step === 60) && Array.isArray(s.slots.on) && s.slots.on.every((x) => /^\d\d:\d\d$/.test(x))
    && !!s.tr && Array.isArray(s.tr.veh) && s.tr.veh.every((v) => v && typeof v.n === 'string' && num(v.p) && Array.isArray(v.by)) && !!s.map
    && (s.board == null || s.board === '' || /^\d\d:\d\d$/.test(s.board))
    && (s.shared == null || (typeof s.shared === 'object' && num(s.shared.p) && (s.shared.per === 'person' || s.shared.per === 'booking')))
    && (s.yacht == null || validYacht(s.yacht)) && (s.city == null || validCity(s.city));
  const str = (x) => typeof x === 'string', rows = (l, n) => Array.isArray(l) && l.every((r) => Array.isArray(r) && r.length === n && r.every(str));
  const validCity = (c) => typeof c === 'object' && Array.isArray(c.locs) && c.locs.length > 0 && c.locs.every((l) => l && str(l.id) && str(l.n) && !!l.n.trim())
    && Array.isArray(c.veh) && c.veh.length > 0 && c.veh.every((v) => v && str(v.n) && !!v.n.trim() && whole(v.max) && v.max >= 1 && v.max <= 100)
    && Array.isArray(c.tours) && c.tours.length > 0 && c.tours.every((t) => t && str(t.n) && !!t.n.trim() && c.locs.some((l) => l.id === t.loc) && Array.isArray(t.p) && t.p.length === c.veh.length
      && t.p.every((p) => p == null || (num(p) && p > 0)) && t.p.some(num) && Array.isArray(t.inc) && t.inc.every(str) && Array.isArray(t.exc) && t.exc.every(str) && rows(t.route, 3) && rows(t.plan, 3) && rows(t.know, 2))
    && c.locs.every((l) => c.tours.some((t) => t.loc === l.id))
    && (c.shared == null || (typeof c.shared === 'object' && typeof c.shared.on === 'boolean' && (!c.shared.on || (num(c.shared.a) && c.shared.a > 0 && num(c.shared.c) && c.shared.c >= 0))));   // an unticked Shared Tour may be empty
  const whole = (x) => typeof x === 'number' && isFinite(x) && x === Math.floor(x);
  const validYacht = (y) => typeof y === 'object' && whole(y.max) && y.max >= 1 && y.max <= 500 && whole(y.maxA) && y.maxA >= 1 && y.maxA <= y.max && whole(y.maxC) && y.maxC >= 0 && y.maxC <= y.max
    && num(y.ft) && y.ft > 0 && typeof y.loc === 'string' && !!y.loc.trim() && num(y.rate) && y.rate > 0 && Array.isArray(y.hours) && y.hours.some((x) => x && x.on)
    && y.hours.every((x) => x && whole(x.h) && x.h >= 1 && x.h <= 24 && (x.p == null || (num(x.p) && x.p > 0)));
  function load(slug) { try { const s = JSON.parse(localStorage.getItem(KEY(slug)) || 'null'); return valid(s) && !(s.city && s.city.rev !== CITYREV) ? s : null; } catch (e) { return null; } }
  function save(slug, s) { if (!valid(s)) return false; try { localStorage.setItem(KEY(slug), JSON.stringify(s)); return true; } catch (e) { return false; } }
  function clear(slug) { try { localStorage.removeItem(KEY(slug)); } catch (e) { /* nothing saved */ } }
  // the settings in the words of the tickets page (tour.js): types with their own transfer prices, the product's vehicle prices,
  // the vehicles that are not offered, the place
  function toPage(s) {
    const known = FLEET.map((v) => v[0]), veh = s.tr.veh.filter((v) => known.indexOf(v.n) > -1), fleet = {}; veh.forEach((v) => { fleet[v.n] = v.p; });
    return { types: s.types.map((o, i) => { const by = {}; veh.forEach((v) => { if (num(v.by[i])) by[v.n] = v.by[i]; }); return [o.n.trim(), o.a, o.c, by]; }),
      fleet, off: known.filter((n) => !veh.some((v) => v.n === n && v.on)), noTr: !s.tr.on, map: s.map,
      times: s.slots.on.slice().sort().map((x) => fmt(x, s.slots.fmt)),
      board: s.board ? fmt(s.board, s.slots.fmt) : '', shared: s.shared && s.shared.on ? { p: s.shared.p, per: s.shared.per } : null };
  }
  // 13 Dec 2026: a yacht in the words of the page: its durations stand where a ticket product has its options
  // ([name, price, price, {}, hours, own price or not]), and "y" carries the limits and the facts
  function toPageYacht(s) { const out = toPage(s), y = s.yacht;
    out.types = y.hours.filter((x) => x.on).sort((a, b) => a.h - b.h).map((x) => [hWord(x.h), hPrice(y, x), hPrice(y, x), {}, x.h, num(x.p)]);
    out.y = { max: y.max, split: !!y.split, maxA: Math.min(y.maxA, y.max), maxC: y.split ? Math.min(y.maxC, y.max) : 0, ft: y.ft, loc: y.loc.trim(), rate: y.rate };
    return out; }
  // 16 Dec 2026: a city product in the words of the page: "cy" carries the choices; the time slots keep their 24 hour value beside the words
  function toPageCity(s) { const out = toPage(s); out.noTr = true;
    out.cy = { show: s.city.show || 2, shared: s.city.shared && s.city.shared.on ? { a: s.city.shared.a, c: s.city.shared.c } : null, locs: s.city.locs, veh: s.city.veh, tours: s.city.tours, slots: s.slots.on.slice().sort().map((x) => [x, fmt(x, s.slots.fmt)]) }; return out; }
  window.AET_TICKETS = { CITY, isCity, title, FLEET, PICS, PRODUCTS, YHOURS, parse, fmt, gen, isTicket, isCruise, isYacht, kind, hWord, hPrice, defaults, valid, load, save, clear, toPage: (s) => (s.city ? toPageCity(s) : s.yacht ? toPageYacht(s) : toPage(s)), tour, form };
})();
