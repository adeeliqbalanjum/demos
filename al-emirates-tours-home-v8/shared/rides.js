/* Al Emirates Tours · V8 · the starting values of the RIDE form (21 Dec 2026, client: the sixth form, buggies and quad bikes)
   The client's message of 21 Dec 2026 on the page "Evening Desert Safari with Dune Buggy":
   - the price is PER BUGGY, not per adult or child: no Adult and Child boxes;
   - five buggies, each with its own picture, its own price and a plus / minus counter;
   - add-ons that count only when chosen: a Quad Bike (picture, price, counter), an optional Private Pickup at AED 350, and a Desert
     Safari with the list of the desert safari packages;
   - the page of the quad bike gets the same form: the five buggies as its add-ons in a list, the Private Pickup, the Desert Safari.
   Everything the form shows stands in the lists below, so another buggy, another price or another add-on is a new line here (in
   WordPress: a row of the product), never a change of the booking code.
     a ride or an add-on:  { n, note, seats, v, max, img, alt }   name, a short note, seats, the price in AED for ONE, the most one
                                                                  booking takes, its picture ('' = no picture yet: a drawn tile)
     a product:            { kind, per, title, label, main, add, pickup, safari, keep, out }
                           kind = the word in the "Kind" box; per = what one price is for ('buggy', 'bike'); main = what is booked;
                           add = the add-ons with a counter; pickup = the price of the Private Pickup (0 = not offered);
                           safari = offer the desert safari packages; keep = which lines of the company's own "included" list
                           belong to the ride itself (the others belong to the pickup and to the desert safari, which are add-ons
                           now); out = lines for "not included".
     safaris:              the desert safari packages of the add-on, by their page. Names, prices and "per person" / "per car" are
                           read from each tour itself, so a changed price shows here by itself.

   WHERE THE VALUES COME FROM
   - The five names and their order, "per buggy", the Quad Bike add-on, Private Pickup AED 350: the client's message of 21 Dec 2026.
   - THE FIVE BUGGY PRICES ARE STAND-INS, the client sent none: Polaris RZR 2-Seater 799 and 4-Seater 999 are his add-on prices of
     1 Dec 2026 ("2-Seater Buggy", "4-Seater Buggy"); Can-Am 2-Seater 900 and 4-Seater 1,099 are the buggy lines of his live safari
     forms ("Dune Buggy (2-Seater)", "Dune Buggy (4-Seater)"); the Single-Seater 449.10 is the "from" price of this page on the live
     site. TO CONFIRM, all five.
   - Quad Bike AED 150 (30 minutes, Inside Zone) and AED 269 (Outside Zone): the lines of his live forms ("ATV 30 min").
   - The most one booking takes (max): the limits of his live forms where a line exists (2-seater 10, 4-seater 5, quad 20 and 10).
   - Whether AED 350 is for one car, and for how many guests: not said. TO CONFIRM.
   - Pictures: the Polaris RZR 2-Seater is the stock picture already used for the add-on of the safari page (Pexels 20734772); the
     Polaris RZR 4-Seater is a public-domain picture (Wikimedia Commons, "23 Polaris RZR Turbo R Sport" by HJUdall, CC0); the Can-Am
     4-Seater is cut from the company's own picture of this tour. NO PICTURE YET for the Can-Am 2-Seater and the Single-Seater: the
     company has to send them (their boxes show a drawn tile until then).

   22 Dec 2026 (client: "add an Itinerary section, a Before You Go section, the safety information cards as on the Desert Safari page"):
     steps: [label, title, one or two sentences, picture]   the itinerary of the ride, in order
     know:  [icon, heading, [lines]]                        the cards of "Before you go"
   Every fact in them is from the company's own page of this tour on the live site, read 22 Dec 2026 (4 or 5 point harness seat
   belts, helmets and goggles; instructions before the ride; no experience needed; children aged 7 and above; no minimum number;
   30 to 40 minutes of buggy riding, 30 minutes of quad biking; light clothes and closed-toe shoes; sunglasses, sunscreen, a camera;
   early morning or late afternoon; for the bikes: helmets and safety gear, sanitised after every use, first-aid kits on site). The
   "Buggy reference" the client names in his message did not arrive: the layout is the one of the Desert Safari page. TO CONFIRM:
   the place to meet without a pickup, and whether 30 to 40 minutes holds for every buggy.
   The pictures of the steps are the ones the pages already use. */
(function () {
  const BUGGIES = [
    { n: 'Polaris RZR 4-Seater Buggy', seats: 4, v: 999, max: 5, img: 'img/ride-polaris-rzr-4.jpg', alt: 'A Polaris RZR buggy with four seats' },
    { n: 'Polaris RZR 2-Seater Buggy', seats: 2, v: 799, max: 10, img: 'img/tour-x-buggy-2.jpg', alt: 'Two guests in a Polaris RZR buggy with two seats' },
    { n: 'Can-Am 2-Seater Buggy', seats: 2, v: 900, max: 10, img: '', alt: '' },
    { n: 'Can-Am 4-Seater Buggy', seats: 4, v: 1099, max: 5, img: 'img/tour-x-buggy-4.jpg', alt: 'A Can-Am buggy on the dunes' },
    { n: 'Single-Seater Buggy', seats: 1, v: 449.1, max: 10, img: '', alt: '' },
  ];
  const QUAD = { n: 'Quad Bike', note: '30 min · Inside Zone', v: 150, max: 20, img: 'img/tour-x-quad.jpg', alt: 'A quad bike on the sand' };
  const BIKES = [
    { n: 'Quad Bike · Inside Zone', note: '30 minutes', v: 150, max: 20, img: 'img/tour-x-quad.jpg', alt: 'A quad bike on the sand' },
    { n: 'Quad Bike · Outside Zone', note: '30 minutes', v: 269, max: 10, img: 'img/tour-x-quad.jpg', alt: 'A quad bike on the sand' },
  ];
  const OUT = ['Hotel pickup (a Private Pickup can be added when you book)', 'A desert safari package (it can be added when you book)'];
  const WHO = ['users', 'Who can ride', ['No experience is needed: your guide shows you how before the ride', 'Children aged 7 and above can take part', 'No minimum number: even one person can book']];
  const WEAR = ['shirt', 'What to wear and bring', ['Light, breathable clothes', 'Closed-toe shoes', 'Sunglasses, and sunscreen in summer', 'A camera or a charged phone for the dunes']];
  const WHEN = ['sun', 'Best time to ride', ['Early morning or late afternoon, away from the desert heat', 'Morning and evening rides are available']];
  const SAFARI = ['Optional', 'Go on to the desert safari', 'Add a Desert Safari package when you book: dune bashing in a 4x4, a camel ride, the BBQ dinner and the live shows at the camp.', 'img/aet-v5-camp.jpg'];
  const BUGGY_STEPS = [
    ['Getting there', 'Come to the desert, or add a pickup', 'Arrive by yourself, or add the Private Pickup when you book and a car collects you in Dubai.', 'img/aet-v5-pickup.jpg'],
    ['Before the ride', 'Briefing and safety gear', 'Your guide explains the buggy and the way of the ride. Every rider gets a helmet and goggles, and the buggies have 4 or 5 point harness seat belts.', 'img/ride-polaris-rzr-4.jpg'],
    ['The ride', '30 to 40 minutes on the dunes', 'You drive the buggy yourself across the red sand, at your own pace. No experience is needed.', 'img/tour-g-desert-safari-with-dune-buggy.jpg'],
    ['Photo stop', 'The dunes, and the sunset in the evening', 'Time for pictures on the sand. On an evening ride the sun goes down over the dunes.', 'img/aet-v5-sunset.jpg'],
    SAFARI,
  ];
  const BUGGY_KNOW = [WHO, ['shield-check', 'Safety', ['A helmet and goggles for every rider', '4 or 5 point harness seat belts in the buggies', 'Follow the directions of your guide during the ride', 'Dune bashing, in the Desert Safari add-on, is not recommended for pregnant women or guests with back or spinal problems']], WEAR, WHEN];
  const BIKE_STEPS = [
    BUGGY_STEPS[0],
    ['Before the ride', 'Briefing and safety gear', 'Your guide explains the quad bike and the way of the ride. A helmet and safety gear come with every bike.', 'img/tour-x-quad.jpg'],
    ['The ride', '30 minutes on the dunes', 'You ride your own quad bike across the sand. No experience is needed.', 'img/tour-g-desert-safari-with-quad-bike.jpg'],
    BUGGY_STEPS[3],
    SAFARI,
  ];
  const BIKE_KNOW = [WHO, ['shield-check', 'Safety', ['Helmets and safety gear with every quad bike', 'The bikes are well maintained and sanitised after every use', 'First-aid kits on site, and a team trained for emergencies', 'Follow the directions of your guide during the ride']], WEAR, WHEN];
  window.AET_RIDES = {
    safaris: ['desert-safari-dubai-in-99-aed', 'evening-desert-safari-dubai', 'desert-safari-with-falcon-photo', 'premium-desert-safari', 'morning-desert-safari-dubai', 'overnight-desert-safari', 'private-desert-safari', 'private-vip-desert-safari'],
    products: {
      'desert-safari-with-dune-buggy': { kind: 'Dune Buggy Ride', per: 'buggy', title: 'Book your buggy ride', label: 'Dune buggies', main: BUGGIES, add: [QUAD], pickup: 350, safari: true, keep: /buggy/i, out: OUT, steps: BUGGY_STEPS, know: BUGGY_KNOW },
      // the page of the quad bike: the client named its add-ons (the five buggies, the pickup, the desert safari). What is booked on
      // it, the quad bikes per bike in the two zones of his live forms, is OUR READING of "the same for the bike": TO CONFIRM.
      'desert-safari-with-quad-bike': { kind: 'Quad Bike Ride', per: 'bike', title: 'Book your quad bike ride', label: 'Quad bikes', main: BIKES, add: BUGGIES, pickup: 350, safari: true, keep: /quad/i, out: OUT, steps: BIKE_STEPS, know: BIKE_KNOW },
    },
  };
})();
