# Pune Is Best City — Website (Phase 1)

Instagram page [@pune_is_best_city](https://www.instagram.com/pune_is_best_city/) sathi Marathi-first website, English toggle sobat.

## Pages

| File | Kay aahe |
|---|---|
| `index.html` | Home: hero, Puneri pati, categories, pinned reels, navin reels |
| `explore.html` | Saglya thikananchi list: category filter, search, details popup |
| `videos.html` | Saglya Instagram reels ani YouTube Shorts |
| `about.html` | Aamchyabaddal ani "hidden gem suggest kara" form |
| `collab.html` | Brands sathi media kit |
| `404.html` | Puneri pati style "pan sapadla nahi" |

## Content kasa badlaycha

Sagla content **`assets/js/data.js`** madhe aahe. HTML la haat lavaychi garaj nahi.

### Navin reel / thikan add karne

1. `assets/js/data.js` ughda.
2. `window.PLACES` madhla konatahi ek block `{ ... },` copy kara ani list chya suruvatila paste kara.
3. He badla:
   - `id`: chhota English naav, spaces nakot (e.g. `sinhagad-fort`)
   - `cat`: `mandir`, `food`, `weekend`, `hidden`, `utsav` kiva `lifestyle`
   - `name`, `area`, `desc`: `mr` madhe Marathi, `en` madhe English
   - `reel`: reel link madhla code, e.g. `instagram.com/reel/DgllUXgqDVx/` madhla `DgllUXgqDVx`
   - `date`: `2026-12-20` ase
   - `map`: Google Maps var shodhaycha text (nasel tar `null`)
4. Save karun page refresh kara. Home, Explore ani Videos aapoaap update hotat.

### Followers, email, WhatsApp

`window.SITE` madhe `followers`, `email` ani `whatsapp` bhara. Email kiva WhatsApp dila tarach te buttons distat.

### Photo lavaycha asel tar

Photo `assets/img/places/` madhe theva ani tya thikanala `photo: "assets/img/places/jejuri.jpg",` add kara. Photo nasel tar rangit card disto.

## Computer var baghnyasathi

Ya folder madhe he chalva, mag browser madhe http://localhost:5500 ughda:

```powershell
python -m http.server 5500
```

`index.html` double-click karun pan ughdel, pan Instagram ani YouTube videos local server var kiva online varach nit distat.

## Live website

**https://vkeychaudhari.github.io/PuneCityExploreDiscoveryPlatform/** (GitHub Pages, free)

`main` branch var `git push` kela ki website 1-2 minitat aapoaap update hote:

```powershell
git add -A; git commit -m "Update website"
```

```powershell
git push
```

GitHub Pages chi setting: repo madhe **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save**.

Chhoti kiva swatachi link havi asel tar:

- **Swatacha domain** (e.g. `puneisbestcity.in`, available asel tar): Settings → Pages → Custom domain.
- **Netlify:** https://app.netlify.com var free account banvun ha GitHub repo jodla ki `puneisbestcity.netlify.app` sarkhi link milu shakte (naav available asel tar).

## Tumhi check karaychya goshti

- **Sai mandir reel:** caption madhe location navhta. YouTube Short "Pratishirdi Shirgaon Pune" madhe toch photo aahe, mhanun "Prati Shirdi, Shirgaon" lihila aahe.
- **Chilapiwala offer:** "31 December paryant" aahe. Nantar `facts` madhun kadha.
- **About page:** tumcha photo, naav ani swatachi goshta add kara.
- **Collab page:** services ani stats tumchya hisabane badla. Instagram Insights madhle reach/views `extraStats` madhe taka.
- **PVR, Chilapiwala, Yara league, Kalbhairavnath:** area fakt "Pune" kiva "Pune parisar" aahe. Nemka area mahit asel tar `area` ani `map` update kara.

## Pudhe (Phase 2 ideas)

- Pune Map: saglya thikananchi pins
- "Aaj kuthe jaycha?" 🎲 random button
- Pratyek thikanache vegle page (Google search sathi)
