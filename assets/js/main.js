/* =========================================================
   Pune Is Best City — main.js
   Header/footer, bhasha (Marathi/English) ani pratyek page che kaam.
   Content badlayla ithe yaychi garaj nahi: assets/js/data.js vapra.
   ========================================================= */
(() => {
  "use strict";

  const SITE = window.SITE || {};
  const PLACES = window.PLACES || [];
  const CATS = window.CATEGORIES || [];
  const root = document.documentElement;
  const body = document.body;
  const PAGE = body.dataset.page || "";
  const BASE = body.dataset.base || "";
  const LANG_KEY = "pibc-lang";
  const EXT = 'target="_blank" rel="noopener"';

  /* ---------- helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // Donhi bhasha HTML madhe; CSS fakt active bhasha dakhavto
  const bi = (mr, en) => `<span lang="mr">${mr}</span><span lang="en">${en}</span>`;
  const biText = (o) => (o ? bi(esc(o.mr), esc(o.en)) : "");
  const toMr = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);
  const num = (n) => bi(toMr(n), String(n));
  const currentLang = () => (root.dataset.lang === "en" ? "en" : "mr");
  const catById = (id) => CATS.find((c) => c.id === id);
  const inCat = (p, id) => p.cat === id || (p.tags || []).includes(id);
  const countIn = (id) => PLACES.filter((p) => inCat(p, id)).length;
  const usedCats = () => CATS.filter((c) => countIn(c.id) > 0);
  const reelUrl = (code) => `https://www.instagram.com/reel/${encodeURIComponent(code)}/`;
  const mapUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  // Pratyek thikanache page tools/build.mjs banavto: places/<id>.html
  const placeHref = (p) => `${BASE}places/${encodeURIComponent(p.id)}.html`;
  const pick = (o) => (o ? o[currentLang()] || o.mr || "" : "");
  const hasPin = (p) => typeof p.lat === "number" && typeof p.lng === "number";
  const isVisitable = (p) => !p.kind && Boolean(p.map);
  const byDate = PLACES.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const placesLabel = (n) =>
    bi(`${toMr(n)} ${n === 1 ? "ठिकाण" : "ठिकाणं"}`, `${n} ${n === 1 ? "place" : "places"}`);

  function fmtDate(iso, lang) {
    const d = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(d.getTime())) return iso || "";
    return d.toLocaleDateString(lang === "en" ? "en-IN" : "mr-IN", { day: "numeric", month: "long", year: "numeric" });
  }
  const dateBi = (iso) => bi(esc(fmtDate(iso, "mr")), esc(fmtDate(iso, "en")));

  function firstLetter(s) {
    const clean = String(s || "").replace(/^[^\p{L}\p{N}]+/u, "");
    if (window.Intl && Intl.Segmenter) {
      const first = new Intl.Segmenter("mr", { granularity: "grapheme" }).segment(clean)[Symbol.iterator]().next();
      if (!first.done) return first.value.segment;
    }
    return Array.from(clean)[0] || "";
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch (e2) {
        return false;
      }
    }
  }

  // Mobile var share menu (WhatsApp vagaire); nahitar link copy
  async function sharePlace(p) {
    const url = new URL(placeHref(p), location.href).href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${pick(p.name)} — Pune Is Best City`, url });
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    const ok = await copyText(url);
    toast(ok ? bi("लिंक कॉपी झाली ✅", "Link copied ✅") : bi("लिंक कॉपी झाली नाही", "Couldn't copy the link"));
  }

  // Don jagantle antar (km)
  function km(a, b) {
    const rad = (d) => (d * Math.PI) / 180;
    const dLat = rad(b.lat - a.lat);
    const dLng = rad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(h));
  }
  const distLabel = (d) =>
    d < 1
      ? bi("१ किमीपेक्षा कमी", "under 1 km")
      : bi(`~${toMr(Math.round(d))} किमी`, `~${Math.round(d)} km`);

  let toastTimer;
  function toast(html) {
    let t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.innerHTML = html;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
  }

  /* ---------- Bhasha ---------- */
  function applyLang(lang) {
    root.dataset.lang = lang;
    root.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      /* private mode — chalel */
    }
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(",").forEach((raw) => {
        const attr = raw.trim();
        const v = el.getAttribute(`data-${lang}-${attr}`);
        if (v !== null) el.setAttribute(attr, v);
      });
    });
    const title = lang === "en" ? body.dataset.titleEn : body.dataset.titleMr;
    if (title) document.title = title;
    const btn = $(".lang-btn");
    if (btn) {
      btn.textContent = lang === "en" ? "मराठी" : "EN";
      btn.setAttribute("aria-label", lang === "en" ? "मराठीत बघा" : "View in English");
    }
  }

  /* ---------- Header / footer ---------- */
  const NAV = [
    { id: "home", href: "index.html", mr: "मुख्यपान", en: "Home" },
    { id: "explore", href: "explore.html", mr: "ठिकाणं", en: "Explore" },
    { id: "map", href: "map.html", mr: "नकाशा", en: "Map" },
    { id: "videos", href: "videos.html", mr: "व्हिडिओ", en: "Videos" },
    { id: "about", href: "about.html", mr: "आमच्याबद्दल", en: "About" },
    { id: "collab", href: "collab.html", mr: "कोलॅब", en: "Collab" },
  ];

  const LOGO = `<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <rect width="64" height="64" rx="16" fill="#7A1E2C"/>
    <path d="M12 54V31c0-2.2 1.8-4 4-4h4v-6c0-2.2 1.8-4 4-4h16c2.2 0 4 1.8 4 4v6h4c2.2 0 4 1.8 4 4v23z" fill="#E8670C"/>
    <path d="M25 54V42c0-5 3-9 7-11c4 2 7 6 7 11v12z" fill="#7A1E2C"/>
    <path d="M32 17V7" stroke="#F7B733" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M33 7l9 3-9 3z" fill="#F7B733"/>
  </svg>`;

  const brand = (cls = "") =>
    `<a class="brand ${cls}" href="${BASE}index.html">${LOGO}<span class="brand-text"><strong>Pune Is Best City</strong><small>${bi(
      "मराठीतून पुण्याची सफर",
      "Pune, told in Marathi"
    )}</small></span></a>`;

  function buildHeader() {
    const h = $("#site-header");
    if (!h) return;
    h.innerHTML = `
      <a class="skip-link" href="#main">${bi("मुख्य मजकुराकडे जा", "Skip to content")}</a>
      <div class="container header-row">
        ${brand()}
        <nav class="site-nav" id="site-nav" data-i18n-attr="aria-label" data-mr-aria-label="मुख्य मेनू" data-en-aria-label="Main menu" aria-label="मुख्य मेनू">
          ${NAV.map(
            (n) => `<a href="${BASE}${n.href}"${n.id === PAGE ? ' aria-current="page"' : ""}>${bi(n.mr, n.en)}</a>`
          ).join("")}
        </nav>
        <div class="header-actions">
          <button class="lang-btn" type="button">EN</button>
          <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav"
            data-i18n-attr="aria-label" data-mr-aria-label="मेनू" data-en-aria-label="Menu" aria-label="मेनू">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>`;

    $(".lang-btn", h).addEventListener("click", () => applyLang(currentLang() === "en" ? "mr" : "en"));

    const menu = $(".menu-btn", h);
    const setMenu = (open) => {
      h.classList.toggle("nav-open", open);
      menu.setAttribute("aria-expanded", String(open));
    };
    menu.addEventListener("click", () => setMenu(!h.classList.contains("nav-open")));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
  }

  function buildFooter() {
    const f = $("#site-footer");
    if (!f) return;
    f.innerHTML = `
      <div class="paithani" aria-hidden="true"></div>
      <div class="container footer-grid">
        <div>
          ${brand("brand-light")}
          <p class="footer-tag">${bi("पुणं, एका वेळी एक ठिकाण.", "Pune, one place at a time.")}</p>
        </div>
        <div>
          <h3>${bi("पानं", "Pages")}</h3>
          <ul>${NAV.map((n) => `<li><a href="${BASE}${n.href}">${bi(n.mr, n.en)}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h3>${bi("आमच्यासोबत रहा", "Stay connected")}</h3>
          <ul>
            <li><a href="${esc(SITE.instagram)}" ${EXT}>Instagram</a></li>
            <li><a href="${esc(SITE.youtube)}" ${EXT}>YouTube</a></li>
            <li><a href="${esc(SITE.threads)}" ${EXT}>Threads</a></li>
          </ul>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© ${new Date().getFullYear()} Pune Is Best City</span>
        <span>${bi("पुण्यात, प्रेमाने बनवलेलं ❤️", "Made with love in Pune ❤️")}</span>
      </div>`;
  }

  function contactButtons(style) {
    const dmClass = style === "light" ? "btn btn-light" : "btn btn-ig";
    let html = `<a class="${dmClass}" href="${esc(SITE.instagramDM || SITE.instagram)}" ${EXT}>💬 ${bi(
      "Instagram वर DM करा",
      "DM us on Instagram"
    )}</a>`;
    if (SITE.email) {
      html += `<a class="btn btn-outline-light" href="mailto:${esc(SITE.email)}?subject=${encodeURIComponent(
        "Collaboration — Pune Is Best City"
      )}">✉️ ${bi("ई-मेल करा", "Email us")}</a>`;
    }
    if (SITE.whatsapp) {
      html += `<a class="btn btn-wa" href="https://wa.me/${encodeURIComponent(SITE.whatsapp)}?text=${encodeURIComponent(
        "नमस्कार! कोलॅबबद्दल बोलायचं आहे."
      )}" ${EXT}>WhatsApp</a>`;
    }
    return html;
  }

  function fillCommon() {
    $$('[data-fill="followers"]').forEach((el) => (el.textContent = SITE.followers || ""));
    $$('[data-fill="places"]').forEach((el) => (el.textContent = String(PLACES.length)));
    $$("[data-contact]").forEach((el) => (el.innerHTML = contactButtons(el.dataset.contact)));
  }

  /* ---------- Instagram embeds ---------- */
  let igRequested = false;
  function processInstagram() {
    if (window.instgrm && window.instgrm.Embeds) {
      window.instgrm.Embeds.process();
      return;
    }
    if (igRequested) return;
    igRequested = true;
    const s = document.createElement("script");
    s.src = "https://www.instagram.com/embed.js";
    s.async = true;
    s.onload = () => window.instgrm && window.instgrm.Embeds.process();
    document.body.appendChild(s);
  }

  const reelEmbed = (code) => `
    <blockquote class="instagram-media" data-instgrm-permalink="${reelUrl(code)}?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14">
      <a href="${reelUrl(code)}" ${EXT}>${bi("रील लोड होत आहे… Instagram वर बघा ↗", "Loading reel… watch on Instagram ↗")}</a>
    </blockquote>`;

  const reelBlock = (p) => `
    <figure class="reel-item">
      <figcaption><a href="${placeHref(p)}">${biText(p.name)}</a><span>${dateBi(p.date)}</span></figcaption>
      ${reelEmbed(p.reel)}
    </figure>`;

  function whenVisible(el, fn) {
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      fn();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          fn();
        }
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
  }

  /* ---------- Place cards ---------- */
  // photoY: photo cha konta bhag disava (0 = varcha, 100 = khalcha)
  const photoY = (p) => {
    const y = Number(p.photoY);
    return Number.isFinite(y) ? Math.min(100, Math.max(0, y)) : 40;
  };

  function posterHtml(p, extraClass = "") {
    const c = catById(p.cat) || {};
    return `
      <div class="poster g-${esc(p.cat)}${p.photo ? " has-photo" : ""} ${extraClass}">
        ${
          p.photo
            ? `<img src="${esc(BASE + p.photo)}" alt="" loading="lazy" decoding="async" style="object-position:50% ${photoY(p)}%">`
            : ""
        }
        <span class="poster-letter" aria-hidden="true">${esc(firstLetter(p.name.mr))}</span>
        <span class="poster-emoji" aria-hidden="true">${esc(p.emoji || c.emoji || "📍")}</span>
        <span class="poster-cat">${esc(c.emoji || "")} ${bi(esc(c.mr || ""), esc(c.en || ""))}</span>
      </div>`;
  }

  const placeCard = (p) => `
    <article class="place-card">
      <a class="place-link" href="${placeHref(p)}" data-place="${esc(p.id)}">
        ${posterHtml(p)}
        <div class="place-body">
          <h3>${biText(p.name)}</h3>
          <p class="place-area">📍 ${biText(p.area)}</p>
          <p class="place-desc">${biText(p.desc)}</p>
          <span class="place-more">${bi("अधिक माहिती →", "Details →")}</span>
        </div>
      </a>
    </article>`;

  /* ---------- Home ---------- */
  function initHome() {
    const tiles = $("#cat-tiles");
    if (tiles) {
      tiles.innerHTML = usedCats()
        .map(
          (c) => `
          <a class="cat-tile g-${c.id}" href="${BASE}explore.html?cat=${c.id}">
            <span class="cat-emoji" aria-hidden="true">${c.emoji}</span>
            <span class="cat-name">${bi(esc(c.mr), esc(c.en))}</span>
            <span class="cat-count">${placesLabel(countIn(c.id))}</span>
          </a>`
        )
        .join("");
    }

    const featured = $("#featured");
    if (featured) {
      const picks = PLACES.filter((p) => p.pinned);
      featured.innerHTML = (picks.length ? picks : byDate).slice(0, 3).map(placeCard).join("");
    }

    const latest = $("#latest-reels");
    whenVisible(latest, () => {
      latest.innerHTML = byDate.slice(0, 3).map(reelBlock).join("");
      processInstagram();
    });

    initPicker();
  }

  /* ---------- "Aaj kuthe jaycha?" random picker ---------- */
  function initPicker() {
    const box = $("#picker");
    if (!box) return;
    const pool = PLACES.filter(isVisitable);
    if (!pool.length) {
      box.closest("section").hidden = true;
      return;
    }
    const moods = $("#picker-moods");
    const stage = $("#picker-result");
    const btn = $("#picker-roll");
    const cats = CATS.filter((c) => pool.some((p) => inCat(p, c.id)));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mood = "all";
    let last = null;
    let rolling = false;

    moods.innerHTML = [
      `<button class="chip" type="button" data-mood="all" aria-pressed="true">✨ ${bi("काहीही चालेल", "Surprise me")}</button>`,
      ...cats.map(
        (c) => `<button class="chip" type="button" data-mood="${c.id}" aria-pressed="false">${c.emoji} ${bi(esc(c.mr), esc(c.en))}</button>`
      ),
    ].join("");
    moods.addEventListener("click", (e) => {
      const b = e.target.closest("[data-mood]");
      if (!b) return;
      mood = b.dataset.mood;
      $$("[data-mood]", moods).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    });

    function show(p) {
      const c = catById(p.cat) || {};
      stage.innerHTML = `
        <div class="picker-card g-${esc(p.cat)}">
          <span class="poster-letter" aria-hidden="true">${esc(firstLetter(p.name.mr))}</span>
          <span class="poster-cat">${esc(c.emoji || "")} ${bi(esc(c.mr || ""), esc(c.en || ""))}</span>
          <span class="picker-emoji" aria-hidden="true">${esc(p.emoji || "📍")}</span>
          <h3>${biText(p.name)}</h3>
          <p class="picker-area">📍 ${biText(p.area)}</p>
          <div class="btn-row">
            <a class="btn btn-light" href="${placeHref(p)}">${bi("चला, ठरलं! →", "Let's go! →")}</a>
            <a class="btn btn-outline-light" href="${mapUrl(p.map)}" ${EXT}>📍 Maps</a>
          </div>
        </div>
        <p class="picker-note">${bi("ठरलं तर मग! आता उगाच विचार करत बसू नये. — व्यवस्थापन", "Decided! Now kindly stop overthinking. — The Management")}</p>`;
      btn.innerHTML = `🎲 ${bi("पुन्हा फासा टाका", "Roll again")}`;
      stage.removeAttribute("aria-busy");
    }

    btn.addEventListener("click", () => {
      if (rolling) return;
      const list = pool.filter((p) => mood === "all" || inCat(p, mood));
      const choices = list.length > 1 ? list.filter((p) => p !== last) : list;
      const chosen = choices[Math.floor(Math.random() * choices.length)];
      last = chosen;
      if (calm) {
        show(chosen);
        return;
      }
      rolling = true;
      box.classList.add("rolling");
      stage.setAttribute("aria-busy", "true");
      let step = 0;
      const tick = () => {
        const p = list[Math.floor(Math.random() * list.length)];
        stage.innerHTML = `<div class="picker-spin"><span class="picker-emoji" aria-hidden="true">${esc(
          p.emoji || "📍"
        )}</span><strong>${biText(p.name)}</strong></div>`;
        step += 1;
        if (step < 12) {
          setTimeout(tick, 50 + step * 10);
        } else {
          rolling = false;
          box.classList.remove("rolling");
          show(chosen);
        }
      };
      tick();
    });
  }

  /* ---------- Pune Map ---------- */
  function popupHtml(p) {
    return `
      <div class="pop">
        <strong>${esc(p.emoji || "")} ${biText(p.name)}</strong>
        <span class="pop-area">📍 ${biText(p.area)}</span>
        <span class="pop-dist" data-dist-for="${esc(p.id)}"></span>
        <span class="pop-actions">
          <a href="${placeHref(p)}">${bi("अधिक माहिती →", "Details →")}</a>
          ${p.map ? `<a href="${mapUrl(p.map)}" ${EXT}>${bi("दिशा 🧭", "Directions 🧭")}</a>` : ""}
        </span>
      </div>`;
  }

  function initMap() {
    const el = $("#map");
    if (!el) return;
    const list = $("#map-list");
    const chips = $("#map-chips");
    const nearBtn = $("#near-me");
    const offMap = $("#off-map");
    const pinned = byDate.filter(hasPin);
    const unpinned = byDate.filter((p) => !hasPin(p));

    if (offMap) {
      offMap.innerHTML = unpinned
        .map((p) => `<a href="${placeHref(p)}">${esc(p.emoji || "")} ${biText(p.name)}</a>`)
        .join("");
      offMap.closest(".off-map").hidden = unpinned.length === 0;
    }

    if (!window.L) {
      el.innerHTML = `<p class="map-error">${bi(
        "नकाशा लोड झाला नाही. इंटरनेट तपासून पान रिफ्रेश करा.",
        "The map couldn't load. Check your internet and refresh."
      )}</p>`;
      return;
    }

    const map = L.map(el, { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    // Page scroll karatana nakasha zoom hou naye; click kelyavarach zoom
    map.on("focus", () => map.scrollWheelZoom.enable());
    map.on("blur", () => map.scrollWheelZoom.disable());

    const markers = new Map();
    pinned.forEach((p) => {
      const icon = L.divIcon({
        className: "pin",
        html: `<span class="pin-body g-${esc(p.cat)}"><span class="pin-emoji">${esc(p.emoji || "📍")}</span></span>`,
        iconSize: [36, 36],
        iconAnchor: [18, 44],
        popupAnchor: [0, -40],
      });
      const m = L.marker([p.lat, p.lng], { icon, title: `${p.name.mr} · ${p.name.en}`, alt: p.name.en, riseOnHover: true });
      m.bindPopup(popupHtml(p), { maxWidth: 260 });
      markers.set(p.id, m);
    });

    let active = "all";
    let me = null;
    let meMarker = null;
    const visible = () => pinned.filter((p) => active === "all" || inCat(p, active));

    function renderList() {
      const items = visible().map((p) => ({ p, d: me ? km(me, p) : null }));
      if (me) items.sort((a, b) => a.d - b.d);
      list.innerHTML = items
        .map(
          ({ p, d }) => `
          <button class="map-item" type="button" data-id="${esc(p.id)}">
            <span class="mi-emoji g-${esc(p.cat)}" aria-hidden="true">${esc(p.emoji || "📍")}</span>
            <span class="mi-text"><strong>${biText(p.name)}</strong><small>${biText(p.area)}</small></span>
            ${d !== null ? `<span class="mi-dist">${distLabel(d)}</span>` : ""}
          </button>`
        )
        .join("");
    }

    function showMarkers(fit) {
      const ids = new Set(visible().map((p) => p.id));
      markers.forEach((m, id) => (ids.has(id) ? m.addTo(map) : m.remove()));
      if (!fit) return;
      const pts = visible().map((p) => [p.lat, p.lng]);
      if (me) pts.push([me.lat, me.lng]);
      if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 12 });
    }

    function syncChips() {
      $$(".chip", chips).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === active)));
    }

    function focusPlace(id, scroll) {
      const p = pinned.find((x) => x.id === id);
      const m = markers.get(id);
      if (!p || !m) return;
      if (!map.hasLayer(m)) {
        active = "all";
        syncChips();
        showMarkers(false);
        renderList();
      }
      map.setView([p.lat, p.lng], Math.max(map.getZoom(), 13));
      m.openPopup();
      $$(".map-item", list).forEach((b) => b.classList.toggle("active", b.dataset.id === id));
      if (scroll) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    const cats = CATS.filter((c) => pinned.some((p) => inCat(p, c.id)));
    chips.innerHTML = [
      `<button class="chip" type="button" data-cat="all">${bi("सगळं", "All")} <b>${num(pinned.length)}</b></button>`,
      ...cats.map(
        (c) =>
          `<button class="chip" type="button" data-cat="${c.id}">${c.emoji} ${bi(esc(c.mr), esc(c.en))} <b>${num(
            pinned.filter((p) => inCat(p, c.id)).length
          )}</b></button>`
      ),
    ].join("");
    chips.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      active = b.dataset.cat;
      syncChips();
      map.closePopup();
      showMarkers(true);
      renderList();
    });

    list.addEventListener("click", (e) => {
      const b = e.target.closest(".map-item");
      if (b) focusPlace(b.dataset.id, window.matchMedia("(max-width: 900px)").matches);
    });

    map.on("popupopen", (e) => {
      const span = e.popup.getElement() && e.popup.getElement().querySelector("[data-dist-for]");
      if (!span || !me) return;
      const p = pinned.find((x) => x.id === span.dataset.distFor);
      if (p) span.innerHTML = `${bi("तुमच्यापासून", "From you")} ${distLabel(km(me, p))}`;
    });

    if (nearBtn) {
      nearBtn.addEventListener("click", () => {
        if (!navigator.geolocation) {
          toast(bi("या ब्राउझरमध्ये लोकेशनची सोय नाही", "Location isn't available in this browser"));
          return;
        }
        nearBtn.disabled = true;
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            nearBtn.disabled = false;
            me = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            if (meMarker) {
              meMarker.setLatLng([me.lat, me.lng]);
            } else {
              meMarker = L.marker([me.lat, me.lng], {
                icon: L.divIcon({ className: "pin", html: '<span class="me-dot"></span>', iconSize: [18, 18], iconAnchor: [9, 9] }),
                keyboard: false,
              })
                .addTo(map)
                .bindPopup(bi("तुम्ही इथे आहात", "You are here"));
            }
            renderList();
            showMarkers(true);
            const note = $("#dist-note");
            if (note) note.hidden = false;
            toast(bi("जवळची ठिकाणं आधी दाखवली ✅", "Nearest places are shown first ✅"));
          },
          () => {
            nearBtn.disabled = false;
            toast(bi("लोकेशन मिळालं नाही. परवानगी तपासा.", "Couldn't get your location. Check the permission."));
          },
          { timeout: 10000, maximumAge: 300000 }
        );
      });
    }

    syncChips();
    showMarkers(true);
    renderList();

    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (id) focusPlace(id, false);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
  }

  /* ---------- Thikanache vegle page (places/<id>.html) ---------- */
  function initPlace() {
    const p = PLACES.find((x) => x.id === body.dataset.place);
    const related = $("#related");
    if (p && related) {
      const others = byDate.filter((x) => x.id !== p.id);
      const alike = others.filter((x) => x.cat === p.cat || (p.tags || []).some((t) => inCat(x, t)));
      related.innerHTML = [...alike, ...others.filter((x) => !alike.includes(x))]
        .slice(0, 3)
        .map(placeCard)
        .join("");
    }
    $$("[data-share]").forEach((b) => b.addEventListener("click", () => p && sharePlace(p)));
    processInstagram();
  }

  // Navin thikanache page ajun build kele nasel (places/<id>.html nahi),
  // tar 404 aivaji Explore madhe tech thikan ughda.
  function placeFallback() {
    const m = location.pathname.match(/\/places\/([a-z0-9-]+)\.html$/);
    if (!m || !PLACES.some((p) => p.id === m[1])) return false;
    location.replace(new URL(`explore.html#${m[1]}`, document.baseURI).href);
    return true;
  }

  /* ---------- Explore + place dialog ---------- */
  let dialog;
  let pdInfo;
  let pdReel;
  let openedPlace = null;

  function initDialog() {
    dialog = $("#place-dialog");
    pdInfo = $("#pd-info");
    pdReel = $("#pd-reel");
    if (!dialog) return;
    $(".pd-close", dialog).addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      pdReel.innerHTML = "";
      body.classList.remove("dialog-open");
      if (location.hash) {
        try {
          history.replaceState(null, "", location.pathname + location.search);
        } catch (e) {
          /* file:// var kadhi kadhi chalat nahi */
        }
      }
    });
    pdInfo.addEventListener("click", (e) => {
      if (e.target.closest("[data-share]") && openedPlace) sharePlace(openedPlace);
    });
  }

  function openPlace(id) {
    const p = PLACES.find((x) => x.id === id);
    if (!p || !dialog) return;
    const tags = [p.cat, ...(p.tags || [])].map(catById).filter(Boolean);
    const facts = p.facts && p.facts.length
      ? `<h3 class="facts-title">${bi("लक्षात ठेवा", "Good to know")}</h3>
         <ul class="facts">${p.facts.map((f) => `<li>${biText(f)}</li>`).join("")}</ul>`
      : "";

    pdInfo.innerHTML = `
      ${posterHtml(p, "poster-lg")}
      <div class="pd-content">
        <div class="pd-tags">${tags
          .map((t) => `<a class="tag" href="${BASE}explore.html?cat=${t.id}">${t.emoji} ${bi(esc(t.mr), esc(t.en))}</a>`)
          .join("")}</div>
        <h2 id="pd-title">${biText(p.name)}</h2>
        <p class="place-area">📍 ${biText(p.area)}</p>
        <p>${biText(p.desc)}</p>
        ${facts}
        <p class="pd-date">🗓️ ${bi("रील:", "Reel:")} ${dateBi(p.date)}</p>
        <div class="pd-actions">
          <a class="btn btn-primary" href="${placeHref(p)}">📄 ${bi("पूर्ण पान", "Full page")}</a>
          ${p.map ? `<a class="btn btn-outline" href="${mapUrl(p.map)}" ${EXT}>📍 Google Maps</a>` : ""}
          <a class="btn btn-ig" href="${reelUrl(p.reel)}" ${EXT}>▶ Instagram</a>
          ${p.yt ? `<a class="btn btn-yt" href="https://www.youtube.com/shorts/${encodeURIComponent(p.yt)}" ${EXT}>▶ YouTube</a>` : ""}
          <button class="btn btn-outline" type="button" data-share>🔗 ${bi("शेअर करा", "Share")}</button>
        </div>
      </div>`;
    openedPlace = p;
    pdReel.innerHTML = reelEmbed(p.reel);

    try {
      history.replaceState(null, "", `#${encodeURIComponent(p.id)}`);
    } catch (e) {
      /* chalel */
    }
    if (!dialog.open) dialog.showModal();
    body.classList.add("dialog-open");
    pdInfo.scrollTop = 0;
    processInstagram();
  }

  function initExplore() {
    const grid = $("#place-grid");
    const chips = $("#chips");
    const search = $("#search");
    const count = $("#result-count");
    const empty = $("#empty");
    if (!grid) return;

    const wanted = new URLSearchParams(location.search).get("cat");
    let active = wanted && catById(wanted) ? wanted : "all";

    chips.innerHTML = [
      `<button class="chip" type="button" data-cat="all">${bi("सगळं", "All")} <b>${num(PLACES.length)}</b></button>`,
      ...usedCats().map(
        (c) =>
          `<button class="chip" type="button" data-cat="${c.id}">${c.emoji} ${bi(esc(c.mr), esc(c.en))} <b>${num(
            countIn(c.id)
          )}</b></button>`
      ),
    ].join("");

    const haystack = (p) => {
      const c = catById(p.cat) || {};
      return [p.name.mr, p.name.en, p.area.mr, p.area.en, p.desc.mr, p.desc.en, c.mr, c.en, p.keywords]
        .join(" ")
        .toLowerCase();
    };

    function render() {
      const q = search.value.trim().toLowerCase();
      const list = byDate.filter((p) => (active === "all" || inCat(p, active)) && (!q || haystack(p).includes(q)));
      grid.innerHTML = list.map(placeCard).join("");
      const n = list.length;
      count.innerHTML =
        n === 1 ? bi("१ ठिकाण सापडलं", "1 place found") : bi(`${toMr(n)} ठिकाणं सापडली`, `${n} places found`);
      empty.hidden = n !== 0;
      $$(".chip", chips).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === active)));
    }

    chips.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      active = b.dataset.cat;
      try {
        const u = new URL(location.href);
        if (active === "all") u.searchParams.delete("cat");
        else u.searchParams.set("cat", active);
        u.hash = "";
        history.replaceState(null, "", u.href);
      } catch (err) {
        /* chalel */
      }
      render();
    });
    search.addEventListener("input", render);
    grid.addEventListener("click", (e) => {
      const a = e.target.closest("[data-place]");
      if (!a) return;
      e.preventDefault();
      openPlace(a.dataset.place);
    });

    render();
    initDialog();

    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (id && PLACES.some((p) => p.id === id)) openPlace(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
  }

  /* ---------- Videos ---------- */
  function initVideos() {
    const grid = $("#reel-grid");
    if (grid) {
      grid.innerHTML = byDate.map(reelBlock).join("");
      processInstagram();
    }
    const shorts = $("#shorts-grid");
    if (shorts) {
      shorts.innerHTML = (SITE.youtubeShorts || [])
        .map(
          (id) => `
          <div class="short-frame">
            <iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="YouTube Short — Pune Is Best City"
              loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"></iframe>
          </div>`
        )
        .join("");
    }
  }

  /* ---------- About ---------- */
  function suggestMessage(form) {
    const fd = new FormData(form);
    const v = (k) => String(fd.get(k) || "").trim();
    const en = currentLang() === "en";
    return [
      en ? "Hello Pune Is Best City! 🙏" : "नमस्कार Pune Is Best City! 🙏",
      en ? "I'd like to suggest a place:" : "मला एक ठिकाण सुचवायचं आहे:",
      `📍 ${en ? "Place" : "ठिकाण"}: ${v("place")}`,
      v("area") && `🗺️ ${en ? "Area" : "एरिया / गाव"}: ${v("area")}`,
      v("why") && `✨ ${en ? "Why it's special" : "खास का"}: ${v("why")}`,
      v("name") && `— ${v("name")}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function initAbout() {
    const cover = $("#cover-cards");
    if (cover) {
      cover.innerHTML = CATS.map(
        (c) => `
        <a class="info-card" href="${BASE}explore.html?cat=${c.id}">
          <span class="ic" aria-hidden="true">${c.emoji}</span>
          <h3>${bi(esc(c.mr), esc(c.en))}</h3>
          <p>${biText(c.desc)}</p>
        </a>`
      ).join("");
    }

    const form = $("#suggest-form");
    if (!form) return;
    const out = $("#suggest-output");
    const outWrap = $("#suggest-result");
    const waBtn = $("#suggest-wa");

    const showMessage = (msg) => {
      out.value = msg;
      outWrap.hidden = false;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = suggestMessage(form);
      showMessage(msg);
      const ok = await copyText(msg);
      toast(
        ok
          ? bi("मेसेज कॉपी झाला ✅ आता DM मध्ये पेस्ट करा", "Message copied ✅ Now paste it in the DM")
          : bi("खालचा मेसेज कॉपी करून DM करा", "Copy the message below and send it as a DM")
      );
      window.open(SITE.instagramDM || SITE.instagram, "_blank", "noopener");
    });

    if (waBtn && SITE.whatsapp) {
      waBtn.hidden = false;
      waBtn.addEventListener("click", () => {
        if (!form.reportValidity()) return;
        const msg = suggestMessage(form);
        showMessage(msg);
        window.open(
          `https://wa.me/${encodeURIComponent(SITE.whatsapp)}?text=${encodeURIComponent(msg)}`,
          "_blank",
          "noopener"
        );
      });
    }
  }

  /* ---------- Collab ---------- */
  function initCollab() {
    const stats = $("#stats");
    if (stats) {
      const items = [
        { value: SITE.followers || "—", mr: "Instagram फॉलोअर्स", en: "Instagram followers" },
        { value: String(PLACES.length), mr: "ठिकाणं आणि अनुभव कव्हर केले", en: "Places & experiences covered" },
        { value: "IG + YT", mr: "Instagram Reels आणि YouTube Shorts", en: "Instagram Reels & YouTube Shorts" },
        { value: "100%", mr: "मराठी कंटेंट", en: "Marathi content" },
        ...(SITE.extraStats || []),
      ];
      stats.innerHTML = items
        .map((s) => `<div class="stat"><b>${esc(s.value)}</b><span>${bi(esc(s.mr), esc(s.en))}</span></div>`)
        .join("");
    }

    const handles = $("#featured-handles");
    if (handles) {
      handles.innerHTML = PLACES.filter((p) => p.handle)
        .map(
          (p) =>
            `<a href="https://www.instagram.com/${encodeURIComponent(p.handle)}/" ${EXT}>${biText(p.name)}<small>@${esc(
              p.handle
            )}</small></a>`
        )
        .join("");
    }
  }

  /* ---------- Start ---------- */
  if (PAGE === "404" && placeFallback()) return;
  buildHeader();
  buildFooter();
  fillCommon();
  const pages = {
    home: initHome,
    explore: initExplore,
    map: initMap,
    videos: initVideos,
    about: initAbout,
    collab: initCollab,
    place: initPlace,
  };
  if (pages[PAGE]) pages[PAGE]();
  applyLang(currentLang());
})();
