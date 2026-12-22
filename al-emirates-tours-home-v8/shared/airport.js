/* Al Emirates Tours · V8 · the AIRPORT TRANSFER page (22 Dec 2026, client: "one separate Airport Transfer booking page")
   The client's words: three services on the same page,
     1. DXB Airport Arrival          pick up at Dubai International Airport (DXB), drop off at the destination in Dubai
     2. Dubai to DXB Airport         pick up in Dubai, drop off at Dubai International Airport
     3. Dubai to Abu Dhabi Airport   pick up in Dubai, drop off at Abu Dhabi Airport
   and his flow: the service, then the vehicle and the journey details, Book Now, then the checkout page with the customer and the
   flight details, then the Thank You page. His reference for the functions: dubaidesertventures.com/airport-transfer/ (read
   22 Dec 2026: three routes, one flat price per car, date, passengers, pay on the day). The design is ours.

   HOW IT IS BUILT. The page is the form of the Private City Tour (shared/city.js, tour.js "CT"): a service, a vehicle of the fleet
   with "View more vehicles", the calendar, adults and children within the seats, one price for the vehicle. A service that carries
     fly:  'arrival' | 'departure'      which flight details the checkout asks for
     port: the name of the airport
     sub:  the line under its name in the booking card
   makes the product an airport transfer: the service is chosen first, the words say "transfer", and the checkout page shows the
   flight fields that belong to the service:
     arrival     flight number, flight arrival time, drop-off address       (the pickup is the airport)
     departure   flight number, flight departure time, pickup time, pickup location   (the drop-off is the airport)
   Everything stands in the lists below and on the product settings screen (product-settings.html?t=airport-transfer): a new
   service (Sharjah Airport, Al Maktoum, a return ride), another vehicle or another price is a new row, never a change of the code.

   This file also registers the product itself, because the live site has no airport transfer product (only a line "DXB Airport
   Transfer" on the form of each vehicle): its entry in the list of tours and in the list of booking forms. It is loaded by
   tour.html and product-settings.html only, so the lists of the home page and of the category page do not change.

   WHERE THE VALUES COME FROM
   - The three services and their names: the client's message of 22 Dec 2026.
   - The vehicles, their pictures and their guest limits: the fleet of the Private City Tour (shared/city.js), same order.
   - DXB prices (arrival and departure, the same): the line "DXB Airport Transfer" of each vehicle's own booking form on the live
     site (read 30 Nov 2026, shared/forms.js): 7 Seater 200, 15 Seater Coach 450, Lexus 350, Fortuner 300, Nissan Patrol 399,
     Land Cruiser 400, Prado 500, Luxury GMC 400, Mercedes Benz Viano 500, 28 Seater Coaster 900, 37 Seater Coach 1,200,
     53 Seater Coach 1,800. TO CONFIRM that arrival and departure cost the same.
   - Abu Dhabi Airport prices: EXAMPLES. No price for it exists anywhere on the live site. Each stands as the vehicle's DXB price
     plus AED 250 (7-Seater 450, as the One-Way Transfer example of the Private City Tour). TO CONFIRM, every one of them.
   - Journey times ("20 to 45 minutes", "1 to 1.5 hours"): rough road times, worded here. TO CONFIRM.
   - Included, not included, the steps and "before you go": worded here from what a private transfer of the company is (private
     vehicle, door to door, fuel and tolls, water: the lines of its private city tour page). How the driver meets the guest at
     arrivals, waiting time after landing, child seats and night surcharges are NOT stated anywhere: nothing is promised about
     them here. TO CONFIRM with the company, then they become lines of these lists.
   - Cancellation: the company's own lines for its private vehicle services (free up to 24 hours before).
   - No time slots: the page asks for the date; the exact times (flight arrival, pickup) are asked with the flight on the checkout
     page. Time slots can be ticked on the settings screen if the company wants a time on this page too. */
(function () {
  const SLUG = 'airport-transfer';
  const DXB = 'Dubai International Airport (DXB)', AUH = 'Abu Dhabi Airport (AUH)';
  const CAR = 'Private air-conditioned vehicle, for your group only', FUEL = 'Fuel, parking and road tolls', WATER = 'Cold bottled water in the vehicle', BAGS = 'Help with your luggage';
  const CANCEL = [['Cancellation', 'Free up to 24 hours before the transfer'], ['Cancellation', 'A 100% charge applies within 24 hours of the transfer'], ['Cancellation', 'Refunds, where due, are paid within 7 business days']];
  const SEATS = [['Guests and luggage', 'Adults and children count together, within the seats of the vehicle'], ['Guests and luggage', 'Tell us about large or extra luggage, a wheelchair or a child seat under "Special requests"'], ['Guests and luggage', 'A big group or a lot of luggage: choose a larger vehicle']];
  const dxb = [200, 450, 350, 300, 399, 400, 500, 400, 500, 900, 1200, 1800], auh = dxb.map((p) => p + 250);

  window.AET_CITY = window.AET_CITY || {};
  window.AET_CITY[SLUG] = {
    name: 'Airport Transfer',
    locs: [{ id: 'dubai', n: 'Dubai', cmp: 'Transfer Options' }],
    show: 2,
    veh: [{ n: '7-Seater Car', max: 7, pic: '7 Seater' }, { n: '12-Seater Car', max: 12, pic: '15 Seater Coach' },
      { n: 'Lexus', max: 4, pic: 'Lexus' }, { n: 'Fortuner', max: 6, pic: 'Fortuner' }, { n: 'Nissan Patrol', max: 6, pic: 'Nissan Patrol' }, { n: 'Land Cruiser', max: 6, pic: 'Land Cruiser' }, { n: 'Prado', max: 7, pic: 'Prado' },
      { n: 'Luxury GMC', max: 7, pic: 'Luxury GMC' }, { n: 'Mercedes Benz Viano', max: 9, pic: 'Mercedes Benz Viano' }, { n: '28-Seater Coaster', max: 28, pic: '28 Seater Coaster' }, { n: '37-Seater Coach', max: 37, pic: '37 Seater Coach' }, { n: '53-Seater Coach', max: 53, pic: '53 Seater Coach' }],
    from: '24:00', to: '00:00',   /* no time slots: the times are asked with the flight on the checkout page */
    tours: [
      { n: 'DXB Airport Arrival', loc: 'dubai', fly: 'arrival', port: DXB, sub: 'From DXB airport to your address in Dubai', dur: '20 to 45 minutes', last: '', p: dxb.slice(), video: '',
        sum: 'From the arrivals hall of Dubai International Airport to your hotel or address in Dubai.', best: 'Guests who land at DXB and want a driver waiting for them.',
        inc: ['Pick-up at ' + DXB, 'Drop-off at your hotel or address in Dubai', CAR, BAGS, FUEL, WATER],
        exc: ['Stops on the way and sightseeing', 'Addresses outside Dubai (ask us on WhatsApp)'],
        start: 'You land at ' + DXB,
        route: [['Passport control and baggage', '', 'Take the time you need. Your driver knows your flight number and your arrival time.'], ['Meet your driver at arrivals', '', 'We send you the meeting point and the details of your driver on WhatsApp before you land.'], ['The drive to your address', '', 'Straight to your door, in a vehicle for your group only.']],
        end: 'Drop-off at your hotel or address in Dubai', note: 'The time on the road depends on where you stay and on the traffic.', plan: [],
        know: [['Your flight', 'We ask for your flight number and your arrival time when you book'], ['Your flight', 'A change of flight or a delay: send us a message on WhatsApp'], ['Your flight', 'Tell us the address in Dubai where we drop you off']].concat(SEATS, CANCEL) },
      { n: 'Dubai to DXB Airport', loc: 'dubai', fly: 'departure', port: DXB, sub: 'From your address in Dubai to DXB airport', dur: '20 to 45 minutes', last: '', p: dxb.slice(), video: '',
        sum: 'From your hotel or address in Dubai to the departures of Dubai International Airport.', best: 'Guests who fly out of DXB and want to leave on time.',
        inc: ['Pick-up at your hotel or address in Dubai', 'Drop-off at ' + DXB + ', departures', CAR, BAGS, FUEL, WATER],
        exc: ['Stops on the way and sightseeing', 'Pick-up outside Dubai (ask us on WhatsApp)'],
        start: 'Pick-up at your hotel or address in Dubai, at the time you choose',
        route: [['Your driver arrives', '', 'At your door at the pickup time you gave us. The details of your driver come on WhatsApp.'], ['The drive to the airport', '', 'Straight to the airport, in a vehicle for your group only.']],
        end: 'Drop-off at the departures of your terminal at DXB', note: 'Choose a pickup time that leaves you enough time before your flight.', plan: [],
        know: [['Your flight', 'We ask for your flight number, the departure time and the pickup time you want when you book'], ['Your flight', 'Airlines ask you to be at the airport about three hours before an international flight'], ['Your flight', 'A change of flight: send us a message on WhatsApp']].concat(SEATS, CANCEL) },
      { n: 'Dubai to Abu Dhabi Airport', loc: 'dubai', fly: 'departure', port: AUH, sub: 'From your address in Dubai to Abu Dhabi airport', dur: '1 to 1.5 hours', last: '', p: auh.slice(), video: '',
        sum: 'From your hotel or address in Dubai to the departures of Abu Dhabi Airport, by road.', best: 'Guests who stay in Dubai and fly out of Abu Dhabi.',
        inc: ['Pick-up at your hotel or address in Dubai', 'Drop-off at ' + AUH + ', departures', CAR, BAGS, FUEL, WATER],
        exc: ['Stops on the way and sightseeing', 'Pick-up outside Dubai (ask us on WhatsApp)'],
        start: 'Pick-up at your hotel or address in Dubai, at the time you choose',
        route: [['Your driver arrives', '', 'At your door at the pickup time you gave us. The details of your driver come on WhatsApp.'], ['The road to Abu Dhabi', '', 'About an hour to an hour and a half, depending on where you stay and on the traffic.']],
        end: 'Drop-off at the departures of Abu Dhabi Airport', note: 'Choose a pickup time that leaves you enough time for the road and for your flight.', plan: [],
        know: [['Your flight', 'We ask for your flight number, the departure time and the pickup time you want when you book'], ['Your flight', 'Count the road to Abu Dhabi and about three hours at the airport before an international flight'], ['Your flight', 'A change of flight: send us a message on WhatsApp']].concat(SEATS, CANCEL) },
    ],
  };

  /* the product in the list of tours and in the list of booking forms (the live site has neither) */
  const T = window.AET_TOURS = window.AET_TOURS || [];
  if (!T.some((t) => t.slug === SLUG)) T.push({ slug: SLUG, name: 'Airport Transfer', price: 200, old: null, save: null, rating: '', reviews: 0, dur: '', dest: 'Dubai', cat: 'transfer', unit: 'per vehicle', img: 'img/v8-w-private.jpg' });
  /* its large picture: the company's own picture of its private vehicle, the one of the Private City Tour page */
  if (window.AET_PAGES) window.AET_PAGES[SLUG] = { big: 'img/tour-g-private-city-tour-by-fortuner.jpg' };
  window.AET_FORMS = window.AET_FORMS || {};
  window.AET_FORMS[SLUG] = { t: [], l: [['DXB Airport Arrival', 200], ['Dubai to DXB Airport', 200], ['Dubai to Abu Dhabi Airport', 450]], max: 53 };
})();
