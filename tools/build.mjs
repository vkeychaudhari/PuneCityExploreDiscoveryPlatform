#!/usr/bin/env node
/* =========================================================
   Pune Is Best City — build script
   assets/js/data.js varun he banavto:
     - places/<id>.html : pratyek thikanache vegle page (Google ani WhatsApp share sathi)
     - sitemap.xml      : Google la saglya pages chi list
   Chalvaycha (project folder madhun):  node tools/build.mjs
   ========================================================= */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = join(ROOT, "places");

function fail(message) {
  console.error(`\n❌ ${message}\n`);
  process.exit(1);
}

/* ---------- 1. data.js vacha ---------- */
let SITE;
let CATEGORIES;
let PLACES;
try {
  const sandbox = { window: {} };
  const code = readFileSync(join(ROOT, "assets", "js", "data.js"), "utf8");
  vm.runInNewContext(code, sandbox, { filename: "data.js" });
  ({ SITE, CATEGORIES, PLACES } = sandbox.window);
} catch (err) {
  const line = String(err.stack || "").match(/data\.js:(\d+)/);
  fail(
    `data.js madhe chuk aahe${line ? ` (line ${line[1]} javal)` : ""}: ${err.message}\n` +
      `   Svalpaviram (,), quotes (") ani kans { } tapasa.`
  );
}
if (!SITE || !Array.isArray(CATEGORIES) || !Array.isArray(PLACES)) {
  fail("data.js madhe window.SITE, window.CATEGORIES ani window.PLACES have.");
}

/* ---------- 2. Data tapasa ---------- */
const problems = [];
const siteUrl = String(SITE.url || "").replace(/\/?$/, "/");
if (!/^https?:\/\/\S+$/.test(siteUrl)) problems.push("SITE.url madhe website cha purna patta hava (https://...)");

const catIds = new Set(CATEGORIES.map((c) => c.id));
const seen = new Set();
PLACES.forEach((p, i) => {
  const who = p && p.id ? `"${p.id}"` : `PLACES madhla ${i + 1} va block`;
  if (!p || typeof p !== "object") {
    problems.push(`${who}: block chukicha aahe`);
    return;
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id || "")) {
    problems.push(`${who}: id madhe fakt small English akshare, ankade ani "-" chalel`);
  } else if (seen.has(p.id)) {
    problems.push(`${who}: ha id don vela aahe`);
  }
  seen.add(p.id);
  if (!catIds.has(p.cat)) problems.push(`${who}: cat "${p.cat}" chukicha aahe (${[...catIds].join(", ")})`);
  for (const t of p.tags || []) if (!catIds.has(t)) problems.push(`${who}: tag "${t}" chukicha aahe`);
  for (const k of ["name", "area", "desc"]) {
    if (!p[k] || !p[k].mr || !p[k].en) problems.push(`${who}: ${k} madhe mr ani en donhi hava`);
  }
  if (!p.reel) problems.push(`${who}: reel code nahi`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date || "")) problems.push(`${who}: date "YYYY-MM-DD" ashi hava`);
  const hasLat = p.lat !== undefined && p.lat !== null;
  const hasLng = p.lng !== undefined && p.lng !== null;
  if (hasLat !== hasLng) problems.push(`${who}: lat ani lng donhi hava`);
  if (hasLat && hasLng) {
    if (typeof p.lat !== "number" || typeof p.lng !== "number") {
      problems.push(`${who}: lat/lng ankde hava, quotes madhe nako`);
    } else if (!(p.lat > 15.5 && p.lat < 22.2 && p.lng > 72.5 && p.lng < 81)) {
      problems.push(`${who}: lat/lng Maharashtra baher aahet (lat ani lng ulat-sulat jhale ka?)`);
    }
  }
  if (p.kind && !["event", "experience"].includes(p.kind)) {
    problems.push(`${who}: kind fakt "event" kiva "experience" chalel`);
  }
  if (p.photo && !existsSync(join(ROOT, p.photo))) {
    problems.push(`${who}: photo "${p.photo}" folder madhe sapadla nahi`);
  }
  if (p.photoY !== undefined && !(typeof p.photoY === "number" && p.photoY >= 0 && p.photoY <= 100)) {
    problems.push(`${who}: photoY 0 te 100 madhla ankda hava`);
  }
});
if (problems.length) fail(`data.js madhe he tapasa:\n   - ${problems.join("\n   - ")}`);

/* ---------- 3. Helpers ---------- */
const EXT = 'target="_blank" rel="noopener"';
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const bi = (mr, en) => `<span lang="mr">${mr}</span><span lang="en">${en}</span>`;
const biText = (o) => bi(esc(o.mr), esc(o.en));
const catOf = (id) => CATEGORIES.find((c) => c.id === id) || {};
const hasPin = (p) => typeof p.lat === "number" && typeof p.lng === "number";
const reelUrl = (code) => `https://www.instagram.com/reel/${encodeURIComponent(code)}/`;
const mapUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const fmtDate = (iso, locale) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const clip = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, "")}…`);
function firstLetter(s) {
  const clean = String(s).replace(/^[^\p{L}\p{N}]+/u, "");
  const first = new Intl.Segmenter("mr", { granularity: "grapheme" }).segment(clean)[Symbol.iterator]().next();
  return first.done ? "" : first.value.segment;
}

/* ---------- 4. Thikanache page ---------- */
function placePage(p) {
  const url = `${siteUrl}places/${p.id}.html`;
  const titleMr = `${p.name.mr} — ${p.area.mr} | Pune Is Best City`;
  const titleEn = `${p.name.en} — ${p.area.en} | Pune Is Best City`;
  const description = clip(p.desc.mr, 155);
  const tags = [p.cat, ...(p.tags || [])].map(catOf).filter((c) => c.id);
  const facts = (p.facts || []).length
    ? `<h3 class="facts-title">${bi("लक्षात ठेवा", "Good to know")}</h3>
          <ul class="facts">${p.facts.map((f) => `<li>${biText(f)}</li>`).join("")}</ul>`
    : "";

  const ldType = p.kind === "event" ? null : p.cat === "mandir" ? "HinduTemple" : p.cat === "food" ? "Restaurant" : "TouristAttraction";
  const ld = ldType && {
    "@context": "https://schema.org",
    "@type": ldType,
    name: p.name.en,
    alternateName: p.name.mr,
    description: p.desc.en,
    url,
    ...(hasPin(p) ? { geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng } } : {}),
    ...(p.photo ? { image: siteUrl + p.photo } : {}),
  };
  const ldScript = ld
    ? `\n  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`
    : "";

  return `<!DOCTYPE html>
<html lang="mr" data-lang="mr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(titleMr)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(url)}">
  <meta name="theme-color" content="#7A1E2C">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Pune Is Best City">
  <meta property="og:locale" content="mr_IN">
  <meta property="og:title" content="${esc(`${p.name.mr} — ${p.area.mr}`)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(url)}">${p.photo ? `\n  <meta property="og:image" content="${esc(siteUrl + p.photo)}">` : ""}
  <link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Mukta:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="../assets/css/style.css">
  <script>try{if(localStorage.getItem("pibc-lang")==="en"){document.documentElement.setAttribute("data-lang","en");document.documentElement.lang="en";}}catch(e){}</script>${ldScript}
</head>
<body data-page="place" data-base="../" data-place="${esc(p.id)}"
      data-title-mr="${esc(titleMr)}"
      data-title-en="${esc(titleEn)}">
  <!-- He page tools/build.mjs ne banavla aahe. Badal assets/js/data.js madhe kara, ithe nako. -->

  <header id="site-header" class="site-header"></header>

  <main id="main">
    <section class="place-hero g-${esc(p.cat)}">
      <span class="poster-letter" aria-hidden="true">${esc(firstLetter(p.name.mr))}</span>
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="../index.html">${bi("मुख्यपान", "Home")}</a> ›
          <a href="../explore.html">${bi("ठिकाणं", "Explore")}</a> ›
          <span>${biText(p.name)}</span>
        </nav>
        <span class="place-hero-emoji" aria-hidden="true">${esc(p.emoji || catOf(p.cat).emoji || "📍")}</span>
        <h1>${biText(p.name)}</h1>
        <p class="place-hero-area">📍 ${biText(p.area)}</p>
      </div>
    </section>
    <div class="paithani" aria-hidden="true"></div>

    <section class="section">
      <div class="container place-layout">
        <article class="place-main">
          <div class="pd-tags">${tags
            .map((t) => `<a class="tag" href="../explore.html?cat=${t.id}">${esc(t.emoji)} ${bi(esc(t.mr), esc(t.en))}</a>`)
            .join("")}</div>
          <p class="place-lead">${biText(p.desc)}</p>
          ${facts}
          <p class="pd-date">🗓️ ${bi("रील:", "Reel:")} ${bi(esc(fmtDate(p.date, "mr-IN")), esc(fmtDate(p.date, "en-IN")))}</p>
          <div class="pd-actions">
            ${p.map ? `<a class="btn btn-primary" href="${esc(mapUrl(p.map))}" ${EXT}>📍 ${bi("Google Maps वर बघा", "Open in Google Maps")}</a>` : ""}
            ${hasPin(p) ? `<a class="btn btn-outline" href="../map.html#${p.id}">🗺️ ${bi("आमच्या नकाशावर", "On our map")}</a>` : ""}
            <a class="btn btn-ig" href="${esc(reelUrl(p.reel))}" ${EXT}>▶ ${bi("Instagram वर बघा", "Watch on Instagram")}</a>
            ${p.yt ? `<a class="btn btn-yt" href="https://www.youtube.com/shorts/${esc(encodeURIComponent(p.yt))}" ${EXT}>▶ YouTube</a>` : ""}
            <button class="btn btn-outline" type="button" data-share>🔗 ${bi("शेअर करा", "Share")}</button>
          </div>
        </article>
        <aside class="place-reel">
          <blockquote class="instagram-media" data-instgrm-permalink="${esc(reelUrl(p.reel))}?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14">
            <a href="${esc(reelUrl(p.reel))}" ${EXT}>${bi("रील लोड होत आहे… Instagram वर बघा ↗", "Loading reel… watch on Instagram ↗")}</a>
          </blockquote>
        </aside>
      </div>
    </section>

    <section class="section section-tint">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">${bi("आणखी", "More")}</span>
          <h2>${bi("ही ठिकाणंही बघा", "You may also like")}</h2>
        </div>
        <div class="place-grid" id="related"></div>
        <div class="center mt">
          <a class="btn btn-primary" href="../explore.html">${bi("सगळी ठिकाणं बघा →", "See all places →")}</a>
        </div>
      </div>
    </section>
  </main>

  <footer id="site-footer" class="site-footer"></footer>

  <script src="../assets/js/data.js"></script>
  <script src="../assets/js/main.js"></script>
</body>
</html>
`;
}

/* ---------- 5. Files liha ---------- */
mkdirSync(OUT_DIR, { recursive: true });
const keep = new Set();
for (const p of PLACES) {
  const file = `${p.id}.html`;
  writeFileSync(join(OUT_DIR, file), placePage(p), "utf8");
  keep.add(file);
}
// data.js madhun kadhlelya thikananchi juni pages kadha
let removed = 0;
for (const file of readdirSync(OUT_DIR)) {
  if (file.endsWith(".html") && !keep.has(file)) {
    unlinkSync(join(OUT_DIR, file));
    removed += 1;
  }
}

const newest = PLACES.map((p) => p.date).sort().at(-1) || new Date().toISOString().slice(0, 10);
const urls = [
  ...["", "explore.html", "map.html", "videos.html", "about.html", "collab.html"].map((path) => ({
    loc: siteUrl + path,
    lastmod: newest,
  })),
  ...PLACES.map((p) => ({ loc: `${siteUrl}places/${p.id}.html`, lastmod: p.date })),
];
writeFileSync(
  join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join("\n")}
</urlset>
`,
  "utf8"
);

console.log(`✅ ${PLACES.length} thikananchi pages (places/) ani sitemap.xml tayar.${removed ? ` ${removed} juni pages kadhli.` : ""}`);
console.log('   Pudhe: git add -A; git commit -m "Update website"; git push');
