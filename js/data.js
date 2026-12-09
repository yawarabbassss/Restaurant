/* =========================================================
   THE WOK — all site content lives here.
   Change a price, a dish or an opening hour here and every
   section (hero table, set-your-own-table, menu book,
   booking pre-order) picks it up.

   IMAGES: every `img` below is a remote placeholder photo.
   Drop your own files into /assets/img/ and replace the
   URL with e.g. "assets/img/dish-xlb.png".
   VIDEOS: put clips in /assets/video/ with the names used
   in `videos` — if a file is missing the section falls back
   to the photo with an animated flame overlay.
   ========================================================= */

const ph = (tags, lock, w = 900, h = 900) =>
  `https://loremflickr.com/${w}/${h}/${tags}?lock=${lock}`;

window.WOK = {
  brand: {
    name: "The Wok",
    tagline: "Chinese kitchen by the sea",
    phone: "+91 00000 00000",
    email: "hello@thewok.example",
    address: "Beach Road, Seafront Promenade, Your City 000 000",
    web: "www.thewok.example",
  },

  // 0 = Sunday … 6 = Saturday.  null = closed
  hours: {
    0: ["12:00", "23:30"],
    1: null,
    2: ["17:45", "23:30"],
    3: ["17:45", "23:30"],
    4: ["17:45", "23:30"],
    5: ["17:45", "01:00"],
    6: ["12:00", "01:00"],
  },

  ticker: [
    "Sunset tables open from 5:45 PM",
    "Private beach cabanas for celebrations",
    "Tea pairing menu now pouring",
    "Live wok station every evening",
    "Dim sum brunch · Saturday & Sunday",
  ],

  /* ---------- 8 signature dishes on the rotating hero table ---------- */
  signature: [
    { id: "xlb", name: ["Truffle", "Xiao Long Bao"], cat: "To start", price: 595, veg: false,
      desc: "Six soup dumplings, eighteen pleats each, a shaving of black truffle and ginger vinegar.",
      notes: "Silky, rich, aromatic", ing: ["Black truffle", "Ginger", "Pork broth", "Vinegar"],
      img: ph("xiaolongbao,dumplings", 11), tone: "#e9d3a5" },
    { id: "wontons", name: ["Red Oil", "Wontons"], cat: "Back to the table", price: 475, veg: false,
      desc: "Silky pork wontons in Sichuan chilli oil and black vinegar, crushed peanuts and sesame.",
      notes: "Fiery, tangy, nutty", ing: ["Dried chilli", "Peanuts", "Garlic", "Sesame", "Spring onion"],
      img: ph("wontons,chilli", 12), tone: "#c8401f" },
    { id: "kungpao", name: ["Kung Pao", "Prawns"], cat: "From the wok", price: 895, veg: false,
      desc: "Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper.",
      notes: "Numbing, smoky, sweet-hot", ing: ["Dried chilli", "Cashews", "Star anise", "Sichuan pepper", "Spring onion"],
      img: ph("kungpao,prawns", 13), tone: "#d0531f" },
    { id: "greens", name: ["Fire-Tossed", "Pak Choi"], cat: "From the wok", price: 445, veg: true,
      desc: "Baby pak choi charred at the edges, golden fried garlic and a whisper of dried chilli.",
      notes: "Charred, garlicky, fresh", ing: ["Garlic", "Pak choi", "Dried chilli", "Ginger"],
      img: ph("bokchoy,stirfry", 14), tone: "#4e7a2a" },
    { id: "duck", name: ["Cantonese", "Roast Duck"], cat: "From the roast", price: 1295, veg: false,
      desc: "Lacquered mahogany skin fanned over plum sauce, cucumber and spring onion batons.",
      notes: "Crisp, lacquered, juicy", ing: ["Plum sauce", "Cucumber", "Star anise", "Spring onion"],
      img: ph("roastduck,peking", 15), tone: "#8d3216" },
    { id: "dandan", name: ["Dan Dan", "Noodles"], cat: "Noodles & rice", price: 545, veg: false,
      desc: "Hand-pulled noodles in chilli-sesame sauce, crispy minced chicken and peanuts.",
      notes: "Nutty, spicy, slurpable", ing: ["Peanuts", "Chilli oil", "Bok choy", "Sesame"],
      img: ph("dandan,noodles", 16), tone: "#b64820" },
    { id: "friedrice", name: ["Prawn Wok", "Fried Rice"], cat: "Noodles & rice", price: 645, veg: false,
      desc: "Smoky jasmine rice, egg and pink prawns, finished with a spoon of house XO sauce.",
      notes: "Smoky, savoury, golden", ing: ["Prawns", "Egg", "XO sauce", "Spring onion"],
      img: ph("friedrice,prawn", 17), tone: "#d8a743" },
    { id: "mango", name: ["Mango", "Pomelo Sago"], cat: "Something sweet", price: 395, veg: true,
      desc: "Bright mango cream, sago pearls, mango cubes and pomelo, with a small mint leaf.",
      notes: "Cool, bright, silky", ing: ["Mango", "Pomelo", "Mint", "Lychee"],
      img: ph("mango,dessert", 18), tone: "#f2b21f" },
  ],

  /* ---------- "Set your own table" list ---------- */
  tabs: ["To start", "From the wok", "From the roast", "Noodles & rice", "Something sweet"],
  dishes: [
    { id: "xlb", tab: "To start", name: "Truffle Xiao Long Bao", price: 595, veg: false, desc: "Six soup dumplings, eighteen pleats each, a shaving of black truffle.", img: ph("xiaolongbao,dumplings", 11) },
    { id: "wontons", tab: "To start", name: "Red Oil Wontons", price: 475, veg: false, desc: "Silky pork wontons in Sichuan chilli oil and black vinegar, crushed peanuts.", img: ph("wontons,chilli", 12) },
    { id: "springrolls", tab: "To start", name: "Crispy Spring Rolls", price: 345, veg: true, desc: "Golden rolls of cabbage, carrot and glass noodles with sweet chilli dip.", img: ph("springrolls", 21) },
    { id: "hargow", tab: "To start", name: "Prawn Har Gow", price: 495, veg: false, desc: "Translucent crystal-skin dumplings filled with whole prawn and bamboo shoot.", img: ph("hargow,dimsum", 22) },
    { id: "kungpao", tab: "From the wok", name: "Kung Pao Prawns", price: 895, veg: false, desc: "Tiger prawns at full flame with dried chillies and cashews.", img: ph("kungpao,prawns", 13) },
    { id: "greens", tab: "From the wok", name: "Fire-Tossed Pak Choi", price: 445, veg: true, desc: "Wok-charred baby pak choi, golden garlic, dried chilli.", img: ph("bokchoy,stirfry", 14) },
    { id: "blackpepper", tab: "From the wok", name: "Black Pepper Chicken", price: 745, veg: false, desc: "Tender chicken, cracked black pepper, onions and peppers.", img: ph("blackpepper,chicken", 23) },
    { id: "broccoli", tab: "From the wok", name: "Garlic Broccoli", price: 445, veg: true, desc: "Tender stems glossed in garlic sauce, toasted sesame.", img: ph("broccoli,garlic", 24) },
    { id: "duck", tab: "From the roast", name: "Cantonese Roast Duck", price: 1295, veg: false, desc: "Lacquered skin, plum sauce, cucumber and spring onion.", img: ph("roastduck,peking", 15) },
    { id: "charsiu", tab: "From the roast", name: "Honey Char Siu", price: 845, veg: false, desc: "Sticky honey-glazed barbecue pork, sliced thin.", img: ph("charsiu,bbq", 25) },
    { id: "porkbelly", tab: "From the roast", name: "Crackling Pork Belly", price: 925, veg: false, desc: "Blistered crackling skin, five-spice, mustard.", img: ph("porkbelly,crispy", 26) },
    { id: "dandan", tab: "Noodles & rice", name: "Dan Dan Noodles", price: 545, veg: false, desc: "Chilli-sesame sauce, crispy minced chicken, peanuts.", img: ph("dandan,noodles", 16) },
    { id: "friedrice", tab: "Noodles & rice", name: "Prawn Wok Fried Rice", price: 645, veg: false, desc: "Smoky jasmine rice, egg, prawns, XO sauce.", img: ph("friedrice,prawn", 17) },
    { id: "hakka", tab: "Noodles & rice", name: "Hakka Veg Noodles", price: 495, veg: true, desc: "Wok-tossed noodles, crunchy vegetables, soy and chilli.", img: ph("hakka,noodles", 27) },
    { id: "eggrice", tab: "Noodles & rice", name: "Egg Fried Rice", price: 395, veg: false, desc: "The classic: jasmine rice, egg, spring onion.", img: ph("eggfriedrice", 28) },
    { id: "mango", tab: "Something sweet", name: "Mango Pomelo Sago", price: 395, veg: true, desc: "Mango cream, sago pearls, pomelo, mint.", img: ph("mango,dessert", 18) },
    { id: "coconut", tab: "Something sweet", name: "Coconut Pudding", price: 345, veg: true, desc: "Wobbly coconut milk pudding, palm sugar syrup.", img: ph("coconut,pudding", 29) },
    { id: "sesameballs", tab: "Something sweet", name: "Sesame Balls", price: 325, veg: true, desc: "Crisp sesame shells, molten red bean centre.", img: ph("sesameballs", 30) },
    { id: "mangopancake", tab: "Something sweet", name: "Mango Pancake", price: 375, veg: true, desc: "Soft crepe, fresh cream and a whole mango cheek.", img: ph("mango,crepe", 31) },
  ],

  cravings: [
    { label: "Dim Sum", tab: "To start", img: ph("dimsum", 41, 300, 300) },
    { label: "From the Wok", tab: "From the wok", img: ph("wok,stirfry", 42, 300, 300) },
    { label: "Roast", tab: "From the roast", img: ph("roastduck", 43, 300, 300) },
    { label: "Noodles", tab: "Noodles & rice", img: ph("noodles", 44, 300, 300) },
    { label: "Rice", tab: "Noodles & rice", img: ph("friedrice", 45, 300, 300) },
    { label: "Dessert", tab: "Something sweet", img: ph("dessert,mango", 46, 300, 300) },
    { label: "Cocktails", tab: "cocktails", img: ph("cocktail", 47, 300, 300) },
    { label: "Mocktails", tab: "cocktails", img: ph("mocktail", 48, 300, 300) },
    { label: "Tea", tab: "menu", img: ph("tea,oolong", 49, 300, 300) },
  ],

  /* ---------- Kitchen combos ---------- */
  combos: [
    { tag: "Chef's pick", kind: "Steamer", name: "Dim Sum Party Box", sub: "4 baskets · 2 teas · for 2", old: 2180, price: 1690, rating: "4.9", count: "3.8K", img: ph("dimsum,steamer", 51, 700, 560) },
    { tag: "Signature", kind: "Roast", name: "Roast Duck Feast", sub: "Half duck · fried rice · 2 cocktails", old: 3450, price: 2750, rating: "4.9", count: "2.1K", img: ph("roastduck", 52, 700, 560) },
    { tag: "Date night", kind: "Wok", name: "Wok & Spritz for Two", sub: "2 wok mains · noodles · 2 spritz", old: 2690, price: 2190, rating: "4.8", count: "1.6K", img: ph("wok,flame", 53, 700, 560) },
    { tag: "Group", kind: "Sharing", name: "Sunset Table for Six", sub: "Hotpot · 6 mains · pitcher", old: 8900, price: 6990, rating: "5.0", count: "940", img: ph("hotpot,chinese", 54, 700, 560) },
  ],

  /* ---------- Dining strips ---------- */
  strips: [
    { name: "Roast Duck", img: ph("roastduck", 61, 900, 1000) },
    { name: "Dim Sum", img: ph("dimsum,steam", 62, 900, 1000) },
    { name: "Wok Station", img: ph("wok,fire", 63, 900, 1000) },
    { name: "Hand-Pulled", img: ph("noodles,chopsticks", 64, 900, 1000) },
    { name: "Oolong Service", img: ph("tea,teapot", 65, 900, 1000) },
    { name: "Sichuan Pantry", img: ph("sichuan,chilli", 66, 900, 1000) },
    { name: "Dumpling Bar", img: ph("dumplings,chef", 67, 900, 1000) },
    { name: "The Bar", img: ph("cocktail,bar", 68, 900, 1000) },
    { name: "Long Tables", img: ph("restaurant,dinner", 69, 900, 1000) },
  ],

  /* ---------- Menu book chapters ---------- */
  book: [
    { chip: "Dim Sum", cn: "点心", title: "Dim Sum", line: "Folded by hand every morning, steamed to order", photoTitle: "Dim Sum", photoSub: "Steamed, pleated and folded by hand",
      img: ph("dimsum,steam", 71, 800, 1000),
      items: [["Truffle Xiao Long Bao", "Soup dumplings, black truffle, ginger vinegar", 595, 0], ["Crystal Prawn Har Gow", "Translucent wheat-starch skin, bamboo shoot", 545, 0], ["Red Oil Wontons", "Pork & chive, Sichuan chilli oil, black vinegar", 475, 0], ["Golden Pot Stickers", "Pan-crisped, lacy base, sesame soy dip", 445, 0], ["Jade Spinach Dumplings", "Water chestnut, shiitake, glass noodle", 425, 1]] },
    { chip: "From the Wok", cn: "镬炒", title: "From the Wok", line: "Full flame, thirty seconds, wok hei in every bite", photoTitle: "From the Wok", photoSub: "Full flame, fairly seconds, wok hei in every bite",
      img: ph("wok,fire,flame", 72, 800, 1000),
      items: [["Kung Pao Prawns", "Dried chilli, cashew, Sichuan pepper", 895, 0], ["Black Pepper Lamb", "Cracked pepper, onion, capsicum", 945, 0], ["Fire-Tossed Greens", "Pak choi, garlic, dried chilli", 445, 1], ["Sichuan Hot Pot Tofu", "Silken tofu, mala, black bean", 545, 1], ["Ginger Scallion Fish", "Sea bass, young ginger, soy", 995, 0]] },
    { chip: "Roast", cn: "烧味", title: "Roast", line: "Hung, glazed and roasted in-house, carved at the table", photoTitle: "Roast", photoSub: "Hung, glazed and roasted in-house",
      img: ph("roastduck,chinatown", 73, 800, 1000),
      items: [["Cantonese Roast Duck", "Half duck, plum sauce, pancakes", 1295, 0], ["Honey Char Siu", "Sticky honey glaze, sliced thin", 845, 0], ["Crackling Pork Belly", "Five-spice, blistered skin", 925, 0], ["Soy Chicken", "Master stock, ginger scallion", 745, 0], ["Roast Mushroom Platter", "King oyster, shiitake, hoisin", 595, 1]] },
    { chip: "Noodles & Rice", cn: "面饭", title: "Noodles & Rice", line: "Pulled, cut and tossed by hand", photoTitle: "Noodles & Rice", photoSub: "Pulled, cut and tossed by hand",
      img: ph("noodles,chopsticks", 74, 800, 1000),
      items: [["Dan Dan Noodles", "Chilli-sesame, minced chicken, peanut", 545, 0], ["Hand-Pulled Beef Noodle", "Slow braised beef, clear broth", 695, 0], ["Prawn Wok Fried Rice", "XO sauce, egg, spring onion", 645, 0], ["Hakka Veg Noodles", "Soy, chilli, crunchy veg", 495, 1], ["Claypot Mushroom Rice", "Shiitake, lap cheong-style soy", 595, 1]] },
    { chip: "Bar & Tea", cn: "茶酒", title: "Bar & Tea", line: "Cocktails built on Chinese spirits, teas and spice", photoTitle: "Bar & Tea", photoSub: "Cocktails built on Chinese spirits, teas and spice",
      img: ph("lantern,bar", 75, 800, 1000),
      items: [["Smoked Lychee Old Fashioned", "Bourbon, lychee, oolong smoke", 695, 1], ["The Sichuan Negroni", "Gin, Campari, peppercorn vermouth", 645, 1], ["Jasmine Highball", "Jasmine tea, soda, yuzu", 545, 1], ["Monk Fruit Mule", "Ginger beer, lime, monk fruit", 495, 1], ["Iron Goddess Oolong", "Pot for two, gongfu style", 395, 1]] },
  ],
  tasting: { cn: "镬气宴", title: ["The", "Fire", "Tasting"], items: ["Truffle xiao long bao", "Red oil wontons", "Kung pao prawns", "Cantonese roast duck", "Dan dan noodles", "Jasmine & lychee sorbet"], price: 2950 },

  /* ---------- Booking ---------- */
  times: ["6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM"],
  zones: [
    { name: "Bar counter", img: ph("bar,counter", 81, 300, 200) },
    { name: "Terrace", img: ph("terrace,restaurant", 82, 300, 200) },
    { name: "Lounge", img: ph("lounge,restaurant", 83, 300, 200) },
    { name: "Sunset deck", img: ph("sunset,beach,dinner", 84, 300, 200) },
  ],
  bookingPhotos: [ph("cocktail,woman", 91, 900, 1100), ph("restaurant,friends", 92, 900, 1100), ph("bar,night", 93, 900, 1100)],

  /* ---------- Cocktail reel ---------- */
  ribbon: ["Jasmine Negroni", "Lychee Spritz", "Champagne Nights", "Sunset Sessions", "Neon Fridays", "Sichuan Rita", "Yuzu Sunset"],
  typeWords: ["Dangerously", "Much too", "Wildly", "Seriously"],
  cocktails: [
    { name: "Sichuan Rita", img: ph("margarita,cocktail", 101, 600, 760) },
    { name: "Neon Sour", img: ph("cocktail,neon", 102, 600, 760) },
    { name: "Jasmine Negroni", img: ph("negroni,cocktail", 103, 600, 760) },
    { name: "Oolong Fashioned", img: ph("oldfashioned,whisky", 104, 600, 760) },
    { name: "Yuzu Sunset", img: ph("cocktail,orange", 105, 600, 760) },
    { name: "Lychee Spritz", img: ph("spritz,cocktail", 106, 600, 760) },
    { name: "Golden Coupe", img: ph("coupe,cocktail", 107, 600, 760) },
    { name: "Champagne Rain", img: ph("champagne", 108, 600, 760) },
  ],

  /* ---------- Offers slider ---------- */
  offers: [
    { script: "Today's", big: "Special", sub: "Kung Pao Prawns", day: "Every day · from 6 PM", save: "20%", img: ph("kungpao,prawns", 13, 700, 700) },
    { script: "Hand-folded", big: "Dim Sum", sub: "Brunch Feast", day: "Saturday & Sunday", save: "30%", img: ph("xiaolongbao,dumplings", 11, 700, 700) },
    { script: "Carved for you", big: "Roast", sub: "Duck Night", day: "Every Friday", save: "25%", img: ph("roastduck,peking", 15, 700, 700) },
  ],

  /* ---------- Bar nights ---------- */
  nights: [
    { day: "Sunday", name: "Sunset Sessions", when: "Sunday", desc: "Golden hour on the deck, DJ from 5, spritz towers.", img: ph("sunset,cocktail,party", 111, 600, 520) },
    { day: "The Lounge", name: "Red Room", when: "The Lounge", desc: "Low lights, red velvet, slow negronis till late.", img: ph("cocktails,toast", 112, 600, 520) },
    { day: "Signature", name: "Sichuan Rita", when: "Signature", desc: "Blood orange, chilli salt rim, a sprig of fire.", img: ph("cocktail,red,party", 113, 600, 520) },
    { day: "Weekends", name: "Late Night", when: "Fri – Sat", desc: "Kitchen open till 1, dumplings and dancing.", img: ph("dinner,friends,restaurant", 114, 600, 520) },
    { day: "Friday", name: "Neon Fridays", when: "Friday", desc: "Neon, bass and a bar that does not close early.", img: ph("neon,party", 115, 600, 520) },
    { day: "Thursday", name: "Ladies Night", when: "Thursday", desc: "Two signatures on the house, 7 to 10 PM.", img: ph("girls,cocktail", 116, 600, 520) },
    { day: "Saturday", name: "Live Sets", when: "Saturday", desc: "Live band from 9, dim sum till late.", img: ph("liveband,bar", 117, 600, 520) },
    { day: "Wednesday", name: "After Work", when: "Wednesday", desc: "Happy hour 5 – 8, half-price highballs.", img: ph("afterwork,drinks", 118, 600, 520) },
    { day: "Sunday", name: "Slow Sundays", when: "Sunday", desc: "Long lunch, tea pairing and dim sum.", img: ph("brunch,friends", 119, 600, 520) },
    { day: "Daily", name: "Book the Bar", when: "Any night", desc: "Private bar hire for up to 40 guests.", img: ph("cocktailbar,night", 120, 600, 520) },
  ],

  videos: {
    kitchen: { src: "assets/video/kitchen.mp4", mobile: "assets/video/kitchen-540.mp4", poster: ph("wok,fire,chef", 131, 1600, 900) },
    fire: { src: "assets/video/fire.mp4", mobile: "assets/video/fire-540.mp4", poster: ph("wok,flame", 132, 1600, 900) },
    steam: { src: "assets/video/steam.mp4", mobile: "assets/video/steam-540.mp4", poster: ph("steam,dumplings", 133, 1600, 900) },
  },
};
