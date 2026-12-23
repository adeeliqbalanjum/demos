/* Al Emirates Tours · V8 · preview of the WordPress product settings (7 Dec 2026, client: tickets form round 3)
   The box "Ticket booking settings" of a ticket product, working: ticket options (add, edit, remove, order), time slots (generated
   at 30 or 60 minutes, ticked per product), Private Transfer (a price per vehicle on this product and per ticket option), the map
   location. "Update" saves the settings of the product in this browser (shared/tickets.js); the preview page of the product
   (tour.html?t=...) then draws its form from them. In WordPress the same fields are saved with the product. No dialogs are used.
   11 Dec 2026 (client: the cruise form). A cruise product has the same box in its own words ("Cruise booking settings"): package
   options in any number (one selection box on the page), a boarding time in place of the time slots (its calendar asks for the
   date only), a Shared Transfer at one fixed price above the Private Transfer, the map.
   13 Dec 2026 (client: the yacht form). A yacht product has the box in its own words ("Yacht booking settings"): the yacht (guests
   on board, length, location, price per hour: the four boxes of its page), the guest limits of the form (adults and children, or
   one number), the durations with an own price where needed, the departure times (the time slots), the Private Transfer, the map. */
(function () {
  const TS = window.AET_TICKETS, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const AED = (v) => 'AED ' + Number(v).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const numOf = (v) => { const s = String(v).trim(); if (s === '') return null; const n = Number(s); return isFinite(n) ? n : NaN; };   // '' = empty, NaN = not a number
  const ok = (n) => typeof n === 'number' && isFinite(n) && n >= 0;
  // 16 Dec 2026 (client: the private city tour). Its box holds the locations, the vehicles with their guest limits and the tours (checkCity, drawCity)
  const ONLY = window.AET_ONLY || null;                // the copy on the client link carries only some product pages
  const LIST = (window.AET_TOURS || []).filter((t) => TS.kind(t.slug) && (!ONLY || ONLY.indexOf(t.slug) > -1)).sort((a, b) => a.name.localeCompare(b.name));
  const main = $('#main');
  if (!LIST.length) { main.innerHTML = '<div class="notice notice--err"><p>No ticket product was found.</p></div>'; return; }
  const ask = new URLSearchParams(location.search).get('t'), first = LIST.find((t) => t.slug === 'burj-khalifa-at-the-top-tickets') || LIST[0];
  let slug = LIST.some((t) => t.slug === ask) ? ask : first.slug, S = null, dirty = false, saved = false, tab = 'types';

  /* ---------- the words of the box: a ticket product or a cruise product ---------- */
  const CR = () => TS.isCruise(slug), YA = () => TS.isYacht(slug), CI = () => TS.isCity(slug);   // CI: 16 Dec 2026, the private city tour
  const SLOTLEAD = 'Every time of the day is generated for you at the interval you choose. <b>Tick the times this product can be booked at.</b> Only the ticked times show on the booking calendar, after the customer picks a date.';
  const W = () => (CI() ? { box: (TS.CITY[slug].tours || []).some((t) => 'fly' in t) ? 'Airport transfer booking settings' : 'City tour booking settings', types: 'Locations, vehicles, tours', slots: 'Time slots', tr: 'Private Transfer', one: 'tour', One: 'Tour', name: '', ph: '', add: '',
      lead: 'The booking form asks in this order: <b>location, vehicle, tour, date and time, guests</b>. Everything it offers comes from the lists below. To sell something new later (Miracle Garden transfers, another activity), add a row: the form and the page follow.' }
    : YA() ? { box: 'Yacht booking settings', types: 'Yacht and prices', slots: 'Departure times', tr: 'Private Transfer', one: 'duration', One: 'Duration', name: '', ph: '', add: '',
      lead: 'A yacht is booked <b>by the hour</b>, for the whole boat. Set the yacht, the guest limits, the price per hour and the durations the customer can choose. The product page and its booking form follow these values.' }
    : CR() ? { box: 'Cruise booking settings', types: 'Package options', slots: 'Boarding time', tr: 'Transfers', one: 'package', One: 'Package', name: 'Package name', ph: 'For example: VIP Cruise', add: 'Add package option',
      lead: 'Add one row for every cruise package the customer can choose. <b>One row</b>: the booking form shows no choice, only the price. <b>Two or more rows</b>: the form shows <b>one selection box</b>; the customer opens it, picks a package, and the price follows. Add as many as you need: five, six or more, the box takes them all.' }
    : { box: 'Ticket booking settings', types: 'Ticket options', slots: 'Time slots', tr: 'Private Transfer', one: 'ticket', One: 'Ticket', name: 'Ticket name', ph: 'For example: Fast Track', add: 'Add ticket option',
      lead: 'Add one row for every ticket the customer can choose on this product. <b>One row</b>: the booking form shows no choice, only the price. <b>Two or more rows</b>: the customer picks one, and the price follows.' });
  function drawWords() { const w = W(), c = CR(); $('#boxH').textContent = w.box; $('#tablist').setAttribute('aria-label', w.box); $('#t-types').textContent = w.types; $('#t-slots').textContent = w.slots; $('#t-tr').textContent = w.tr;
    const y = YA(), ci = CI(); $('#yachtBox').hidden = !y; $('#cityBox').hidden = !ci; $('#types').hidden = $('#addType').hidden = $('#typesHint').hidden = y || ci; $('#tab-tr').hidden = $('#tab-map').hidden = ci;
    $('#slotsLead').innerHTML = y ? 'Every time of the day is generated for you at the interval you choose. <b>Tick the departure times of this yacht.</b> Only the ticked times show on the booking calendar, after the customer picks a date.' : SLOTLEAD;
    $('#typesLead').innerHTML = w.lead; $('#addTypeT').textContent = w.add; $('#boardBox').hidden = !c; $('#slotsBox').hidden = c; $('#shBox').hidden = !c;
    $('#trLead').innerHTML = y ? 'These prices belong to <b>this product only</b>: one price per vehicle. The customer switches the Private Transfer on in the booking form, picks a vehicle, and its price is added to the Grand Total.' : 'These prices belong to <b>this product only</b>. Each vehicle has its price here; where a ' + w.one + ' option needs a different transfer price, type it in the column of that option. An empty box uses the price of the vehicle.'; }

  /* ---------- state ---------- */
  function fit(s) {                                   // every vehicle of the fleet in its order, a price per option for each
    const by = (v) => s.types.map((o, i) => (v && v.by && v.by[i] != null ? v.by[i] : null));
    s.tr.veh = TS.FLEET.map((f) => { const v = s.tr.veh.find((x) => x.n === f[0]); return v ? { n: f[0], on: v.on !== false, p: v.p, by: by(v) } : { n: f[0], on: true, p: f[1], by: by(null) }; });
    const all = TS.gen(s.slots.step); s.slots.on = s.slots.on.filter((x) => all.indexOf(x) > -1).sort(); s.slots.fmt = +s.slots.fmt === 24 ? 24 : 12;
    if (CR()) { const d = TS.defaults(slug); if (typeof s.board !== 'string') s.board = d.board || ''; if (!s.shared) s.shared = d.shared; }   // a cruise: its boarding time and its shared transfer
    if (YA()) { if (!s.yacht) s.yacht = TS.defaults(slug).yacht; const hs = s.yacht.hours || [];                                 // a yacht: every duration it can offer, in order
      s.yacht.hours = TS.YHOURS.map((h) => { const x = hs.find((q) => q.h === h); return { h, on: !!(x && x.on), p: x && x.p != null ? x.p : null }; }); }
    if (CI() && !s.city) s.city = TS.defaults(slug).city;
    return s; }
  function open(k) { slug = k; const got = TS.load(k); saved = !!got; S = fit(got || TS.defaults(k)); dirty = false; say(); drawAll();
    history.replaceState(null, '', 'product-settings.html?t=' + k); drawLabel(); }
  /* 24 Dec 2026 (client): the label of the product card (Bestseller, Recommended, New, or none), one field per product. Saved in this
     browser at once (localStorage 'aet-card-labels': slug -> label key, '' = no label); the engine reads it for every card. */
  const LABKEY = 'aet-card-labels', labAll = () => { try { return JSON.parse(localStorage.getItem(LABKEY) || '{}') || {}; } catch (e) { return {}; } };
  function drawLabel() { const el = document.getElementById('cardLabel'); if (!el) return; const v = labAll()[slug]; el.value = typeof v === 'string' ? v : 'default'; }
  document.getElementById('cardLabel').addEventListener('change', (e) => { const all = labAll(); if (e.target.value === 'default') delete all[slug]; else all[slug] = e.target.value; let ok = true; try { localStorage.setItem(LABKEY, JSON.stringify(all)); } catch (er) { ok = false; }
    document.getElementById('cardLabelSay').textContent = ok ? 'Saved. Open a list to see the card of this product.' : 'This browser did not let the page save it.'; });
  function touch() { dirty = true; drawState(); drawSum(); drawCounts(); }
  function say(kind, html) { const m = $('#msg'); m.hidden = !html; m.className = 'notice' + (kind ? ' notice--' + kind : ''); m.innerHTML = html || ''; if (html) m.scrollIntoView({ block: 'nearest' }); }

  /* ---------- 1. ticket options ---------- */
  function drawTypes() { const n = S.types.length;
    $('#types').innerHTML = S.types.map((o, i) => '<div class="row" data-i="' + i + '"><div class="row__top"><span class="row__n">Option ' + (i + 1) + '</span><span class="row__acts">'
      + '<button type="button" data-act="up"' + (i ? '' : ' disabled') + ' aria-label="Move option ' + (i + 1) + ' up">Move up</button><button type="button" data-act="down"' + (i < n - 1 ? '' : ' disabled') + ' aria-label="Move option ' + (i + 1) + ' down">Move down</button>'
      + '<button type="button" class="del" data-act="del"' + (n > 1 ? '' : ' disabled') + ' aria-label="Remove option ' + (i + 1) + '">Remove</button></span></div>'
      + '<label class="row__name">' + W().name + '<input type="text" data-f="n" value="' + esc(o.n) + '" placeholder="' + W().ph + '" autocomplete="off"></label>'
      + '<label>Adult price (AED)<input type="number" data-f="a" min="0" step="1" inputmode="decimal" value="' + (o.a == null ? '' : esc(o.a)) + '"></label>'
      + '<label>Child price (AED)<input type="number" data-f="c" min="0" step="1" inputmode="decimal" value="' + (o.c == null ? '' : esc(o.c)) + '" placeholder="same as adult"></label></div>').join(''); }
  $('#types').addEventListener('input', (e) => { const f = e.target.dataset.f; if (!f) return; const o = S.types[+e.target.closest('.row').dataset.i]; o[f] = f === 'n' ? e.target.value : numOf(e.target.value); e.target.classList.remove('is-bad'); touch(); });
  $('#types').addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; const i = +b.closest('.row').dataset.i, act = b.dataset.act, j = act === 'up' ? i - 1 : i + 1;
    const swap = (a) => { const x = a[i]; a[i] = a[j]; a[j] = x; };
    if (act === 'del') { S.types.splice(i, 1); S.tr.veh.forEach((v) => v.by.splice(i, 1)); } else { swap(S.types); S.tr.veh.forEach((v) => swap(v.by)); }
    drawTypes(); drawTr(); touch(); const f = act === 'del' ? $('#addType') : $('[data-i="' + j + '"] [data-act="' + act + '"]', $('#types')); (f && !f.disabled ? f : $('[data-i="' + (act === 'del' ? 0 : j) + '"] input', $('#types'))).focus(); });
  $('#addType').addEventListener('click', () => { S.types.push({ n: '', a: null, c: null }); S.tr.veh.forEach((v) => v.by.push(null)); drawTypes(); drawTr(); touch(); $('#types .row:last-child input').focus(); });

  /* ---------- 1b. the yacht: the boat, the guest limits, the durations with their prices (13 Dec 2026) ---------- */
  const whole = (n) => ok(n) && n === Math.floor(n);
  const YF = { yMax: 'max', yFt: 'ft', yRate: 'rate', yMaxA: 'maxA', yMaxC: 'maxC' };
  const hOwn = (x) => x.p != null;                                                   // a duration with a price typed beside it
  const hSum = (x) => (hOwn(x) ? x.p : ok(S.yacht.rate) ? Math.round(x.h * S.yacht.rate * 100) / 100 : NaN);
  function drawYacht() { if (!YA()) return; const y = S.yacht;
    Object.keys(YF).forEach((id) => { const v = y[YF[id]]; $('#' + id).value = v == null || (typeof v === 'number' && isNaN(v)) ? '' : v; }); $('#yLoc').value = y.loc || '';
    $$('[name="ySplit"]').forEach((r) => { r.checked = (r.value === '1') === !!y.split; });
    $('#yHours').innerHTML = y.hours.map((x) => '<div class="dur' + (x.on ? '' : ' is-off') + '" data-h="' + x.h + '"><label class="check"><input type="checkbox" data-y="on"' + (x.on ? ' checked' : '') + '><span>' + TS.hWord(x.h) + '</span></label>'
      + '<label class="dur__p"><span class="sr">Own price for ' + TS.hWord(x.h) + ', AED</span><input type="number" data-y="p" min="0" step="1" inputmode="decimal" placeholder="own price" value="' + (x.p == null || isNaN(x.p) ? '' : esc(x.p)) + '"></label><span class="dur__say"></span></div>').join('');
    drawYachtSay(); }
  function drawYachtSay() { const y = S.yacht, on = y.hours.filter((x) => x.on);
    $('#yLimits').classList.toggle('is-off', !y.split); $('#yMaxA').disabled = $('#yMaxC').disabled = !y.split;
    $('#yGuestSay').innerHTML = !whole(y.max) || y.max < 1 ? '<b>The yacht needs its maximum number of guests.</b>'
      : y.split ? '<b>The form shows two boxes, Adults and Children.</b> ' + (whole(y.maxA) ? 'At most ' + y.maxA + (y.maxA === 1 ? ' adult' : ' adults') : 'Adults: no limit typed yet') + ' and ' + (whole(y.maxC) ? y.maxC + (y.maxC === 1 ? ' child' : ' children') : 'children: no limit typed yet') + ', and never more than ' + y.max + ' guests together. The plus buttons switch off at the limit.'
      : '<b>The form shows one box, Guests.</b> The customer can choose 1 to ' + y.max + '. The plus button switches off at ' + y.max + '.';
    $$('#yHours .dur').forEach((row) => { const x = y.hours.find((q) => q.h === +row.dataset.h), v = hSum(x);
      $('.dur__say', row).textContent = !x.on ? 'Not offered' : hOwn(x) ? (ok(x.p) && x.p > 0 ? 'Own price: ' + AED(x.p) + (ok(y.rate) ? ' (by the hour it would be ' + AED(Math.round(x.h * y.rate * 100) / 100) + ')' : '') : 'The own price is not a number above 0') : ok(v) ? x.h + ' × ' + AED(y.rate) + ' = ' + AED(v) : 'Needs the price per hour'; });
    $('#yPriceSay').innerHTML = !on.length ? '<b>No duration is ticked.</b> Tick at least one.' : '<b>The booking form shows ' + on.length + (on.length === 1 ? ' duration' : ' durations, one card each') + ':</b> ' + on.map((x) => TS.hWord(x.h) + ' ' + (ok(hSum(x)) ? AED(hSum(x)) : 'no price yet')).join(', ') + '.'; }
  Object.keys(YF).forEach((id) => $('#' + id).addEventListener('input', (e) => { const v = numOf(e.target.value); S.yacht[YF[id]] = v == null ? NaN : v; e.target.classList.remove('is-bad'); drawYachtSay(); touch(); }));
  $('#yLoc').addEventListener('input', (e) => { S.yacht.loc = e.target.value; e.target.classList.remove('is-bad'); touch(); });
  $$('[name="ySplit"]').forEach((r) => r.addEventListener('change', () => { S.yacht.split = r.value === '1'; drawYachtSay(); touch(); }));
  $('#yHours').addEventListener('input', (e) => { if (e.target.dataset.y !== 'p') return; const x = S.yacht.hours.find((q) => q.h === +e.target.closest('.dur').dataset.h); x.p = numOf(e.target.value); e.target.classList.remove('is-bad'); drawYachtSay(); touch(); });
  $('#yHours').addEventListener('change', (e) => { if (e.target.dataset.y !== 'on') return; const row = e.target.closest('.dur'), x = S.yacht.hours.find((q) => q.h === +row.dataset.h); x.on = e.target.checked; row.classList.toggle('is-off', !x.on); drawYachtSay(); touch(); });

  /* ---------- 1c. the city tour: locations, vehicles, tours (16 Dec 2026) ---------- */
  const TXT = { inc: 1, exc: 1, route: 3, plan: 3, know: 2 };                          // the text areas of a tour: how many parts a line has, parted by "|"
  const toText = (k, l) => l.map((x) => (TXT[k] === 1 ? x : x.join(' | '))).join('\n');
  const toRows = (k, v) => v.split('\n').map((x) => x.trim()).filter(Boolean).map((x) => { if (TXT[k] === 1) return x; const p = x.split('|').map((y) => y.trim()); if (k === 'know' && p.length < 2) return ['Good to know', p[0]]; const o = p.slice(0, TXT[k] - 1).concat(p.slice(TXT[k] - 1).join(', ')); while (o.length < TXT[k]) o.push(''); return o; });
  const acts = (list, i, n, what) => '<div class="row__top"><span class="row__n">' + what + ' ' + (i + 1) + '</span><span class="row__acts"><button type="button" data-cact="up"' + (i ? '' : ' disabled') + ' aria-label="Move ' + what.toLowerCase() + ' ' + (i + 1) + ' up">Move up</button><button type="button" data-cact="down"' + (i < n - 1 ? '' : ' disabled') + ' aria-label="Move ' + what.toLowerCase() + ' ' + (i + 1) + ' down">Move down</button><button type="button" class="del" data-cact="del"' + (n > 1 ? '' : ' disabled') + ' aria-label="Remove ' + what.toLowerCase() + ' ' + (i + 1) + '">Remove</button></span></div>';
  const inp = (l, f, v, o) => '<label' + (o && o.wide ? ' class="row__name"' : '') + '>' + l + '<input type="' + (o && o.num ? 'number" min="' + (o.min || 0) + '" step="1" inputmode="numeric' : 'text" autocomplete="off') + '" data-cf="' + f + '" value="' + (v == null || (typeof v === 'number' && isNaN(v)) ? '' : esc(v)) + '"' + (o && o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + '></label>';
  const area = (l, f, v, h) => '<label class="row__name">' + l + '<textarea rows="4" data-cf="' + f + '">' + esc(v) + '</textarea><small>' + h + '</small></label>';
  const sel = (l, f, v, opts) => '<label>' + l + '<select data-cf="' + f + '">' + opts.map(([k, n]) => '<option value="' + esc(k) + '"' + (k === v ? ' selected' : '') + '>' + esc(n) + '</option>').join('') + '</select></label>';
  // 21 Dec 2026 (client, the Dubai City Tour): the Shared Tour of a city product: a tick and two prices (adult, child)
  const csh = () => S.city.shared || (S.city.shared = { on: false, a: null, c: null });
  $('#cShOn').addEventListener('change', (e) => { csh().on = e.target.checked; $('#cShWrap').classList.toggle('is-off', !csh().on); touch(); });
  $('#cShA').addEventListener('input', (e) => { csh().a = numOf(e.target.value); e.target.classList.remove('is-bad'); touch(); });
  $('#cShC').addEventListener('input', (e) => { csh().c = numOf(e.target.value); e.target.classList.remove('is-bad'); touch(); });
  // 22 Dec 2026 (client: the Airport Transfer page): a service of an airport transfer product carries three more fields: which flight
  // details the checkout asks for (none, an arrival, a ride to the airport), the airport, and the line under its name in the card
  const airCity = (c) => c.tours.some((t) => 'fly' in t);
  const FLY = [['', 'None'], ['arrival', 'Airport arrival: flight number, arrival time, drop-off address'], ['departure', 'Ride to the airport: flight number, departure time, pickup time and place']];
  function drawCity() { if (!CI()) return; const c = S.city, air = airCity(c), open = $$('#cTours details').map((d) => d.open), h = c.shared || { on: false, a: null, c: null };
    $('#cShOn').checked = !!h.on; $('#cShA').value = h.a == null ? '' : h.a; $('#cShC').value = h.c == null ? '' : h.c; $('#cShWrap').classList.toggle('is-off', !h.on);
    $('#cLocs').innerHTML = c.locs.map((l, i) => '<div class="row" data-cl="locs" data-i="' + i + '">' + acts('locs', i, c.locs.length, 'Location') + inp('Name', 'n', l.n, { ph: 'For example: Sharjah' }) + inp('Name of the comparison tab', 'cmp', l.cmp, { ph: 'Tour Options' }) + '</div>').join('');
    $('#cVehs').innerHTML = c.veh.map((v, i) => '<div class="row" data-cl="veh" data-i="' + i + '">' + acts('veh', i, c.veh.length, 'Vehicle') + inp('Name', 'n', v.n, { wide: 1, ph: 'For example: 28-Seater Bus' }) + inp('Maximum guests', 'max', v.max, { num: 1, min: 1 }) + sel('Picture', 'pic', v.pic || '', [['', 'No picture']].concat(TS.FLEET.map((f) => [f[0], f[0]]))) + '</div>').join('');
    const times = [['', 'No limit']].concat(TS.gen(30).map((x) => [x, lab(x)]));
    $('#cTours').innerHTML = c.tours.map((t, i) => '<div class="row" data-cl="tours" data-i="' + i + '">' + acts('tours', i, c.tours.length, 'Tour') + inp('Name', 'n', t.n, { wide: 1, ph: 'For example: Miracle Garden Transfer' }) + sel('Location', 'loc', t.loc, c.locs.map((l) => [l.id, l.n || 'No name yet'])) + inp(air ? 'Time on the road' : 'Duration', 'dur', t.dur, { ph: air ? 'For example: 20 to 45 minutes' : 'For example: 4 to 5 hours' })
      + (air ? sel('Flight details asked at the checkout', 'fly', t.fly || '', FLY) + inp('Airport', 'port', t.port || '', { ph: 'For example: Sharjah International Airport (SHJ)' }) + inp('Line under the name', 'sub', t.sub || '', { wide: 1, ph: 'For example: From your address in Dubai to Sharjah airport' }) : '')
      + c.veh.map((v, k) => inp('Price, ' + esc(v.n || 'vehicle ' + (k + 1)) + ' (AED)', 'p' + k, t.p[k], { num: 1, ph: 'not offered' })).join('') + sel('Latest start', 'last', t.last || '', times)
      + '<details class="row__name cdet"' + (open[i] ? ' open' : '') + '><summary>Inclusions, itinerary and details</summary><div class="cdet__in">' + area('What\'s included', 'inc', toText('inc', t.inc), 'One line each.') + area('What\'s not included', 'exc', toText('exc', t.exc), 'One line each.')
      + inp('Film of this tour (a file of the media library, or a link)', 'video', t.video || '', { wide: 1, ph: 'No film' }) + inp('The itinerary starts with', 'start', t.start, { wide: 1 }) + area('Itinerary', 'route', toText('route', t.route), 'One stop per line: Place | Visit, Photo stop, Drive past or Optional | one sentence.') + inp('The itinerary ends with', 'end', t.end, { wide: 1 }) + inp('Note under the itinerary', 'note', t.note, { wide: 1 })
      + area('An example day (optional)', 'plan', toText('plan', t.plan), 'One line per step: 9:00 AM | Title | one sentence.') + inp('In the comparison: You see', 'sum', t.sum, { wide: 1 }) + inp('In the comparison: Best for', 'best', t.best, { wide: 1 })
      + area('Before you go', 'know', toText('know', t.know), 'Heading | line. Lines with the same heading share one box.') + '</div></details></div>').join(''); }
  function cityInput(e) { const f = e.target.dataset.cf; if (!f) return; const row = e.target.closest('.row'), o = S.city[row.dataset.cl][+row.dataset.i], v = e.target.value; e.target.classList.remove('is-bad');
    if (/^p\d+$/.test(f)) o.p[+f.slice(1)] = numOf(v); else if (f === 'max') { const n = numOf(v); o.max = n == null ? NaN : n; } else if (TXT[f]) o[f] = toRows(f, v); else o[f] = v;
    touch(); }
  $('#cityBox').addEventListener('input', cityInput);
  $('#cityBox').addEventListener('change', (e) => { if (e.target.dataset.cf === 'n' && e.target.closest('.row').dataset.cl !== 'tours') drawCity(); });   // a renamed location or vehicle shows in the tour rows
  $('#cityBox').addEventListener('click', (e) => { const add = e.target.closest('[data-cadd]'), b = e.target.closest('[data-cact]'), c = S.city;
    if (add) { const k = add.dataset.cadd;
      if (k === 'locs') { let n = 1; while (c.locs.some((l) => l.id === 'l' + n)) n++; c.locs.push({ id: 'l' + n, n: '', cmp: '' }); }
      if (k === 'veh') { c.veh.push({ n: '', max: NaN, pic: '' }); c.tours.forEach((t) => t.p.push(null)); }
      if (k === 'tours') c.tours.push(Object.assign({ n: '', loc: c.locs[0].id, dur: '', last: '', p: c.veh.map(() => null), sum: '', best: '', inc: [], exc: [], start: '', route: [], end: '', note: '', plan: [], know: [] }, airCity(c) ? { fly: '', port: '', sub: '' } : {}));
      drawCity(); touch(); const r = $$('.row[data-cl="' + k + '"]'), f = $('input', r[r.length - 1]); if (f) f.focus(); return; }
    if (!b || b.disabled) return; const row = b.closest('.row'), k = row.dataset.cl, i = +row.dataset.i, act = b.dataset.cact, j = act === 'up' ? i - 1 : i + 1, l = c[k];
    const mv = (a) => { if (act === 'del') a.splice(i, 1); else { const x = a[i]; a[i] = a[j]; a[j] = x; } };
    if (act === 'del' && k === 'locs' && c.tours.some((t) => t.loc === l[i].id)) { say('err', '<p><b>' + esc(l[i].n || 'This location') + ' still has tours.</b> Move its tours to another location or remove them first.</p>'); return; }
    mv(l); if (k === 'veh') c.tours.forEach((t) => mv(t.p)); if (k === 'tours') $$('#cTours details').forEach((d) => { d.open = false; });
    drawCity(); touch(); const f = act === 'del' ? $('[data-cadd="' + k + '"]') : $('.row[data-cl="' + k + '"][data-i="' + j + '"] [data-cact="' + act + '"]'); (f && !f.disabled ? f : $('.row[data-cl="' + k + '"] input')).focus(); });
  function checkCity(mark) { const c = S.city, at = (k, i, f) => '.row[data-cl="' + k + '"][data-i="' + i + '"] [data-cf="' + f + '"]', dup = (k, w) => { const seen = {}; c[k].forEach((x, i) => { const n = (x.n || '').trim(), key = n.toLowerCase() + (k === 'tours' ? '@' + x.loc : ''); if (!n) mark('types', at(k, i, 'n'), w + ' ' + (i + 1) + ' needs a name.'); else if (seen[key]) mark('types', at(k, i, 'n'), 'Two rows are named "' + esc(n) + '". Each needs its own name.'); seen[key] = 1; }); };
    dup('locs', 'Location'); dup('veh', 'Vehicle'); dup('tours', 'Tour');
    if (c.shared && c.shared.on) { if (!(ok(c.shared.a) && c.shared.a > 0)) mark('types', '#cShA', 'The Shared Tour needs a price per adult above 0.'); if (!(ok(c.shared.c) && c.shared.c >= 0)) mark('types', '#cShC', 'The Shared Tour needs a price per child (0 for free).'); }
    c.veh.forEach((v, i) => { if (!whole(v.max) || v.max < 1 || v.max > 100) mark('types', at('veh', i, 'max'), (esc(v.n) || 'Vehicle ' + (i + 1)) + ' needs its maximum number of guests (a whole number, 1 to 100).'); });
    c.tours.forEach((t, i) => { const n = esc(t.n) || 'Tour ' + (i + 1); if (!(t.dur || '').trim()) mark('types', at('tours', i, 'dur'), n + ' needs a duration.'); t.p.forEach((p, k) => { if (p != null && !(ok(p) && p > 0)) mark('types', at('tours', i, 'p' + k), 'A price of ' + n + ' is not a number above 0.'); }); if (t.p.every((p) => p == null)) mark('types', at('tours', i, 'p0'), n + ' needs a price for at least one vehicle.'); });
    c.locs.forEach((l, i) => { if (!c.tours.some((t) => t.loc === l.id)) mark('types', at('locs', i, 'n'), (esc(l.n) || 'Location ' + (i + 1)) + ' has no tour yet. Add one, or remove the location.'); }); }

  /* ---------- 2. time slots ---------- */
  const lab = (hm) => TS.fmt(hm, S.slots.fmt);
  function drawSlots() { const all = TS.gen(S.slots.step), on = S.slots.on;
    $$('[name="step"]').forEach((r) => { r.checked = +r.value === S.slots.step; }); $$('[name="fmt"]').forEach((r) => { r.checked = +r.value === S.slots.fmt; });
    $('#slots').innerHTML = all.map((hm) => '<label class="slot"><input type="checkbox" value="' + hm + '"' + (on.indexOf(hm) > -1 ? ' checked' : '') + '><span>' + lab(hm) + '</span></label>').join('');
    const a = on.length ? on[0] : '09:00', b = on.length ? on[on.length - 1] : '21:00', opt = (sel) => all.map((hm) => '<option value="' + hm + '"' + (hm === sel ? ' selected' : '') + '>' + lab(hm) + '</option>').join('');
    $('#rFrom').innerHTML = opt(a); $('#rTo').innerHTML = opt(b); drawSlotCount(); }
  function drawSlotCount() { const on = S.slots.on, all = TS.gen(S.slots.step).length;
    $('#slotCount').innerHTML = on.length ? '<b>' + on.length + ' of ' + all + ' times are ticked.</b> The booking calendar of this product shows: ' + on.map(lab).join(', ') + '.' : '<b>No time is ticked.</b> The booking calendar of this product asks for the date only.'; }
  $('#slots').addEventListener('change', (e) => { const v = e.target.value, i = S.slots.on.indexOf(v); if (e.target.checked && i < 0) S.slots.on.push(v); if (!e.target.checked && i > -1) S.slots.on.splice(i, 1); S.slots.on.sort(); drawSlotCount(); touch(); });
  $$('[name="step"]').forEach((r) => r.addEventListener('change', () => { S.slots.step = +r.value; fit(S); drawSlots(); touch(); }));
  $$('[name="fmt"]').forEach((r) => r.addEventListener('change', () => { S.slots.fmt = +r.value; drawSlots(); touch(); }));
  $('#rSet').addEventListener('click', () => { let a = $('#rFrom').value, b = $('#rTo').value; if (a > b) { const x = a; a = b; b = x; } S.slots.on = TS.gen(S.slots.step).filter((hm) => hm >= a && hm <= b); drawSlots(); touch(); });
  $('#rAll').addEventListener('click', () => { S.slots.on = TS.gen(S.slots.step); drawSlots(); touch(); });
  $('#rNone').addEventListener('click', () => { S.slots.on = []; drawSlots(); touch(); });

  /* ---------- 2b. the cruise: boarding time (no time slots) ---------- */
  function drawBoard() { if (!CR()) return; $('#board').value = S.board || ''; $$('[name="bfmt"]').forEach((r) => { r.checked = +r.value === S.slots.fmt; }); drawBoardSay(); }
  function drawBoardSay() { $('#boardSay').innerHTML = S.board ? '<b>The product page shows: Boarding time ' + lab(S.board) + '.</b> The booking calendar asks for the date only, and "boarding ' + lab(S.board) + '" goes with the booking.' : '<b>No boarding time is set.</b> The product page shows the duration in its place; the booking calendar asks for the date only.'; }
  $('#board').addEventListener('input', (e) => { S.board = e.target.value || ''; e.target.classList.remove('is-bad'); drawBoardSay(); touch(); });
  $$('[name="bfmt"]').forEach((r) => r.addEventListener('change', () => { S.slots.fmt = +r.value; drawBoardSay(); touch(); }));

  /* ---------- 3a. the cruise: shared transfer, one fixed price ---------- */
  function drawSh() { if (!CR()) return; const h = S.shared; $('#shOn').checked = h.on; $('#shP').value = h.p == null ? '' : h.p; $$('[name="shPer"]').forEach((r) => { r.checked = r.value === h.per; }); $('#shWrap').classList.toggle('is-off', !h.on); drawShSay(); }
  function drawShSay() { const h = S.shared; $('#shSay').hidden = !h.on; if (!h.on) return;
    $('#shSay').innerHTML = !ok(h.p) ? '<b>The Shared Transfer needs a price.</b>' : '<b>How it reads with these values:</b> a booking of 2 adults and 1 child with the Shared Transfer adds ' + (h.per === 'person' ? '3 × ' + AED(h.p) + ' = ' + AED(3 * h.p) : AED(h.p) + ', once,') + ' to the Grand Total.'; }
  $('#shOn').addEventListener('change', (e) => { S.shared.on = e.target.checked; $('#shWrap').classList.toggle('is-off', !S.shared.on); drawShSay(); touch(); });
  $('#shP').addEventListener('input', (e) => { S.shared.p = numOf(e.target.value); e.target.classList.remove('is-bad'); drawShSay(); touch(); });
  $$('[name="shPer"]').forEach((r) => r.addEventListener('change', () => { S.shared.per = r.value; drawShSay(); touch(); }));

  /* ---------- 3. private transfer ---------- */
  const tyName = (o, i) => (o.n.trim() || 'Option ' + (i + 1));
  function drawTr() { const many = S.types.length > 1;
    $('#trOn').checked = S.tr.on; $('#trWrap').classList.toggle('is-off', !S.tr.on);
    $('#trTable').innerHTML = '<thead><tr><th scope="col">Vehicle<small>Tick to offer it</small></th><th scope="col">Price on this product<small>AED, per vehicle</small></th>'
      + (many ? S.types.map((o, i) => '<th scope="col">With ' + esc(tyName(o, i)) + '<small>empty = the price of the vehicle</small></th>').join('') : '') + '</tr></thead><tbody>'
      + S.tr.veh.map((v, k) => '<tr data-k="' + k + '"' + (v.on ? '' : ' class="is-off"') + '><td class="trt__veh"><label><input type="checkbox" data-v="on"' + (v.on ? ' checked' : '') + ' aria-label="Offer the ' + esc(v.n) + '"><img src="shared/' + TS.PICS[v.n] + '" alt="" width="112" height="84"><b>' + esc(v.n) + '</b></label></td>'
        + '<td data-l="Price on this product (AED)"><input type="number" data-v="p" min="0" step="1" inputmode="decimal" value="' + (v.p == null ? '' : esc(v.p)) + '" aria-label="Price of the ' + esc(v.n) + ' on this product, AED"></td>'
        + (many ? S.types.map((o, i) => '<td data-l="With ' + esc(tyName(o, i)) + '"><input type="number" data-v="by" data-o="' + i + '" min="0" step="1" inputmode="decimal" placeholder="same" value="' + (v.by[i] == null ? '' : esc(v.by[i])) + '" aria-label="Price of the ' + esc(v.n) + ' with the ' + esc(tyName(o, i)) + ' ' + W().one + ', AED"></td>').join('') : '') + '</tr>').join('') + '</tbody>';
    drawTrExample(); }
  // the client's own way of saying it: "Standard + Private Transfer = 200, Prime + Private Transfer = 100"
  function drawTrExample() { const v = S.tr.veh.find((x) => x.on && x.by.some(ok)) || S.tr.veh.find((x) => x.on), t = TS.tour(slug);
    $('#trExample').hidden = !S.tr.on || !v; if (!S.tr.on || !v) return;
    $('#trExample').innerHTML = '<b>How it reads with these values:</b> ' + S.types.map((o, i) => (CR() && S.types.length > 1 ? esc(tyName(o, i)) : esc(t.name.replace(/\s+tickets?\b/ig, '').trim()) + (S.types.length > 1 ? ' ' + esc(tyName(o, i)) : '')) + ' + ' + esc(v.n) + ' = ' + (ok(v.by[i]) ? AED(v.by[i]) : ok(v.p) ? AED(v.p) : 'no price yet') + ' for the transfer').join(' · ') + '.'; }
  $('#trOn').addEventListener('change', (e) => { S.tr.on = e.target.checked; $('#trWrap').classList.toggle('is-off', !S.tr.on); drawTrExample(); touch(); });
  $('#trTable').addEventListener('input', (e) => { const f = e.target.dataset.v; if (!f || f === 'on') return; const v = S.tr.veh[+e.target.closest('tr').dataset.k]; if (f === 'p') v.p = numOf(e.target.value); else v.by[+e.target.dataset.o] = numOf(e.target.value); e.target.classList.remove('is-bad'); drawTrExample(); touch(); });
  $('#trTable').addEventListener('change', (e) => { if (e.target.dataset.v !== 'on') return; const tr = e.target.closest('tr'); S.tr.veh[+tr.dataset.k].on = e.target.checked; tr.classList.toggle('is-off', !e.target.checked); drawTrExample(); touch(); });

  /* ---------- 4. map ---------- */
  const MAPF = { mName: 'name', mAddr: 'addr', mQ: 'q', mHow: 'how' };
  function drawMap() { Object.keys(MAPF).forEach((id) => { $('#' + id).value = S.map[MAPF[id]] || ''; }); drawMapLink(); }
  function drawMapLink() { $('#mOpen').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(S.map.q || S.map.name || ''); }
  Object.keys(MAPF).forEach((id) => $('#' + id).addEventListener('input', (e) => { S.map[MAPF[id]] = e.target.value; drawMapLink(); touch(); }));

  /* ---------- the tabs ---------- */
  const TABS = ['types', 'slots', 'tr', 'map'];
  function show(t, focus) { tab = t; if (t === 'tr') drawTr();   // the columns carry the names of the options as they are now
    TABS.forEach((k) => { const on = k === t, b = $('#tab-' + k); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; $('#p-' + k).hidden = !on; if (on && focus) b.focus(); if (on) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }); }
  TABS.forEach((k) => $('#tab-' + k).addEventListener('click', () => show(k)));
  $('.tabs__list').addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); const T = TABS.filter((k) => !$('#tab-' + k).hidden); show(T[(T.indexOf(tab) + d + T.length) % T.length], true); });

  /* ---------- the side: state, summary, save, reset ---------- */
  function drawCounts() { $('#n-types').textContent = CI() ? S.city.tours.length : YA() ? S.yacht.hours.filter((x) => x.on).length : S.types.length; $('#n-slots').textContent = CR() ? (S.board ? lab(S.board) : 'none') : S.slots.on.length; $('#n-tr').textContent = S.tr.on ? S.tr.veh.filter((v) => v.on).length : 'off'; }
  function drawState() { const st = $('#state'); st.classList.toggle('is-dirty', dirty);
    st.textContent = dirty ? 'Changes not saved yet. Press Update to see them on the product page.' : saved ? 'Saved in this browser. The product page shows these settings.' : 'Starting values. Nothing is saved for this product yet.'; }
  function drawSum() { const ty = S.types, on = S.slots.on, veh = S.tr.veh.filter((v) => v.on), pr = veh.map((v) => v.p).filter(ok);
    const c = CR(), h = S.shared, y = YA() ? S.yacht : null, yon = y ? y.hours.filter((x) => x.on) : [];
    if (CI()) { const q = S.city; $('#sum').innerHTML = (q.shared && q.shared.on ? '<li><b>Shared Tour</b><span>' + (ok(q.shared.a) ? AED(q.shared.a) + ' per adult' : 'no adult price yet') + (ok(q.shared.c) ? ', ' + AED(q.shared.c) + ' per child' : '') + '</span></li>' : '') + q.locs.map((l) => { const t = q.tours.filter((x) => x.loc === l.id); return '<li><b>' + esc(l.n || 'No name yet') + '</b><span>' + (t.length ? t.map((x) => { const v = x.p.filter(ok); return esc(x.n || 'No name yet') + (v.length ? ' ' + v.map(AED).join(' / ') : ' (no price yet)'); }).join(', ') : 'No tour yet') + '</span></li>'; }).join('')
        + '<li><b>' + q.veh.length + (q.veh.length === 1 ? ' vehicle' : ' vehicles') + '</b><span>' + q.veh.map((v) => esc(v.n || 'No name yet') + ': up to ' + (whole(v.max) ? v.max : '?') + ' guests').join(', ') + '</span></li>'
        + '<li><b>' + (on.length ? on.length + (on.length === 1 ? ' time slot' : ' time slots') + ' in the calendar' : 'Date only, no time slots') + '</b><span>' + (on.length ? lab(on[0]) + ' to ' + lab(on[on.length - 1]) + '. A tour with a latest start shows fewer' : 'The customer picks the day') + '</span></li><li><button type="button" class="linkbtn" data-reset>Reset to the starting values</button></li>'; return; }
    $('#sum').innerHTML = (y ? '<li><b>' + (whole(y.max) ? 'Up to ' + y.max + (y.max === 1 ? ' guest' : ' guests') : 'No guest limit yet') + ' · ' + (ok(y.ft) ? y.ft + ' feet' : 'no length yet') + ' · ' + esc((y.loc || '').trim() || 'no location yet') + '</b><span>' + (ok(y.rate) ? AED(y.rate) + ' per hour' : 'No price per hour yet') + '. These are the first four boxes of the product page</span></li>'
        + '<li><b>' + (yon.length > 1 ? yon.length + ' durations, as cards' : yon.length ? 'One duration, no choice shown' : 'No duration ticked') + '</b><span>' + yon.map((x) => TS.hWord(x.h) + (ok(hSum(x)) ? ' ' + AED(hSum(x)) : '')).join(', ') + '</span></li>'
        + '<li><b>' + (y.split ? 'Guests: adults and children' : 'Guests: one number') + '</b><span>' + (y.split ? 'At most ' + (whole(y.maxA) ? y.maxA : '?') + ' adults and ' + (whole(y.maxC) ? y.maxC : '?') + ' children, never more than ' + (whole(y.max) ? y.max : '?') + ' together' : '1 to ' + (whole(y.max) ? y.max : '?') + ' guests') + '. No price per person</span></li>' : '<li><b>' + (c ? (ty.length > 1 ? ty.length + ' package options, in one selection box' : 'One package, no choice shown') : ty.length > 1 ? ty.length + ' ticket options, as cards' : 'One ticket, no choice shown') + '</b><span>' + ty.map((o, i) => esc(tyName(o, i)) + (ok(o.a) ? ' ' + AED(o.a) : '')).join(', ') + '</span></li>')
      + (c ? '<li><b>' + (S.board ? 'Boarding time ' + lab(S.board) : 'No boarding time set') + '</b><span>Date only in the calendar, no time slots</span></li>'
          + '<li><b>Shared Transfer ' + (h.on ? 'offered' : 'not offered') + '</b><span>' + (h.on ? (ok(h.p) ? AED(h.p) : 'no price yet') + (h.per === 'person' ? ' per person' : ' once per booking') + ', added to the Grand Total' : 'The switch is hidden on this product') + '</span></li>' : '')
      + (c ? '' : '<li><b>' + (on.length ? on.length + (y ? (on.length === 1 ? ' departure time' : ' departure times') : on.length === 1 ? ' time slot' : ' time slots') + ' in the calendar' : 'Date only, no time slots') + '</b><span>' + (on.length ? (on.length > 6 ? lab(on[0]) + ' to ' + lab(on[on.length - 1]) + ', ' + (S.slots.step === 30 ? 'every 30 minutes' : 'every hour') + (on.length < span(on) ? ' (with gaps)' : '') : on.map(lab).join(', ')) : 'The customer picks the day') + '</span></li>')
      + '<li><b>Private Transfer ' + (S.tr.on && veh.length ? 'offered' : 'not offered') + '</b><span>' + (S.tr.on && veh.length ? veh.length + (veh.length === 1 ? ' vehicle' : ' vehicles') + (pr.length ? ', from ' + AED(Math.min.apply(null, pr)) : '') : 'The add-on is hidden on this product') + '</span></li>'
      + '<li><button type="button" class="linkbtn" data-reset>Reset to the starting values</button></li>'; }
  const span = (on) => { const all = TS.gen(S.slots.step); return all.indexOf(on[on.length - 1]) - all.indexOf(on[0]) + 1; };
  function drawProduct() { const t = TS.tour(slug), url = 'tour.html?t=' + slug;
    $('#product').innerHTML = LIST.map((x) => '<option value="' + x.slug + '"' + (x.slug === slug ? ' selected' : '') + '>' + esc(TS.title(x.slug)) + '</option>').join('');
    $('#permalink').innerHTML = 'Product page: <a href="' + url + '">' + esc(url) + '</a>'; $('#view').href = url; $('#viewTop').href = url; document.title = 'Edit product: ' + TS.title(slug) + ' · settings preview'; }
  function drawAll() { drawProduct(); drawWords(); drawTypes(); drawYacht(); drawCity(); drawSlots(); drawBoard(); drawSh(); drawTr(); drawMap(); drawCounts(); drawState(); drawSum(); }

  // what is wrong, in the words of the screen; the first wrong field is shown and focused
  function check() { const errs = [], bad = []; const mark = (t, sel, msg) => { errs.push(msg); bad.push([t, sel]); };
    if (CI()) { checkCity(mark); return { errs, bad }; }
    const seen = {}, O = W().One + ' option ';
    if (CR() && S.shared.on && !ok(S.shared.p)) mark('tr', '#shP', 'The Shared Transfer needs a price (a number, 0 or more), or untick it.');
    if (YA()) { const y = S.yacht;                                                       // the yacht: every value the page and the form count with
      if (!whole(y.max) || y.max < 1 || y.max > 500) mark('types', '#yMax', 'The yacht needs its maximum number of guests (a whole number, 1 or more).');
      if (!ok(y.ft) || y.ft <= 0) mark('types', '#yFt', 'The yacht needs its length in feet.');
      if (!(y.loc || '').trim()) mark('types', '#yLoc', 'The yacht needs a location (for example: Dubai Marina).');
      if (!ok(y.rate) || y.rate <= 0) mark('types', '#yRate', 'The yacht needs a price per hour (a number above 0).');
      if (y.split && whole(y.max)) { if (!whole(y.maxA) || y.maxA < 1 || y.maxA > y.max) mark('types', '#yMaxA', 'The maximum of adults has to be a whole number from 1 to ' + y.max + ' (the guests on board).');
        if (!whole(y.maxC) || y.maxC > y.max) mark('types', '#yMaxC', 'The maximum of children has to be a whole number from 0 to ' + y.max + ' (the guests on board).'); }
      if (!y.hours.some((x) => x.on)) mark('types', '#yHours [data-y="on"]', 'Tick at least one duration.');
      y.hours.forEach((x) => { if (x.on && hOwn(x) && !(ok(x.p) && x.p > 0)) mark('types', '#yHours [data-h="' + x.h + '"] [data-y="p"]', 'The own price for ' + TS.hWord(x.h) + ' is not a number above 0. Empty the box to count by the hour.'); }); }
    S.types.forEach((o, i) => { const n = o.n.trim(), r = '#types [data-i="' + i + '"] ';
      if (!n) mark('types', r + '[data-f="n"]', O + (i + 1) + ' needs a name.'); else if (seen[n.toLowerCase()]) mark('types', r + '[data-f="n"]', 'Two ' + W().one + ' options are named "' + esc(n) + '". Each needs its own name.'); seen[n.toLowerCase()] = 1;
      if (!ok(o.a)) mark('types', r + '[data-f="a"]', (n ? '"' + esc(n) + '"' : O + (i + 1)) + ' needs an adult price (a number, 0 or more).');
      if (o.c != null && !ok(o.c)) mark('types', r + '[data-f="c"]', 'The child price of ' + (n ? '"' + esc(n) + '"' : 'option ' + (i + 1)) + ' is not a number.'); });
    if (S.tr.on) S.tr.veh.forEach((v, k) => { const r = '#trTable [data-k="' + k + '"] ';
      if (v.on && !ok(v.p)) mark('tr', r + '[data-v="p"]', 'The ' + esc(v.n) + ' needs a price, or untick it.');
      v.by.forEach((x, i) => { if (v.on && x != null && !ok(x)) mark('tr', r + '[data-o="' + i + '"]', 'A price of the ' + esc(v.n) + ' is not a number.'); }); });
    return { errs, bad }; }
  $('#save').addEventListener('click', () => { const c = check(); $$('.is-bad').forEach((e) => e.classList.remove('is-bad'));
    if (c.errs.length) { say('err', '<p><b>Not saved.</b> Please check:</p><ul>' + c.errs.slice(0, 6).map((x) => '<li>' + x + '</li>').join('') + '</ul>'); c.bad.forEach(([t, sel]) => { const e = $(sel); if (e) e.classList.add('is-bad'); }); show(c.bad[0][0]); const e = $(c.bad[0][1]); if (e) e.focus(); return; }
    const out = JSON.parse(JSON.stringify(S)); out.types.forEach((o) => { o.n = o.n.trim(); if (o.c == null) o.c = o.a; });
    if (out.shared && !ok(out.shared.p)) out.shared.p = TS.defaults(slug).shared.p;   // switched off with an empty price: the starting price is kept
    if (out.city) { out.city.locs.forEach((l) => { l.n = l.n.trim(); }); out.city.veh.forEach((v) => { v.n = v.n.trim(); }); out.city.tours.forEach((t) => { t.n = t.n.trim(); t.dur = t.dur.trim(); }); }
    if (out.yacht) { const y = out.yacht; y.loc = y.loc.trim(); if (!y.split) y.maxA = y.max; y.maxA = Math.min(whole(y.maxA) ? y.maxA : y.max, y.max); y.maxC = Math.min(whole(y.maxC) ? y.maxC : y.max, y.max);
      y.hours.forEach((x) => { if (!(ok(x.p) && x.p > 0)) x.p = null; }); out.types = [{ n: 'Yacht hire', a: y.rate, c: y.rate }]; out.tr.veh.forEach((v) => { v.by = [null]; }); }
    out.tr.veh.forEach((v) => { if (!ok(v.p)) v.p = (TS.FLEET.find((f) => f[0] === v.n) || [0, 0])[1]; v.by = v.by.map((x) => (ok(x) ? x : null)); });
    if (!TS.save(slug, out)) { say('err', '<p><b>Not saved.</b> This browser did not allow the page to keep the settings (private mode or blocked storage).</p>'); return; }
    S = fit(out); saved = true; dirty = false; drawAll(); show(tab);
    say('ok', '<p><b>Product updated</b> in this browser. <a href="tour.html?t=' + slug + '">View the product page</a> to see the booking form with these settings.</p>'); });
  document.addEventListener('click', (e) => { if (!e.target.closest('#reset, [data-reset]')) return; TS.clear(slug); open(slug); show(tab); say('ok', '<p><b>Back to the starting values.</b> Nothing is saved in this browser for this product.</p>'); });
  $('#product').addEventListener('change', (e) => { open(e.target.value); show('types'); });

  open(slug); show('types');
})();
