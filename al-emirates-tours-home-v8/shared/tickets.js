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
   STARTING VALUES. Standard AED 199 is the price of the company's live form. Prime 279 and Non-Prime 229 are EXAMPLES (the company
   sent the names, no prices). The vehicle prices are a STAND-IN: the "DXB Airport Transfer" line of each vehicle's own booking form
   on the live site (read 30 Nov 2026). The 7 Seater at AED 100 with the Prime ticket is the company's own example of 5 Dec 2026. */
(function () {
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
  };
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
  const kind = (slug) => (isCruise(slug) ? 'cruise' : isTicket(slug) ? 'ticket' : '');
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
    return out;
  }
  const num = (x) => typeof x === 'number' && isFinite(x) && x >= 0;
  const valid = (s) => !!s && s.v === 1 && Array.isArray(s.types) && s.types.length > 0 && s.types.every((o) => o && typeof o.n === 'string' && o.n.trim() && num(o.a) && num(o.c))
    && !!s.slots && (s.slots.step === 30 || s.slots.step === 60) && Array.isArray(s.slots.on) && s.slots.on.every((x) => /^\d\d:\d\d$/.test(x))
    && !!s.tr && Array.isArray(s.tr.veh) && s.tr.veh.every((v) => v && typeof v.n === 'string' && num(v.p) && Array.isArray(v.by)) && !!s.map
    && (s.board == null || s.board === '' || /^\d\d:\d\d$/.test(s.board))
    && (s.shared == null || (typeof s.shared === 'object' && num(s.shared.p) && (s.shared.per === 'person' || s.shared.per === 'booking')));
  function load(slug) { try { const s = JSON.parse(localStorage.getItem(KEY(slug)) || 'null'); return valid(s) ? s : null; } catch (e) { return null; } }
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
  window.AET_TICKETS = { FLEET, PICS, PRODUCTS, parse, fmt, gen, isTicket, isCruise, kind, defaults, valid, load, save, clear, toPage, tour, form };
})();
