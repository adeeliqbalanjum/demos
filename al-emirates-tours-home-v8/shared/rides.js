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
     company has to send them (their boxes show a drawn tile until then). */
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
  window.AET_RIDES = {
    safaris: ['desert-safari-dubai-in-99-aed', 'evening-desert-safari-dubai', 'desert-safari-with-falcon-photo', 'premium-desert-safari', 'morning-desert-safari-dubai', 'overnight-desert-safari', 'private-desert-safari', 'private-vip-desert-safari'],
    products: {
      'desert-safari-with-dune-buggy': { kind: 'Dune Buggy Ride', per: 'buggy', title: 'Book your buggy ride', label: 'Dune buggies', main: BUGGIES, add: [QUAD], pickup: 350, safari: true, keep: /buggy/i, out: OUT },
      // the page of the quad bike: the client named its add-ons (the five buggies, the pickup, the desert safari). What is booked on
      // it, the quad bikes per bike in the two zones of his live forms, is OUR READING of "the same for the bike": TO CONFIRM.
      'desert-safari-with-quad-bike': { kind: 'Quad Bike Ride', per: 'bike', title: 'Book your quad bike ride', label: 'Quad bikes', main: BIKES, add: BUGGIES, pickup: 350, safari: true, keep: /quad/i, out: OUT },
    },
  };
})();
