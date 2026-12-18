# Pune Is Best City — Website

Instagram page [@pune_is_best_city](https://www.instagram.com/pune_is_best_city/) sathi Marathi-first website, English toggle sobat.

**Live:** https://vkeychaudhari.github.io/PuneCityExploreDiscoveryPlatform/

## Pages

| File | Kay aahe |
|---|---|
| `index.html` | Home: hero, Puneri pati, categories, "Aaj kuthe jaycha?" 🎲, pinned reels, navin reels |
| `explore.html` | Saglya thikananchi list: category filter, search, details popup |
| `map.html` | Pune Map: saglya thikananchi pins ani "Majhya javal kay aahe?" |
| `places/<id>.html` | Pratyek thikanache vegle page (Google ani WhatsApp share sathi). **He hatane badlu naka**, `tools/build.mjs` te banavto. |
| `videos.html` | Saglya Instagram reels ani YouTube Shorts |
| `about.html` | Aamchyabaddal ani "hidden gem suggest kara" form |
| `collab.html` | Brands sathi media kit |
| `404.html` | Puneri pati style "pan sapadla nahi" |
| `sitemap.xml` | Google sathi saglya pages chi list (build script banavto) |

## Content kasa badlaycha

Sagla content **`assets/js/data.js`** madhe aahe. HTML la haat lavaychi garaj nahi.

### Navin reel / thikan add karne

1. `assets/js/data.js` ughda.
2. `window.PLACES` madhla konatahi ek block `{ ... },` copy kara ani list chya suruvatila paste kara.
3. He badla:
   - `id`: chhota English naav, spaces nakot (e.g. `sinhagad-fort`). Hach thikanachya page cha link banto.
   - `cat`: `mandir`, `food`, `weekend`, `hidden`, `utsav` kiva `lifestyle`
   - `name`, `area`, `desc`: `mr` madhe Marathi, `en` madhe English
   - `reel`: reel link madhla code, e.g. `instagram.com/reel/DgllUXgqDVx/` madhla `DgllUXgqDVx`
   - `date`: `2026-12-20` ase
   - `map`: Google Maps var shodhaycha text (nasel tar `null`)
   - `lat`, `lng`: nakashavar pin havi asel tar. Google Maps var tya jagevar right-click kara; varti `18.27234, 74.16033` ase ankde distat, tyavar click kela ki copy hotat. Pahila ankda `lat`, dusra `lng`.
   - `kind: "event"`: utsav, spardha asel tar. Ashi entry nakashavar ani "Aaj kuthe jaycha?" madhe yet nahi.
4. Build chalva (khali bagha), mag push kara.

### Badal kelyavar: build → push

Terminal madhe ya folder madhun:

```powershell
node tools/build.mjs
```

He pratyek thikanache page (`places/`) ani `sitemap.xml` parat banavte. `data.js` madhe chuk asel (svalpaviram, quotes, chukicha category) tar te kuthe aahe te Marathi madhe sangte.

Mag website var taka:

```powershell
git add -A; git commit -m "Navin reel add keli"
```

```powershell
git push
```

1-2 minitat live website update hote.

### Followers, email, WhatsApp

`window.SITE` madhe `followers`, `email` ani `whatsapp` bhara. Email kiva WhatsApp dila tarach te buttons distat.

### Photo lavaycha asel tar

Photo `assets/img/places/` madhe theva ani tya thikanala `photo: "assets/img/places/jejuri.jpg",` add kara. Sadhya pratyek thikanala tyachya reel cha cover photo lavla aahe. Photo nasel tar rangit card disto. Photo dila tar WhatsApp var link share kelyavar to photo pan disto.

Card var photo cha konta bhag disava te `photoY` ne tharta: `0` = varcha bhag, `50` = madhla, `100` = khalcha (default `40`). Udaharanarth chehra varti asel tar `photoY: 25,`.

## Computer var baghnyasathi

Ya folder madhe he chalva, mag browser madhe http://localhost:5500 ughda:

```powershell
python -m http.server 5500
```

`index.html` double-click karun pan ughdel, pan Instagram ani YouTube videos local server var kiva online varach nit distat.

## Live website (GitHub Pages)

`main` branch var `git push` kela ki website aapoaap update hote. Setting: repo madhe **Settings → Pages → Source: Deploy from a branch → Branch: `main`, folder `/ (root)`**.

Chhoti kiva swatachi link havi asel tar:

- **Swatacha domain** (e.g. `puneisbestcity.in`, available asel tar): Settings → Pages → Custom domain. Mag `data.js` madhla `SITE.url` badlun build parat chalva.
- **Netlify:** https://app.netlify.com var free account banvun ha GitHub repo jodla ki `puneisbestcity.netlify.app` sarkhi link milu shakte (naav available asel tar).

**Google var lavkar yaycha asel tar:** [Google Search Console](https://search.google.com/search-console) madhe website add karun `sitemap.xml` submit kara.

## Tumhi check karaychya goshti

- **Sai mandir reel:** caption madhe location navhta. YouTube Short "Pratishirdi Shirgaon Pune" madhe toch photo aahe, mhanun "Prati Shirdi, Shirgaon" lihila aahe.
- **Chilapiwala:** Google Maps var ya naavachi anek hotels aahet. Reel madhe tag kelelya `@hotel_chilapi_wala` sathi Bhugaon (Daulat petrol pump javal) vala ghetla aahe; chukla asel tar `area`, `map`, `lat`, `lng` badla. Offer "31 December paryant" aahe, nantar `facts` madhun kadha.
- **About page:** tumcha photo, naav ani swatachi goshta add kara.
- **Collab page:** services ani stats tumchya hisabane badla. Instagram Insights madhle reach/views `extraStats` madhe taka.
- **Kalbhairavnath:** reel madhe mandiracha patta nahi, mhanun area "Pune parisar" aahe ani nakashavar nahi.

## Pudhe (Phase 3 ideas)

- Newsletter kiva WhatsApp channel: "Weekend Plan" dar shukravari
- Cafes sathi "featured listing" (paid)
- Traffic vadhla ki Google AdSense
