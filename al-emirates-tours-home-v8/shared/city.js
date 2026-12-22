/* Al Emirates Tours · V8 · the starting values of the PRIVATE CITY TOUR form (16 Dec 2026, client: the fifth form)
   The client's flow: 1 location, 2 vehicle, 3 tour of that location, 4 date and time slot, 5 adults and children within the seats of
   the vehicle, 6 the inclusions of the chosen tour, then the booking. Everything the form and the page show stands in the lists below,
   so a new option (a Miracle Garden transfer, another activity, another vehicle, another city) is a new line here, or a new row on the
   product settings screen, and never a change of the booking code.
     locs:  { id, n, cmp }                  a location; cmp = the name of the tab that compares its tours
     veh:   { n, max, pic }                 a vehicle, the guests it takes (adults and children together), its picture (a name of PICS)
     show:  2                               how many vehicles stand as cards; the others open under "View more vehicles" (20 Dec 2026, client)
     tours: { n, loc, dur, last, p,         name, location id, duration, the latest start ('' = any time slot), the price per vehicle
              video,                        the film of this tour above its itinerary: a file or an address ('' = none); its still is the same name with .jpg
              sum, best,                    what it covers and who it is for (the comparison)
              inc, exc,                     included, not included: one line each
              start, route, end, note,      the route: [place, 'Visit' | 'Photo stop' | 'Drive past' | 'Optional', one line]
              plan,                         an example day: [time, title, one line] (optional)
              know }                        good to know: [heading, line]; lines with the same heading share a box
   p holds one price per vehicle, in the order of "veh"; null = this tour is not offered with that vehicle.

   WHERE THE VALUES COME FROM
   - The names, the two vehicles with 7 and 12 guests, and which tour stands under which location: the client's message of 15 Dec 2026.
   - 7-Seater prices: the booking form of this page on the live site (Half Day Dubai 600, Full Day Dubai 800, Full Day Abu Dhabi 900).
   - 12-Seater prices: a STAND-IN, the form of "Private City Tour by 15 Seater Coach" (650, 1,200, 1,300). TO CONFIRM.
   - One-Way Transfer Abu Dhabi 450 and 650: EXAMPLES, no price for it exists anywhere on the live site. TO CONFIRM. Its direction
     (from Dubai to Abu Dhabi), its inclusions and its exclusions are worded here and have to be confirmed too.
   - 20 Dec 2026 (client: "we have many more vehicles, including 35-seater and 50-seater"): the ten other vehicles of the fleet. Their
     names, pictures and prices are the company's own: each vehicle has its "Private City Tour by ..." form on the live site (Half Day
     Dubai, Full Day Dubai, Full Day Abu Dhabi; read 30 Nov 2026, shared/forms.js). Guest limits: the cars carry the limit of their own
     live form (Lexus 4, Fortuner 6, Nissan Patrol 6, Land Cruiser 6, Prado 7, Luxury GMC 7, Mercedes Benz Viano 9); the coaches the
     seats in their name (28, 37, 53). TO CONFIRM. His site has a 37 and a 53 seater, no 35 or 50 seater. No One-Way Transfer price
     exists for these ten (null = not offered) until the company gives one.
   - The 7-Seater Car carries the prices of this page's own form (600 / 800 / 900 = the Fortuner form); the company's "7 Seater"
     product says 400 / 650 / 700. TO CONFIRM which is right.
   - Time slots (8:00 AM to 6:00 PM) and the latest starts: EXAMPLES. The live form shows 9:00 AM only.
   - Routes, stops, the example days, the fees that are extra, the dress code: the pages the client named, dubaidesertventures.com
     /dubai-city-tour/ and its Abu Dhabi tour page (the copies of 22 Nov 2026 in the Internet Archive, because the site itself did not
     answer on 16 Dec 2026). Facts only, in our own words.
   - Pickup in Dubai, licensed guide, water, cancellation and refund: the company's own page /to_book/private-city-tour-by-fortuner/.

   21 Dec 2026 (client, on the page "Dubai City Tour"): TWO WAYS TO BOOK ONE TOUR, a Shared Tour or a Private Tour, never both.
     shared: { a, c }                       the Shared Tour: the price of one adult and of one child (AED). Adults and children only,
                                            no infants line. A product without "shared" is a private tour only (as the one above).
   The Private Tour is the form above: a vehicle, one price for it, the guests within its seats.
   - Shared Tour AED 79 per adult and AED 69 per child (3 to 12 years): the booking form of that page on the live site.
   - Private Tour: the two vehicles of the same live form, "Private car 7 seater (Max 6 Adults per car)" AED 599 and "Private Van 13
     seater (Max 12 Adults per Van)" AED 999. The van shows the company's picture of its 15 seater coach. More vehicles (the fleet of
     the Private City Tour) are new rows: TO CONFIRM whether the company wants them here, and at which prices.
   - One time, 8:00 AM, and "6 hours": the live form and the live page. Included and not included: the lists of the live page.

   22 Dec 2026 (client: itinerary and video for each city tour; "the Private option with a More Options feature"):
   - A FILM PER TOUR ("video"), shown above the itinerary of the chosen tour. The three films are STAND-INS until the company sends
     its own: Full-Day Dubai = a stock clip of Dubai Marina at night already in the project (Pexels 5057526); Half-Day Dubai and the
     Dubai City Tour = a slow moving shot made from the company's own picture of Downtown; Full-Day Abu Dhabi = the same from its
     own picture of the Etihad Towers. No film for the One-Way Transfer.
   - The itinerary of the Dubai City Tour (twelve stops, pick-up and drop-off, headscarf, tickets, cancellation, "for all ages"): the
     company's own page /to_book/dubai-city-tour/, read 22 Dec 2026, in our words. Its page says "6 hours", "4-5 hours", "9:00 AM to
     2:00 PM" and "9:00 AM to 1:00 PM", its form 8:00 AM: no hours are printed beside the stops. TO CONFIRM.
   - Its child policy on the page (under 3 free, 3 to 10 the child rate) differs from the form (children 3 to 12): TO CONFIRM.
   - MORE VEHICLES on the Dubai City Tour: the ten other vehicles of the fleet under "View more vehicles", as on the Private City
     Tour. Their prices are STAND-INS: the "Half Day Dubai" price of each vehicle's own form on the live site. TO CONFIRM.

   23 Dec 2026 (client: "a separate page for the Grand City Tour Abu Dhabi, showing only the relevant Abu Dhabi tour options"):
   the product "Grand Mosque Abu Dhabi City Tour" takes the form of the Dubai City Tour, with Abu Dhabi values only.
   - Shared Tour AED 149 per adult and AED 119 per child (3 to 12 years), Private Car 7-Seater AED 599 (up to 6), Private Van
     13-Seater AED 999 (up to 12), one time 8:00 AM: the booking form of that page on the live site (read 30 Nov 2026).
   - "10 hours", the transfer from Dubai, the guided visit of the mosque, the photo stop at Emirates Palace, the optional Heritage
     Village and markets, the English-speaking guide: the list of its own live page. Nothing else is claimed as included.
   - Not included: its page has no such list. The three lines here are those of the company's Dubai City Tour page: TO CONFIRM.
   - The dress code and the visit notes of the mosque: as on the Private City Tour (the pages the client named). The film is the
     STAND-IN of the Full-Day Abu Dhabi Tour. More vehicles are new rows, at prices the company gives.
   - Which product he means by "Grand City Tour Abu Dhabi" is MY READING: his site also has "Abu Dhabi City Tour" (adult and child
     AED 120, car 675, van 975), which can take the same form with one more entry here. */
(function () {
  const PICK = 'Private pick-up and drop-off at any hotel or residence in Dubai', CAR = 'Private air-conditioned vehicle, for your group only', GUIDE = 'Licensed, English-speaking tour guide', FUEL = 'Fuel, parking and road tolls', WATER = 'Cold bottled water in the vehicle';
  const CANCEL = [['Cancellation', 'Free up to 24 hours before the tour'], ['Cancellation', 'A 100% charge applies within 24 hours of the tour'], ['Cancellation', 'Refunds, where due, are paid within 7 business days']];
  const FLEX = [['Your route', 'It is your vehicle: skip a stop, stay longer, or add a place within your hours'], ['Your route', 'The order can change with traffic and opening times']];
  const NEWDXB = [
    ['Jumeirah Mosque', 'Drive past', 'One of the most photographed mosques in the city, on the way to the coast.'],
    ['Burj Al Arab', 'Photo stop', 'The sail-shaped hotel, seen from the beach side.'],
    ['Palm Jumeirah and Atlantis', 'Photo stop', 'Along the trunk of the Palm, out to Atlantis.'],
    ['Dubai Marina', 'Photo stop', 'The towers, the yachts and the waterfront walk.'],
    ['Sheikh Zayed Road', 'Drive past', 'The skyline drive from the Marina to Downtown.'],
  ];
  const DOWNTOWN = ['Downtown, Burj Khalifa and Dubai Mall', 'Visit', 'The tower from below, then time in Dubai Mall. Tickets to go up are optional.'];
  const MOSQUE = [['Grand Mosque visit', 'An online access pass is booked ahead for your time; your guide helps you with it'], ['Grand Mosque visit', 'On Fridays visits stop around midday, so the day is planned around the opening hours'],
    ['Dress code at the mosque', 'Women: loose, ankle-length clothing with long sleeves, hair covered'], ['Dress code at the mosque', 'Men: long trousers and a shirt with sleeves'], ['Dress code at the mosque', 'Bring your own abaya: the mosque no longer lends them']];
  window.AET_CITY = {
    'private-city-tour-by-fortuner': {
      name: 'Private City Tour',
      locs: [{ id: 'dubai', n: 'Dubai', cmp: 'Half or Full Day' }, { id: 'abudhabi', n: 'Abu Dhabi', cmp: 'Tour or Transfer' }],
      show: 2,
      veh: [{ n: '7-Seater Car', max: 7, pic: '7 Seater' }, { n: '12-Seater Car', max: 12, pic: '15 Seater Coach' },
        { n: 'Lexus', max: 4, pic: 'Lexus' }, { n: 'Fortuner', max: 6, pic: 'Fortuner' }, { n: 'Nissan Patrol', max: 6, pic: 'Nissan Patrol' }, { n: 'Land Cruiser', max: 6, pic: 'Land Cruiser' }, { n: 'Prado', max: 7, pic: 'Prado' },
        { n: 'Luxury GMC', max: 7, pic: 'Luxury GMC' }, { n: 'Mercedes Benz Viano', max: 9, pic: 'Mercedes Benz Viano' }, { n: '28-Seater Coaster', max: 28, pic: '28 Seater Coaster' }, { n: '37-Seater Coach', max: 37, pic: '37 Seater Coach' }, { n: '53-Seater Coach', max: 53, pic: '53 Seater Coach' }],
      from: '08:00', to: '18:00',
      tours: [
        { n: 'Half-Day Dubai Tour', loc: 'dubai', dur: '4 to 5 hours', last: '14:00', p: [600, 650, 500, 600, 600, 800, 700, 900, 900, 1500, 1900, 3100], video: 'video/city-dubai.mp4',
          sum: 'The modern city: Jumeirah Mosque, Burj Al Arab, the Palm, Dubai Marina and Downtown.', best: 'Short stays, young children, or a day that ends with an evening desert safari.',
          inc: [PICK, CAR, GUIDE, FUEL, WATER, 'A route shaped to your wishes'],
          exc: ['Attraction tickets, such as At the Top at Burj Khalifa', 'Meals and beverages'],
          start: 'Pick-up at your hotel or residence in Dubai', route: NEWDXB.concat([DOWNTOWN]), end: 'Drop-off at your door, with the same driver',
          note: 'Runs as a morning (about 9:00 AM to 1:30 PM) or an afternoon (about 2:00 PM to 6:30 PM).', plan: [],
          know: [['What to wear', 'Comfortable shoes and light clothing'], ['What to wear', 'Sunglasses and a hat for the photo stops']].concat(FLEX, CANCEL) },
        { n: 'Full-Day Dubai Tour', loc: 'dubai', dur: '8 to 10 hours', last: '10:00', p: [800, 1200, 900, 800, 999, 1600, 1000, 1700, 1700, 2500, 3100, 4900], video: 'video/city-dubai-marina.mp4',
          sum: 'Everything in the half day, plus old Dubai: Al Fahidi, an abra across the Creek, the Gold and Spice Souks, and the Museum of the Future.', best: 'A first visit, when you want both the old town and the skyline.',
          inc: [PICK, CAR, GUIDE, FUEL, WATER, 'A route shaped to your wishes'],
          exc: ['Attraction tickets, such as At the Top at Burj Khalifa and the Museum of the Future', 'The abra fare (a few dirhams, paid on the boat)', 'Meals and beverages'],
          start: 'Pick-up at your hotel or residence in Dubai',
          route: [['Al Fahidi Historical District', 'Visit', 'Lanes and wind towers: the city as it was before the skyline.'], ['Abra ride across Dubai Creek', 'Visit', 'A short crossing to Deira on a wooden water taxi.'], ['Gold Souk and Spice Souk', 'Visit', 'Time to walk the stalls, browse and bargain.']].concat(NEWDXB, [['Museum of the Future', 'Photo stop', 'The silver ring with its Arabic calligraphy, from outside.'], DOWNTOWN]),
          end: 'Drop-off at your door, with the same driver', note: '',
          plan: [['9:00 AM', 'Pick-up', 'Your guide meets you at your hotel.'], ['9:30 AM', 'Al Fahidi Historical District', 'The wind towers and courtyard houses.'], ['10:30 AM', 'The abra and the souks', 'Across the Creek, then the Spice and Gold Souks.'], ['12:00 PM', 'Jumeirah Mosque and Burj Al Arab', 'Along the coast for the first big photo.'], ['1:00 PM', 'Lunch break', 'A place of your choice, not in the price.'], ['2:15 PM', 'Palm Jumeirah and Atlantis', 'Out along the Palm.'], ['3:15 PM', 'Dubai Marina', 'The waterfront and the yachts.'], ['4:00 PM', 'Sheikh Zayed Road and the Museum of the Future', 'The skyline drive and a photo stop.'], ['5:00 PM', 'Downtown and Dubai Mall', 'Burj Khalifa from below, then time in the mall.'], ['6:30 PM', 'Back at your hotel', 'With the same driver.']],
          know: [['What to wear', 'Comfortable shoes: there is walking in Al Fahidi and the souks'], ['What to wear', 'Light, modest clothing suits every stop'], ['What to wear', 'Sunglasses and a hat for the photo stops']].concat(FLEX, CANCEL) },
        { n: 'Full-Day Abu Dhabi Tour', loc: 'abudhabi', dur: '8 to 10 hours', last: '10:00', p: [900, 1300, 1000, 900, 1399, 1700, 1100, 1900, 1800, 2900, 3500, 5500], video: 'video/city-abu-dhabi.mp4',
          sum: 'The capital in one day: inside the Sheikh Zayed Grand Mosque, the palaces, the Corniche, Heritage Village and Yas Island.', best: 'Guests who want to see the capital and be back in Dubai the same evening.',
          inc: [PICK, CAR, GUIDE, FUEL, WATER, 'Time inside the Sheikh Zayed Grand Mosque', 'A route shaped to your wishes'],
          exc: ['The entry fee of the Sheikh Zayed Grand Mosque', 'The Qasr Al Watan ticket', 'Theme park tickets (Ferrari World, Warner Bros. World, Yas Waterworld)', 'Meals and beverages'],
          start: 'Pick-up at your hotel or residence in Dubai, then about an hour and a half by road',
          route: [['Sheikh Zayed Grand Mosque', 'Visit', 'Inside, with time for the courtyard and the prayer halls.'], ['Qasr Al Watan', 'Optional', 'The presidential palace. Its ticket is extra.'], ['Emirates Palace', 'Photo stop', 'The gold-domed hotel on the waterfront.'], ['Etihad Towers', 'Photo stop', 'Five towers above the bay.'], ['The Corniche', 'Drive past', 'The beach on one side, the skyline on the other.'], ['Heritage Village', 'Visit', 'Crafts, a small souk and traditional Emirati life.'], ['Dates Market or Marina Mall', 'Visit', 'Your choice: dates to take home, or the shops.'], ['Saadiyat Island and Yas Island', 'Drive past', 'Past the museums, on to Yas.'], ['Ferrari World', 'Photo stop', 'The red roof, from outside.']],
          end: 'Back to your door in Dubai, about an hour and a half by road', note: '',
          plan: [['8:30 AM', 'Pick-up in Dubai', 'Your guide meets you at your hotel.'], ['10:00 AM', 'Sheikh Zayed Grand Mosque', 'About an hour and a half inside.'], ['11:45 AM', 'Qasr Al Watan or the palaces', 'Go in (ticket extra), or stop at Emirates Palace and Etihad Towers.'], ['1:15 PM', 'Lunch break', 'A place of your choice, not in the price.'], ['2:15 PM', 'The Corniche and Heritage Village', 'The waterfront, then crafts and the small souk.'], ['3:30 PM', 'Dates Market or Marina Mall', 'For gifts or a coffee.'], ['4:15 PM', 'Saadiyat and Yas Islands', 'Ending at Ferrari World.'], ['5:00 PM', 'The drive back', 'About an hour and a half.'], ['6:30 PM', 'Back at your hotel', 'With the same driver.']],
          know: [['Grand Mosque visit', 'An online access pass is booked ahead for your time; your guide helps you with it'], ['Grand Mosque visit', 'Visitors pay a small entry fee'], ['Grand Mosque visit', 'On Fridays visits stop around midday, so we plan the day around the opening hours'],
            ['Dress code at the mosque', 'Women: loose, ankle-length clothing with long sleeves, hair covered'], ['Dress code at the mosque', 'Men: long trousers and a shirt with sleeves'], ['Dress code at the mosque', 'Bring your own abaya: the mosque no longer lends them']].concat(FLEX, CANCEL) },
        { n: 'One-Way Transfer Abu Dhabi', loc: 'abudhabi', dur: 'About 1.5 hours', last: '', p: [450, 650, null, null, null, null, null, null, null, null, null, null],
          sum: 'A private ride from your door in Dubai to your address in Abu Dhabi, without sightseeing.', best: 'Guests who move on to a hotel in the capital.',
          inc: ['Private pick-up at any hotel or residence in Dubai', 'Drop-off at your address in Abu Dhabi', CAR, FUEL, WATER],
          exc: ['Sightseeing stops and a tour guide', 'The way back to Dubai'],
          start: 'Pick-up at your hotel or residence in Dubai', route: [['The road to Abu Dhabi', 'Drive', 'About 140 km, roughly an hour and a half, depending on traffic.']], end: 'Drop-off at your address in Abu Dhabi', note: '', plan: [],
          know: [['Before the ride', 'Give us the pick-up place and the address in Abu Dhabi when you book'], ['Before the ride', 'Tell us about large or extra luggage in advance']].concat(CANCEL) },
      ],
    },
    'dubai-city-tour': {
      name: 'Dubai City Tour',
      shared: { a: 79, c: 69 },
      locs: [{ id: 'dubai', n: 'Dubai', cmp: 'Tour Options' }],
      show: 2,
      veh: [{ n: 'Private Car 7-Seater', max: 6, pic: '7 Seater' }, { n: 'Private Van 13-Seater', max: 12, pic: '15 Seater Coach' },
        { n: 'Lexus', max: 4, pic: 'Lexus' }, { n: 'Fortuner', max: 6, pic: 'Fortuner' }, { n: 'Nissan Patrol', max: 6, pic: 'Nissan Patrol' }, { n: 'Land Cruiser', max: 6, pic: 'Land Cruiser' }, { n: 'Prado', max: 7, pic: 'Prado' },
        { n: 'Luxury GMC', max: 7, pic: 'Luxury GMC' }, { n: 'Mercedes Benz Viano', max: 9, pic: 'Mercedes Benz Viano' }, { n: '28-Seater Coaster', max: 28, pic: '28 Seater Coaster' }, { n: '37-Seater Coach', max: 37, pic: '37 Seater Coach' }, { n: '53-Seater Coach', max: 53, pic: '53 Seater Coach' }],
      from: '08:00', to: '08:00',
      tours: [
        { n: 'Dubai City Tour', loc: 'dubai', dur: '6 hours', last: '', p: [599, 999, 500, 600, 600, 800, 700, 900, 900, 1500, 1900, 3100], sum: '', best: '',
          inc: ['Door to door pick-up and drop (Dubai)', 'Air-conditioned vehicle', 'Professional English-speaking tour guide', 'Scenic stops at the main attractions', 'Bottled water'],
          exc: ['Tickets for attractions such as Burj Khalifa', 'Food and drinks (unless stated)', 'Personal expenses', 'Tips and gratuities'],
          video: 'video/city-dubai.mp4',
          start: 'Pick-up at your hotel or residence in Dubai',
          route: [['Dubai Frame or Museum of the Future', 'Photo stop', 'One of the two landmarks, from outside.'], ['Zabeel Palace', 'Photo stop', 'The residence of the ruling family of Dubai.'], ['Etihad Museum', 'Drive past', 'The museum of the history of the UAE.'], ['Jumeirah Mosque', 'Photo stop', 'One of the most beautiful mosques of the city.'],
            ['Jumeirah Beach and Burj Al Arab', 'Photo stop', 'The sail-shaped hotel and the Arabian Sea, from the beach.'], ['Palm Jumeirah', 'Drive past', 'Along the trunk of the man-made island.'], ['Atlantis, The Palm', 'Visit', 'A stop at the resort at the top of the Palm.'], ['The Pointe', 'Photo stop', 'The view of Atlantis across the water.'],
            ['Dubai Marina and Marina Mall', 'Drive past', 'Through the towers of the Marina.'], ['Mall of the Emirates', 'Drive past', 'The mall known for Ski Dubai.'], ['Burj Khalifa', 'Drive past', 'The tallest building in the world, from the road.'], ['Dubai Mall', 'Visit', 'The last stop: time in one of the largest malls in the world.']],
          end: 'Drop-off at your hotel or residence in Dubai', note: 'The order can change with traffic and opening times.', plan: [],
          know: [['What to wear', 'Casual, comfortable clothes'], ['What to wear', 'Women: bring a headscarf for the mosque'], ['Tickets', 'Entry tickets are not in the price: Burj Khalifa, inside Dubai Frame and other attractions are paid on the spot'], ['Who it suits', 'Family-friendly, for all ages'], ['Who it suits', 'A first visit: the old and the new city in a few hours']].concat(CANCEL) },
      ],
    },
    'grand-mosque-abu-dhabi-city-tour': {
      name: 'Grand Mosque Abu Dhabi City Tour',
      shared: { a: 149, c: 119 },
      locs: [{ id: 'abudhabi', n: 'Abu Dhabi', cmp: 'Tour Options' }],
      show: 2,
      veh: [{ n: 'Private Car 7-Seater', max: 6, pic: '7 Seater' }, { n: 'Private Van 13-Seater', max: 12, pic: '15 Seater Coach' }],
      from: '08:00', to: '08:00',
      tours: [
        { n: 'Grand Mosque Abu Dhabi City Tour', loc: 'abudhabi', dur: '10 hours', last: '', p: [599, 999], sum: '', best: '',
          inc: ['Round-trip transfer from Dubai in an air-conditioned vehicle', 'Guided tour of the Sheikh Zayed Grand Mosque', 'Photo stop at Emirates Palace', 'English-speaking professional tour guide'],
          exc: ['Food and drinks (unless stated)', 'Personal expenses', 'Tips and gratuities'],
          video: 'video/city-abu-dhabi.mp4',
          start: 'Pick-up in Dubai, then about an hour and a half by road',
          route: [['Sheikh Zayed Grand Mosque', 'Visit', 'A guided visit: the courtyard, the domes and the prayer halls.'], ['Emirates Palace', 'Photo stop', 'The gold-domed hotel on the waterfront of the capital.'], ['Heritage Village and the cultural markets', 'Optional', 'Crafts, a small souk and traditional Emirati life.']],
          end: 'Back to Dubai, about an hour and a half by road', note: 'The order can change with traffic and the opening hours of the mosque.', plan: [],
          know: MOSQUE.concat([['Who it suits', 'Guests staying in Dubai who want to see the capital and be back the same evening']], CANCEL) },
      ],
    },
  };
})();
