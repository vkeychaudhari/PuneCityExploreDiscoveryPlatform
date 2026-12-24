/* =========================================================
   Pune Is Best City — website cha sagla content
   ---------------------------------------------------------
   Navin reel / thikan add karaycha asel tar FAKT hi file badla.
   PLACES madhla ek block copy kara, paste kara ani mahiti badla.
   Prateka thikani "mr" = Marathi, "en" = English.
   Badal kelyavar chalva:  node tools/build.mjs
   (te pratyek thikanache page ani sitemap parat banavte)
   ========================================================= */

window.SITE = {
  name: "Pune Is Best City",
  // Website cha live patta, shevti "/" sobat. Domain badlala tar ithe badla.
  url: "https://vkeychaudhari.github.io/PuneCityExploreDiscoveryPlatform/",
  handle: "pune_is_best_city",
  instagram: "https://www.instagram.com/pune_is_best_city/",
  instagramDM: "https://ig.me/m/pune_is_best_city",
  youtube: "https://www.youtube.com/@Puneisbestcity",
  threads: "https://www.threads.com/@pune_is_best_city",

  followers: "580+", // Instagram followers (21 Dec 2026 la 581) — vadhle ki ithe update kara

  // Pahije asel tar bhara; rikama asel tar button disnar nahi
  email: "", // e.g. "collab@example.com"
  whatsapp: "", // e.g. "919876543210" (country code sobat, + nako)

  // YouTube Shorts che IDs: youtube.com/shorts/<ID>
  youtubeShorts: ["Fzm9KYL-eBk", "JEflEtH6F8c"],

  // Collab page sathi Instagram Insights madhle aakde, e.g.:
  // { value: "50K+", mr: "महिन्याचे व्ह्यूज", en: "Monthly views" }
  extraStats: [],
};

window.CATEGORIES = [
  {
    id: "mandir",
    emoji: "🛕",
    mr: "मंदिरं",
    en: "Temples",
    desc: {
      mr: "जागृत देवस्थानं, डोंगरावरचे गड आणि शांत, कमी माहितीची मंदिरं.",
      en: "Revered shrines, hilltop temples and quiet, lesser-known gems.",
    },
  },
  {
    id: "food",
    emoji: "🍽️",
    mr: "खाऊगिरी",
    en: "Food",
    desc: {
      mr: "गावरान थाळ्यांपासून ते तलावाकाठच्या जेवणापर्यंत — पोटभर आणि मनभर.",
      en: "From village-style thalis to lakeside dinners — food that fills the heart too.",
    },
  },
  {
    id: "weekend",
    emoji: "🏞️",
    mr: "वीकेंड प्लॅन",
    en: "Weekend plans",
    desc: {
      mr: "पुण्याहून एका दिवसात जाऊन येता येतील अशा भारी सफरी.",
      en: "Great day trips you can do from Pune.",
    },
  },
  {
    id: "hidden",
    emoji: "💎",
    mr: "हिडन जेम्स",
    en: "Hidden gems",
    desc: {
      mr: "फार लोकांना माहीत नसलेली, पण माहीत असायलाच हवीत अशी ठिकाणं.",
      en: "Places few people know about — but everyone should.",
    },
  },
  {
    id: "utsav",
    emoji: "🚩",
    mr: "उत्सव-परंपरा",
    en: "Festivals & traditions",
    desc: {
      mr: "गणेशोत्सव, वारी आणि आपल्या मातीतल्या परंपरा.",
      en: "Ganeshotsav, the Wari and traditions rooted in our soil.",
    },
  },
  {
    id: "lifestyle",
    emoji: "🎬",
    mr: "लाइफस्टाइल",
    en: "Lifestyle",
    desc: {
      mr: "हटके अनुभव, खेळ आणि पुण्यातले इव्हेंट्स.",
      en: "Unique experiences, sports and events around Pune.",
    },
  },
];

/* ---------------------------------------------------------
   Prateka thikanachi mahiti:
   id       — chhota English naav, spaces nakot (link sathi)
   cat      — mukhya category (vartun id: mandir, food, ...)
   tags     — itar categories (optional)
   reel     — reel link madhla code: instagram.com/reel/<CODE>/
   yt       — YouTube Short ID (optional)
   date     — reel chi tarikh (YYYY-MM-DD)
   map      — Google Maps var shodhaycha text; nasel tar null
   lat, lng — nakashavarchi jaga (optional). Google Maps var tya jagevar
              right-click kara; varchya ankdyavar click kela ki copy hotat.
   kind     — "event" (utsav/spardha) kiva "experience"; sadhya jagesathi
              lihu naka. Fakt sadhya jaga "Aaj kuthe jaycha?" madhe yetat.
   handle   — reel madhe tag kelela Instagram account (optional)
   photo    — "assets/img/places/naav.jpg" (optional; nasel tar rangit card)
   photoY   — photo cha konta bhag card var disava: 0 = varcha, 50 = madhla,
              100 = khalcha (default 40)
   pinned   — true asel tar Home page var "Sadhya gajtay" madhe
   --------------------------------------------------------- */
window.PLACES = [
  {
    id: "windmill-chandani-chowk",
    cat: "food",
    tags: ["lifestyle"],
    emoji: "🍕",
    name: { mr: "विंडमिल रूफटॉप", en: "Windmill Rooftop" },
    area: { mr: "चांदणी चौक, पुणे", en: "Chandani Chowk, Pune" },
    desc: {
      mr: "चांदणी चौकातलं दिव्यांनी उजळलेलं रूफटॉप! वुड-फायर ओव्हनमधला गरमागरम पिझ्झा, सुशी, कबाब आणि डेझर्टचा मल्टी-क्युझिन मेन्यू, भन्नाट कॉकटेल्स आणि छतावरून दिसणारा पुण्याचा सिटी व्ह्यू.",
      en: "A rooftop glowing with lights at Chandani Chowk! Hot pizza from a wood-fired oven, a multi-cuisine menu of sushi, kebabs and desserts, great cocktails and a city view of Pune from the terrace.",
    },
    facts: [
      { mr: "ख्रिसमस व्हिलेज: सांता, रेनडिअर आणि जायंट ख्रिसमस ट्री 🎄 (रीलनुसार)", en: "Christmas village with Santa, reindeer and a giant tree 🎄 (as per the reel)" },
      { mr: "प्लॉट नं. ४४–४५, चांदणी चौक, कोथरूड", en: "Plot No. 44–45, Chandani Chowk, Kothrud" },
    ],
    reel: "DhUDVcHTzAX",
    photo: "assets/img/places/windmill-chandani-chowk.jpg",
    photoY: 69,
    date: "2026-12-23",
    map: "Windmill Pune Chandani Chowk",
    lat: 18.50654,
    lng: 73.78385,
    keywords: "rooftop restaurant pizza sushi kebab cocktails christmas new year kothrud bavdhan city view",
  },
  {
    id: "panshet-junction-camping",
    cat: "weekend",
    tags: [],
    emoji: "🏕️",
    name: { mr: "पानशेत जंक्शन कॅम्पिंग अँड रिसॉर्ट", en: "Panshet Junction Camping & Resort" },
    area: { mr: "पानशेत · पुण्यापासून ~दीड तास", en: "Panshet · ~1.5 hrs from Pune" },
    desc: {
      mr: "पुण्यापासून फक्त दीड तासावर असा स्वर्ग! डोम टेंट्स आणि कॉटेजेस, रात्रीची रोषणाई, स्विमिंग पूल, लाईव्ह म्युझिक आणि थंडीत कॅम्पफायर. जेवणात कांदा भजी, चिकन, फिश फ्राय, आणि सकाळी गरम चहा, सूर्योदय आणि मिसळ-पाव.",
      en: "A slice of paradise just 1.5 hours from Pune! Dome tents and cottages, night lights, a swimming pool, live music and a campfire on cold nights. Kanda bhaji, chicken and fish fry for dinner — and hot chai, a sunrise and misal-pav in the morning.",
    },
    facts: [
      { mr: "जवळच पानशेत धरणावर स्पीड बोटिंग 🚤", en: "Speed boating at Panshet dam nearby 🚤" },
      { mr: "वांजळवाडी–कादवे रोड, पानशेत", en: "Wanjalwadi–Kadave Road, Panshet" },
    ],
    reel: "DhMQ0ITI-ou",
    photo: "assets/img/places/panshet-junction-camping.jpg",
    photoY: 58,
    date: "2026-12-20",
    map: "Panshet Junction Camping and Resort",
    lat: 18.36931,
    lng: 73.62164,
    keywords: "camping resort tent campfire panshet dam boating stay weekend",
  },
  {
    id: "planet-nine-bavdhan",
    cat: "food",
    tags: ["lifestyle"],
    emoji: "🌊",
    name: { mr: "प्लॅनेट 9", en: "Planet 9" },
    area: { mr: "बावधन, पुणे", en: "Bavdhan, Pune" },
    desc: {
      mr: "पाण्यात बसून जेवण! वाळूत किंवा पाण्यात टेबल, खुल्या आकाशाखाली चमचमते लाईट्स, लाईव्ह म्युझिक आणि एकदम चिल वाइब. चीझी स्टार्टर्स, रंगीत मॉकटेल्स, मसालेदार फिश फ्राय आणि शेवटी गरमागरम चॉकलेट डेझर्ट.",
      en: "Dine with your feet in the water! Tables on sand or in water, twinkling lights under the open sky, live music and a relaxed vibe. Cheesy starters, colourful mocktails, spicy fish fry and a warm chocolate dessert to finish.",
    },
    facts: [
      { mr: "ख्रिसमससाठी खास सजावट — सांताबाबा पण आलेत 🎅 (रीलनुसार)", en: "Special Christmas decor — Santa's here too 🎅 (as per the reel)" },
      { mr: "पौड रोड, भूगाव–बावधन", en: "Paud Road, Bhugaon–Bavdhan" },
    ],
    reel: "DhHFucCzhyj",
    photo: "assets/img/places/planet-nine-bavdhan.jpg",
    photoY: 55,
    date: "2026-12-18",
    map: "Planet Nine Elemental Kitchen & Bar Bavdhan",
    lat: 18.50306,
    lng: 73.76132,
    keywords: "restaurant water dining sand live music christmas mocktails fish bavdhan paud road",
  },
  {
    id: "rio-kitchen-bar-hinjawadi",
    cat: "food",
    tags: ["lifestyle"],
    emoji: "🍸",
    name: { mr: "रिओ किचन अँड बार", en: "Rio Kitchen & Bar" },
    area: { mr: "हिंजवडी, पुणे", en: "Hinjawadi, Pune" },
    desc: {
      mr: "हिंजवडीत पार्टीसाठी भारी जागा! प्रशस्त इंटीरियर, भरगच्च बार, जागोजागी फोटोसाठी भारी स्पॉट्स आणि लेट नाईट डीजे सेट्ससोबत मोठा डान्स फ्लोर. ताटात चीझी स्टार्टर्स, क्रिस्पी फ्राईज, गरमागरम नान आणि शेवटी सिझलिंग ब्राउनी!",
      en: "A great party spot in Hinjawadi! Spacious interiors, a well-stocked bar, photo spots all around and a big dance floor with late-night DJ sets. On the plate: cheesy starters, crispy fries, hot naan — and a sizzling brownie to finish!",
    },
    facts: [
      { mr: "हिंजवडी–वाकड रोडवर, विवांता हॉटेलसमोर", en: "On Hinjewadi–Wakad Road, opposite Vivanta Hotel" },
      { mr: "लेट नाईट डीजे — वीकेंड पार्टीसाठी बेस्ट", en: "Late-night DJ sets — made for a weekend party" },
    ],
    reel: "DhFOv4RTFNM",
    photo: "assets/img/places/rio-kitchen-bar-hinjawadi.jpg",
    photoY: 30,
    date: "2026-12-17",
    map: "Rio Kitchen And Bar Hinjawadi Pune",
    lat: 18.5904,
    lng: 73.7454,
    keywords: "bar pub party nightlife dj restaurant drinks hinjawadi wakad",
  },
  {
    id: "prati-shirdi-sai-mandir",
    cat: "mandir",
    tags: ["weekend"],
    emoji: "🙏",
    name: { mr: "प्रति शिर्डी साई मंदिर", en: "Prati Shirdi Sai Mandir" },
    area: { mr: "शिरगाव, मावळ · पुण्यापासून ~३० किमी", en: "Shirgaon, Maval · ~30 km from Pune" },
    desc: {
      mr: "सोनेरी झळाळी असलेलं भव्य-दिव्य साई मंदिर, शांत परिसर आणि मनाला समाधान देणारं दर्शन. दर्शनानंतर प्रसाद घ्यायला विसरू नका!",
      en: "A grand, golden Sai Baba temple with peaceful surroundings and a deeply calming darshan. Don't leave without the prasad!",
    },
    facts: [
      { mr: "पुण्यापासून सुमारे ३० किमी — अर्ध्या दिवसाची छान सफर", en: "About 30 km from Pune — a lovely half-day trip" },
    ],
    reel: "Dg6DVYOIHE-",
    photo: "assets/img/places/prati-shirdi-sai-mandir.jpg",
    photoY: 35,
    yt: "JEflEtH6F8c",
    date: "2026-12-13",
    map: "Prati Shirdi Sai Mandir Shirgaon",
    lat: 18.68028,
    lng: 73.6892,
    pinned: true,
    keywords: "sai baba shirdi om sai ram साईबाबा",
  },
  {
    id: "aai-ekvira-karla",
    cat: "mandir",
    tags: ["weekend"],
    emoji: "🚩",
    name: { mr: "आई एकविरा देवी मंदिर", en: "Aai Ekvira Devi Temple" },
    area: { mr: "कार्ला, लोणावळा", en: "Karla, Lonavala" },
    desc: {
      mr: "हाकेला धावणारी, नवसाला पावणारी आई एकविरा! वेहरगावच्या डोंगरावरचं हे जागृत देवस्थान — पायरी पायरीवर कुंकू आणि ढोल-ताशांचा गजर. कोळी-आगरी बांधवांचं कुलदैवत.",
      en: "Aai Ekvira — the goddess who answers every call! A revered hilltop shrine above Vehergaon, with kumkum on every step and dhol-tasha echoing all around. Family deity of the Koli and Agri communities.",
    },
    facts: [
      { mr: "सुमारे ५०० पायऱ्यांची चढाई", en: "A climb of about 500 steps" },
      { mr: "पुणे–लोणावळा रस्त्यावर — वीकेंडसाठी परफेक्ट", en: "On the Pune–Lonavala route — ideal for a weekend" },
    ],
    reel: "Dg4tWDdTgoj",
    photo: "assets/img/places/aai-ekvira-karla.jpg",
    photoY: 28,
    date: "2026-12-13",
    map: "Ekvira Devi Temple Karla",
    lat: 18.78315,
    lng: 73.47025,
    keywords: "ekveera karla lonavala devi renuka",
  },
  {
    id: "hotel-chilapiwala",
    cat: "food",
    tags: [],
    emoji: "🍗",
    name: { mr: "हॉटेल चिलापीवाला", en: "Hotel Chilapiwala" },
    area: { mr: "भूगाव, पुणे", en: "Bhugaon, Pune" },
    desc: {
      mr: "फक्त ₹३५० मध्ये अनलिमिटेड चिकन थाळी! अस्सल गावरान चव, चुलीवरचा स्वाद आणि तंदूरमधल्या गरमागरम रोट्या.",
      en: "An unlimited chicken thali for just ₹350! Authentic village-style flavours, chulha-cooked taste and hot rotis straight from the tandoor.",
    },
    facts: [
      { mr: "ऑफर ३१ डिसेंबरपर्यंत (रीलनुसार)", en: "Offer valid till 31 December (as per the reel)" },
      { mr: "थाळी शेअर केल्यास ₹३५० जास्त", en: "Sharing a thali costs ₹350 extra" },
    ],
    reel: "Dgu9_7xsnY1",
    photo: "assets/img/places/hotel-chilapiwala.jpg",
    photoY: 40,
    date: "2026-12-09",
    map: "Hotel Chilapiwala Bhugaon Pune",
    lat: 18.50165,
    lng: 73.75945,
    handle: "hotel_chilapi_wala",
    keywords: "chicken thali unlimited non veg gavran",
  },
  {
    id: "kantara-jivant-dekhava",
    kind: "event",
    cat: "utsav",
    tags: [],
    emoji: "🥁",
    name: { mr: "‘कांतारा’ जिवंत देखावा", en: "‘Kantara’ live tableau" },
    area: { mr: "पुण्याचा गणेशोत्सव", en: "Pune Ganeshotsav" },
    desc: {
      mr: "हा Kantara चित्रपटाचा सीन नाही, तर गणेशोत्सवातला जिवंत देखावा आहे! दैवाचं आगमन, ढोलांचा गजर आणि अंगावर काटा आणणारा क्लायमॅक्स.",
      en: "Not a scene from the film Kantara — a live Ganeshotsav tableau! The arrival of the daiva, thundering drums and a climax that gives you goosebumps.",
    },
    facts: [
      { mr: "जिवंत देखावे ही पुण्याच्या गणेशोत्सवाची खास परंपरा", en: "Live tableaux are a special tradition of Pune's Ganeshotsav" },
    ],
    reel: "DgtesRfK5Nu",
    photo: "assets/img/places/kantara-jivant-dekhava.jpg",
    photoY: 25,
    date: "2026-12-08",
    map: null,
    keywords: "ganpati ganeshotsav dekhava kantara daiva",
  },
  {
    id: "rameshwar-bhukum",
    cat: "mandir",
    tags: ["hidden"],
    emoji: "🔱",
    name: { mr: "श्री रामेश्वर मंदिर", en: "Shri Rameshwar Temple" },
    area: { mr: "भुकूम, पुणे", en: "Bhukum, Pune" },
    desc: {
      mr: "दगडी खांबांवरचं कोरीव काम, दारात बसलेले नंदी महाराज आणि फुलांनी सजलेलं शिवलिंग. पुण्याजवळचं हे शिवमंदिर मनाला एकदम शांत करतं.",
      en: "Carved stone pillars, Nandi seated at the door and a flower-decked Shivling — a peaceful Shiva temple close to Pune.",
    },
    facts: [
      { mr: "नंदीच्या कानात इच्छा सांगायला विसरू नका 😇", en: "Don't forget to whisper your wish in Nandi's ear 😇" },
      { mr: "मंदिराचा ‘रखवालदार’ पण भेटेल 🐕", en: "You'll meet the temple's furry ‘guard’ too 🐕" },
    ],
    reel: "Dgp9GNGM7SJ",
    photo: "assets/img/places/rameshwar-bhukum.jpg",
    photoY: 55,
    date: "2026-12-07",
    map: "Swayambhu Shree Rameshwar Devasthan Bhukum",
    lat: 18.49577,
    lng: 73.72036,
    handle: "rameshwar_devasthan_bhukum",
    keywords: "shiv mahadev nandi shiva temple",
  },
  {
    id: "sarovarr-manas-lake",
    cat: "food",
    tags: ["weekend", "hidden"],
    emoji: "🚢",
    name: { mr: "सरोवर — तलावाकाठचं जहाज", en: "Sarovarr — the lakeside ship" },
    area: { mr: "मानस लेक, भूगाव", en: "Manas Lake, Bhugaon" },
    desc: {
      mr: "तलावाकाठी उभ्या जहाजात बसून जेवण! दिवसा फुलांचा रस्ता आणि मानस लेकवरचा सूर्यास्त, रात्री लाइट्स आणि शेकोटी. ताटात तंदुरी, कबाब आणि पापलेट-सुरमई फ्राय.",
      en: "Dine inside a ship by the lake! A flower-lined road and Manas Lake sunsets by day, fairy lights and a bonfire by night — with tandoori, kebabs and pomfret–surmai fry on your plate.",
    },
    facts: [
      { mr: "सूर्यास्ताच्या वेळी पोहोचा — तेव्हाचा व्ह्यू भारी असतो", en: "Reach by sunset — that's when the view is best" },
    ],
    reel: "DgllUXgqDVx",
    photo: "assets/img/places/sarovarr-manas-lake.jpg",
    photoY: 50,
    date: "2026-12-05",
    map: "Sarovarr Manas Lake Bhugaon Pune",
    lat: 18.49388,
    lng: 73.73869,
    handle: "sarovarrpunee",
    pinned: true,
    keywords: "restaurant ship lake dinner non veg fish",
  },
  {
    id: "pvr-directors-cut",
    cat: "lifestyle",
    tags: [],
    emoji: "🎬",
    name: { mr: "PVR डायरेक्टर्स कट", en: "PVR Director's Cut" },
    area: { mr: "द कोपा, कोरेगाव पार्क", en: "The Kopa, Koregaon Park" },
    desc: {
      mr: "पिक्चर बघायचा तर राजेशाही थाटात! आलिशान रिक्लायनर सीट्स, उशी आणि ब्लँकेट, सीटवरच गरमागरम जेवण, सोनेरी दिव्यांचा माहोल आणि Dolby साउंड.",
      en: "Movies, the royal way! Plush recliners with pillow and blanket, hot food served right at your seat, golden lighting and Dolby sound.",
    },
    facts: [
      { mr: "खास डेट-नाइट किंवा सेलिब्रेशनसाठी बेस्ट", en: "Perfect for a date night or a celebration" },
    ],
    reel: "DgjIsMnqWIx",
    photo: "assets/img/places/pvr-directors-cut.jpg",
    photoY: 45,
    date: "2026-12-04",
    map: "PVR Director's Cut Pune",
    lat: 18.53828,
    lng: 73.90771,
    handle: "pvrdirectorscut",
    pinned: true,
    keywords: "movie cinema theatre film recliner",
  },
  {
    id: "yara-premier-league",
    kind: "event",
    cat: "lifestyle",
    tags: [],
    emoji: "🏏",
    name: { mr: "यारा प्रीमियर लीग 2026", en: "Yara Premier League 2026" },
    area: { mr: "पुणे", en: "Pune" },
    desc: {
      mr: "पुरुष आणि महिला एकाच टीममध्ये खेळणारी हटके मिक्स्ड-जेंडर कॉर्पोरेट क्रिकेट स्पर्धा! धमाकेदार ओपनिंग सेरेमनी, DJ ची धमाल आणि ‘टॉस का बॉस’.",
      en: "A unique mixed-gender corporate cricket tournament where men and women play in the same team — with a grand opening ceremony, a DJ and ‘Toss ka Boss’.",
    },
    facts: [{ mr: "इव्हेंट कव्हरेज", en: "Event coverage" }],
    reel: "DghuhEVqdVh",
    photo: "assets/img/places/yara-premier-league.jpg",
    photoY: 45,
    date: "2026-12-04",
    map: null,
    handle: "yarasport2022",
    keywords: "cricket tournament corporate sports event",
  },
  {
    id: "jejuri-gad",
    cat: "mandir",
    tags: ["weekend"],
    emoji: "💛",
    name: { mr: "जेजुरी गड", en: "Jejuri Gad" },
    area: { mr: "जेजुरी, पुणे जिल्हा", en: "Jejuri, Pune district" },
    desc: {
      mr: "भंडाऱ्यात न्हालेली सोन्याची जेजुरी! पायरी पायरीला भंडारा, पिवळाधमक गाभारा आणि ‘येळकोट येळकोट जय मल्हार’चा गजर. नवविवाहित जोडपी इथे खंडेरायाच्या दर्शनाला येतात.",
      en: "Golden Jejuri, bathed in bhandara (turmeric)! Turmeric on every step, a glowing yellow sanctum and chants of ‘Yelkot Yelkot Jai Malhar’. Newlyweds come here to seek Khandoba's blessings.",
    },
    facts: [
      { mr: "लाखो घरांचं कुलदैवत — मल्हारी मार्तंड खंडोबा", en: "Khandoba (Malhari Martand) — family deity of lakhs of households" },
    ],
    reel: "Dgfu4zJsoNg",
    photo: "assets/img/places/jejuri-gad.jpg",
    photoY: 30,
    yt: "Fzm9KYL-eBk",
    date: "2026-12-03",
    map: "Jejuri Khandoba Temple",
    lat: 18.27234,
    lng: 74.16033,
    keywords: "khandoba malhar bhandara jejuri",
  },
  {
    id: "poona-western-club",
    kind: "experience",
    cat: "lifestyle",
    tags: [],
    emoji: "🌅",
    name: { mr: "द पूना वेस्टर्न क्लब", en: "The Poona Western Club" },
    area: { mr: "भूगाव, पुणे", en: "Bhugaon, Pune" },
    desc: {
      mr: "पहाटेची थंड हवा, गुलाबी आकाश, हिरवंगार ग्राउंड आणि सोबत मित्र — सकाळचं क्रिकेट असं असेल, तर दिवस भारीच जाणार!",
      en: "Cool dawn air, a pink sky, a lush green ground and your gang — with morning cricket like this, the whole day turns great!",
    },
    facts: [],
    reel: "DgfbVw9sPWW",
    photo: "assets/img/places/poona-western-club.jpg",
    photoY: 55,
    date: "2026-12-03",
    map: "The Poona Western Club Pune",
    lat: 18.49592,
    lng: 73.75254,
    handle: "thepoonawesternclub",
    keywords: "cricket morning sunrise club sports",
  },
  {
    id: "mutha-khore-warkari",
    kind: "event",
    cat: "utsav",
    tags: [],
    emoji: "🌼",
    name: { mr: "मुठा खोरे वारकरी पालखी", en: "Mutha Khore Warkari Palkhi" },
    area: { mr: "ता. मुळशी, जि. पुणे", en: "Mulshi taluka, Pune" },
    desc: {
      mr: "टाळ-मृदुंगाचा गजर, फुलांनी सजलेला रथ, पालखीचा मान आणि विठ्ठल नामात दंग झालेले वारकरी — हीच आपली वारी, हीच आपली परंपरा.",
      en: "The beat of taal and mridang, a flower-decked chariot, the honoured palkhi and warkaris lost in Vitthal's name — this is our Wari, our tradition.",
    },
    facts: [{ mr: "मुठा खोरे वारकरी सांप्रदाय समिती", en: "By the Mutha Khore Warkari Sampraday Samiti" }],
    reel: "Dgczi4wiQEx",
    photo: "assets/img/places/mutha-khore-warkari.jpg",
    photoY: 25,
    date: "2026-12-02",
    map: null,
    keywords: "wari warkari palkhi vitthal dindi",
  },
  {
    id: "kalbhairavnath-darshan",
    cat: "mandir",
    tags: [],
    emoji: "🪔",
    name: { mr: "श्री काळभैरवनाथ दर्शन", en: "Shri Kalbhairavnath darshan" },
    area: { mr: "पुणे परिसर", en: "Pune region" },
    desc: {
      mr: "टाळ-मृदुंगाचा गजर, भक्तांची रांग आणि बाबांचं दिव्य रूप — असं दर्शन घडलं की मन आपोआप शांत होतं.",
      en: "The beat of taal and mridang, a line of devotees and the divine form of Kalbhairavnath — a darshan that calms the mind instantly.",
    },
    facts: [],
    reel: "DgacLSnCP8Y",
    photo: "assets/img/places/kalbhairavnath-darshan.jpg",
    photoY: 40,
    date: "2026-12-01",
    map: null,
    keywords: "kalbhairav bhairavnath bhairav",
  },
];
