#!/usr/bin/env node
// Builds the landing page in every language from one template: site/index.html (en, the root) and
// site/<lang>/index.html (copy in scripts/site/copy/<lang>.mjs), the help and legal pages (site/help.html, terms.html, copyright.html, English only),
// plus site/sitemap.xml. site/privacy.html is written by hand. The copy lives here, side by side, so the two pages never
// drift apart. Phone screens come from site/img/screens/<lang>/<key>.webp (scripts/site/images.py);
// a missing screen is replaced by a contour plate, so rerun this after new captures.
// Run from the repo root: node scripts/site/build.mjs [--check]   (--check fails if the output is stale)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = join(ROOT, 'site');
// Served by Firebase Hosting (site/firebase.json). Placeholders until Offgrid has a contact address and store listings.
const ORIGIN = 'https://offgrid-58547.web.app';
const EMAIL = 'support@deenod.com';
const OPERATOR = 'Deenod';
// Flip to the store URLs once the listings are public: the "coming soon" badges become links.
const APP_STORE = null;
const GOOGLE_PLAY = null;
const GITHUB = 'https://github.com/DevMoodie/offgrid';
// Offgrid is a fork of Nomad Pocket (GPL-3.0-or-later): the credit stays on every page.
const UPSTREAM = 'https://github.com/franlindebl/nomad-pocket';
const NOMAD = 'https://github.com/Crosstalk-Solutions/project-nomad';

// Lucide icons (lucide.dev, ISC licence), the same set the app uses.
const ICONS = {
  zapOff:
    '<path d="M10.513 4.856 13.12 2.17a.5.5 0 0 1 .86.46l-1.377 4.317"/><path d="M15.656 10H20a1 1 0 0 1 .78 1.63l-1.72 1.773"/><path d="M16.273 16.273 10.88 21.83a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.507-4.643"/><path d="m2 2 20 20"/>',
  wifiOff:
    '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
  shieldAlert:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  shieldCheck:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  storm: '<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/>',
  mountain: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  siren:
    '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/><path d="M21 12h1"/><path d="M18.5 4.5 18 5"/><path d="M2 12h1"/><path d="M12 2v1"/><path d="m4.929 4.929.707.707"/><path d="M12 12v6"/>',
  heartPulse:
    '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M13 8H7"/><path d="M17 12H7"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  backpack:
    '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 10h8"/><path d="M8 18h8"/><path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  power: '<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>',
  smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  github:
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  bellRing:
    '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/>',
  phone:
    '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
};
// Store logos for the Trail-style store buttons: Apple's from its official badge, Google Play's from Simple Icons (CC0).
const STORE_LOGOS = {
  apple: '<svg viewBox="14.4 8.6 13.4 16.8" aria-hidden="true"><path d="M24.76888,20.30068a4.94881,4.94881,0,0,1,2.35656-4.15206,5.06566,5.06566,0,0,0-3.99116-2.15768c-1.67924-.17626-3.30719,1.00483-4.1629,1.00483-.87227,0-2.18977-.98733-3.6085-.95814a5.31529,5.31529,0,0,0-4.47292,2.72787c-1.934,3.34842-.49141,8.26947,1.3612,10.97608.9269,1.32535,2.01018,2.8058,3.42763,2.7533,1.38706-.05753,1.9051-.88448,3.5794-.88448,1.65876,0,2.14479.88448,3.591.8511,1.48838-.02416,2.42613-1.33124,3.32051-2.66914a10.962,10.962,0,0,0,1.51842-3.09251A4.78205,4.78205,0,0,1,24.76888,20.30068Z M22.03725,12.21089a4.87248,4.87248,0,0,0,1.11452-3.49062,4.95746,4.95746,0,0,0-3.20758,1.65961,4.63634,4.63634,0,0,0-1.14371,3.36139A4.09905,4.09905,0,0,0,22.03725,12.21089Z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>',
};
const icon = (name, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${ICONS[name]}</svg>`;

// Trail palette: ink plates, blaze for what's urgent, sage for what's calm.
const HUE = { maps: '#5E7A5A', medicine: '#C2410C', survival: '#C2410C', ai: '#1D2B22', reference: '#5E7A5A', education: '#1D2B22', alerts: '#C2410C' };

// One file per language in scripts/site/copy/, all with en.mjs's keys. LANGS is the order of the language menu.
const LANGS = ['en', 'es', 'fr', 'de', 'ar', 'ru', 'ja', 'zh-Hans', 'hi', 'ur', 'ko', 'tr', 'id'];
const RTL = ['ar', 'ur'];
// CSS is cached for an hour (site/firebase.json): a content hash in the link makes each deploy load the new file.
const css = (f) => `${f}?v=${createHash('sha1').update(readFileSync(join(SITE, f))).digest('hex').slice(0, 8)}`;
const pathOf = (lang) => (lang === 'en' ? '/' : `/${lang}/`);
const COPY = {};
for (const l of LANGS) {
  const file = join(dirname(fileURLToPath(import.meta.url)), 'copy', `${l}.mjs`);
  if (existsSync(file)) COPY[l] = (await import(file)).default({ GITHUB, UPSTREAM, NOMAD, OPERATOR, EMAIL, HUE });
}

const strip = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// The contour-line motif of the Trail look: nested terrain lines, drawn in currentColor so each panel tints them.
const CONTOURS = `<svg class="contours" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">${[
  'M190 -10c40 30 120 20 150 60s30 90 60 110',
  'M220 -10c30 30 90 30 110 70s20 70 50 90',
  'M250 -10c20 25 60 30 75 60s15 50 40 70',
  'M160 -10c50 40 140 30 170 80s40 110 70 140',
  'M130 -10c60 50 160 40 190 100s50 120 80 120',
  'M100 -10c70 60 170 50 205 120s60 130 95 130',
  'M-10 170c60-20 110 10 150 40s70 40 100 40',
  'M-10 200c50-15 95 10 130 30s60 20 90 20',
]
  .map((d) => `<path d="${d}"/>`)
  .join('')}</svg>`;
const wordmark = (cls = '') => `<span class="wordmark${cls}">offgrid<b>.</b></span>`;

function page(lang) {
  const t = COPY[lang];
  const base = lang === 'en' ? '' : '../';
  const url = ORIGIN + pathOf(lang);
  const priv = lang === 'es' ? '/privacy#es' : '/privacy';
  const others = Object.keys(COPY).filter((l) => l !== lang);
  const screenPath = (key) => `img/screens/${lang}/${key}.webp`;
  const hasScreen = (key) => existsSync(join(SITE, screenPath(key)));

  const phone = (key, alt) =>
    `<div class="phone"><img src="${base}${screenPath(key)}" width="600" height="1304" alt="${attr(alt)}" loading="lazy" decoding="async"></div>`;

  // A feature's picture: its phone screen (CarPlay: the car's screen with the phone in front of it), or until there
  // are captures of Offgrid, an ink plate with contour lines and the feature's icon.
  const media = (f) => {
    if (f.car && hasScreen(f.car) && hasScreen(f.screen))
      return `<div class="car-media"><div class="car"><img src="${base}${screenPath(f.car)}" width="800" height="480" alt="${attr(f.carAlt)}" loading="lazy" decoding="async"></div>${phone(f.screen, f.alt)}</div>`;
    if (hasScreen(f.screen)) return phone(f.screen, f.alt);
    return `<div class="plate" style="--hue:${f.hue}" aria-hidden="true">${CONTOURS}<span class="plate-icon">${icon(f.icon)}</span><span class="plate-label">${f.over}</span></div>`;
  };

  // Store buttons in the Trail style: links once the listings exist, until then dimmed under a "coming soon" line.
  const stores = () => {
    const button = (href, logo, [small, big]) => {
      const inner = `${STORE_LOGOS[logo]}<span><small>${small}</small><b>${big}</b></span>`;
      return href ? `<a class="store" href="${href}">${inner}</a>` : `<span class="store off" aria-disabled="true">${inner}</span>`;
    };
    return `<div class="stores">${APP_STORE && GOOGLE_PLAY ? '' : `<p class="soon">${t.soon}</p>`}<div class="badges">${button(APP_STORE, 'apple', t.appStore)}${button(GOOGLE_PLAY, 'play', t.googlePlay)}</div></div>`;
  };

  const overline = ([n, label]) => `<p class="overline"><b>${n}</b><span>${label}</span></p>`;
  const fixLinks = (s) => s.replaceAll('{privacy}', priv);

  const alternates = Object.keys(COPY)
    .map((l) => `<link rel="alternate" hreflang="${l}" href="${ORIGIN + pathOf(l)}">`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}/">`)
    .join('\n  ');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MobileApplication',
        '@id': `${ORIGIN}/#app`,
        name: 'Offgrid',
        alternateName: 'Offgrid: Offline Survival Kit',
        description: t.description,
        url,
        image: `${ORIGIN}/img/icon-512.png`,
        operatingSystem: 'iOS 16.4, iPadOS 16.4, Android 8.0',
        applicationCategory: 'UtilitiesApplication',
        inLanguage: Object.keys(COPY),
        license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        offers: { '@type': 'Offer', price: '3.99', priceCurrency: 'USD' },
        isBasedOn: UPSTREAM,
        sameAs: [GITHUB],
      },
      { '@type': 'WebSite', '@id': `${ORIGIN}/#site`, name: 'Offgrid', url: `${ORIGIN}/`, inLanguage: lang },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(fixLinks(a)) } })),
      },
    ],
  };

  const m = t.hero.mock;
  const tileIcons = ['siren', 'heartPulse', 'backpack', 'navigation'];
  const tickerItems = t.ticker.map((s) => `<li>${s}</li>`).join('');

  return `<!doctype html>
<html lang="${lang}" dir="${RTL.includes(lang) ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${t.title}</title>
  <meta name="description" content="${attr(t.description)}">
  <link rel="canonical" href="${url}">
  ${alternates}
  <meta name="theme-color" content="#EEEFE8">
  <meta name="color-scheme" content="light">
  <meta name="robots" content="index, follow">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Offgrid">
  <meta property="og:title" content="${attr(t.title)}">
  <meta property="og:description" content="${attr(t.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="${t.ogLocale}">
  ${others.map((l) => `<meta property="og:locale:alternate" content="${COPY[l].ogLocale}">`).join('\n  ')}
  <link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
  <link rel="icon" href="${base}favicon.png" sizes="48x48">
  <link rel="apple-touch-icon" href="${base}img/apple-touch-icon.png">
  <link rel="manifest" href="${base}site.webmanifest">
  <link rel="preload" href="${base}fonts/SpaceGrotesk-Variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}${css('style.css')}">
  <link rel="stylesheet" href="${base}${css('landing.css')}">
  <script>document.documentElement.classList.add('js')</script>
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<div class="lang-hint"><div class="wrap"><span></span><button type="button" aria-label="×">×</button></div></div>

<header class="site-header">
  <div class="wrap">
    <a class="logo" href="./" aria-label="Offgrid">${wordmark()}</a>
    <nav class="site-nav" aria-label="${t.navLabel}">
      ${t.nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join('\n      ')}
    </nav>
    <a class="lang-switch" href="#languages" title="${t.languages}">${icon('globe')}${lang.slice(0, 2).toUpperCase()}</a>
    <a class="btn btn-primary btn-sm" href="#${t.ids.download}">${t.download}</a>
  </div>
</header>

<main id="main" class="landing">
  <section class="hero">
    ${CONTOURS}
    <div class="wrap">
      <div>
        <p class="chip"><i></i>${t.hero.status[0]} · ${t.hero.status[1]}</p>
        <h1>${t.hero.h1}</h1>
        <p class="lead">${t.hero.lead}</p>
        ${stores()}
        <ul class="facts">${t.hero.facts.map((f) => `<li>${icon('check')}${f}</li>`).join('')}</ul>
      </div>
      <div class="device" aria-hidden="true">
        <div class="screen">
          <div class="screen-top">${wordmark(' sm')}<span class="chip sm"><i></i>${m.chip}</span></div>
          <div class="sos">${CONTOURS}<span class="mono">${m.label}</span><strong>${m.number}</strong><span class="call">${icon('phone')}${m.call}</span></div>
          <div class="alert">${icon('shieldAlert')}<span><b>${m.alert[0]}</b><span class="mono">${m.alert[1]}</span></span><span>›</span></div>
          <div class="tiles">${m.tiles.map((l, i) => `<span>${icon(tileIcons[i])}${l}</span>`).join('')}</div>
          <div class="kit"><p><span class="mono">${m.kit}</span><b>${m.ready}</b></p>${m.items.map(([n, s]) => `<p>${icon('check')}<span>${n}</span><span class="mono">${s}</span></p>`).join('')}</div>
        </div>
      </div>
    </div>
  </section>

  <div class="ticker" aria-hidden="true"><div class="ticker-track"><ul>${tickerItems}</ul><ul>${tickerItems}</ul></div></div>

  <section class="section" id="${t.ids.scenarios}">
    <div class="wrap">
      ${overline(t.story.over)}
      <div class="story">
        <p class="stamp">${t.story.stamp}<small>${t.story.stampSmall}</small></p>
        <div>
          <h2 class="h2">${t.story.h2}</h2>
          ${t.story.paras.map((p) => `<p>${p}</p>`).join('\n          ')}
        </div>
      </div>
      <div class="grid-3">
        ${t.scenarios.map(([ic, h, p]) => `<article class="tile reveal"><span class="icon-badge">${icon(ic)}</span><h3>${h}</h3><p>${p}</p></article>`).join('\n        ')}
      </div>

      <div class="sim reveal" data-cut="${attr(t.sim.cut)}" data-restore="${attr(t.sim.restore)}">
        <div class="sim-head">
          <p class="net">${t.sim.label}: <b class="on">${t.sim.on}</b><b class="off">${t.sim.off}</b></p>
          <button class="btn btn-secondary btn-sm" type="button" aria-pressed="false">${icon('power')}<span>${t.sim.cut}</span></button>
        </div>
        <div class="sim-cols" aria-live="polite">
          <div class="sim-col normal">
            <h3>${icon('smartphone')}${t.sim.normal}</h3>
            <ul>${t.sim.rows.map((r) => `<li>${r}<span class="st"><span class="on">${icon('check')}${t.sim.works}</span><span class="off">${icon('x')}${t.sim.down}</span></span></li>`).join('')}</ul>
          </div>
          <div class="sim-col ours">
            <h3>${t.sim.ours}</h3>
            <ul>${t.sim.rows.map((r) => `<li>${r}<span class="st">${icon('check')}${t.sim.works}</span></li>`).join('')}</ul>
          </div>
        </div>
        <p class="sim-foot">${t.sim.foot}</p>
      </div>
    </div>
  </section>

  <section class="section" id="${t.ids.features}">
    <div class="wrap">
      ${overline(t.featuresHead.over)}
      <h2 class="h2">${t.featuresHead.h2}</h2>
      <p class="intro">${t.featuresHead.intro}</p>
      <div class="numbers">${t.featuresHead.numbers.map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`).join('')}</div>
      ${t.features
        .map(
          (f) => `
      <article class="feature">
        <div class="feature-copy reveal">
          <p class="kicker" style="--hue:${f.hue}"><span class="icon-badge">${icon(f.icon)}</span>${f.over}</p>
          <h3>${f.h3}</h3>
          <p>${f.p}</p>
          <ul class="checks">${f.checks.map((c) => `<li>${icon('check')}<span>${c}</span></li>`).join('')}</ul>${f.note ? `\n          <p class="note">${f.note}</p>` : ''}
        </div>
        <div class="feature-media reveal">
          ${media(f)}
        </div>
      </article>`,
        )
        .join('')}
    </div>
  </section>

  <section class="section" id="${t.ids.how}">
    <div class="wrap">
      ${overline(t.how.over)}
      <h2 class="h2">${t.how.h2}</h2>
      <p class="intro">${t.how.intro}</p>
      <ol class="steps" role="list">
        ${t.how.steps.map(([h, p], i) => `<li class="step reveal"><span class="n">0${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="section" id="${t.ids.privacy}">
    <div class="wrap">
      ${overline(t.privacy.over)}
      <h2 class="h2">${t.privacy.h2}</h2>
      <div class="split">
        <div class="panel ink reveal">
          ${CONTOURS}
          <span class="icon-badge">${icon('shieldCheck')}</span>
          <h3>${t.privacy.ownH}</h3>
          <p>${t.privacy.ownP}</p>
          <div class="zeros">${t.privacy.zeros.map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`).join('')}</div>
          <a class="btn btn-light" href="${priv}">${t.privacy.policy}</a>
        </div>
        <div class="panel reveal">
          <span class="icon-badge">${icon('github')}</span>
          <h3>${t.privacy.ossH}</h3>
          <p>${t.privacy.ossP}</p>
          <ul class="credits">${t.privacy.credits.map((c) => `<li>${c}</li>`).join('')}</ul>
          <a class="btn btn-secondary" href="${GITHUB}">${icon('github')}${t.privacy.github}</a>
          <p class="small">${t.privacy.disclaimer}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="${t.ids.faq}">
    <div class="wrap">
      ${overline(t.faqHead.over)}
      <h2 class="h2">${t.faqHead.h2}</h2>
      <div class="faq">
        ${t.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${fixLinks(a)}</p></details>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section" id="${t.ids.download}">
    <div class="wrap">
      <div class="cta reveal">
        ${CONTOURS}
        <div>
          <h2 class="h2">${t.cta.h2}</h2>
          <p>${t.cta.p}</p>
        </div>
        ${stores()}
      </div>
    </div>
  </section>

  <section class="section" id="${t.ids.support}">
    <div class="wrap">
      <div class="support panel">
        <div>
          <h2>${t.support.h2}</h2>
          <p>${t.support.p}</p>
        </div>
        <div class="actions">
          <a class="btn btn-secondary btn-sm" href="mailto:${EMAIL}">${icon('mail')}${t.support.mail}</a>
          <a class="btn btn-secondary btn-sm" href="${GITHUB}/issues">${icon('github')}${t.support.issues}</a>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div>
        <a class="logo" href="./" aria-label="Offgrid">${wordmark()}</a>
        <p class="tagline">${t.footer.tagline}</p>
        <p class="made">${t.footer.made} <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </div>
      <nav aria-label="Footer">
        ${t.footer.links.map(([h, l]) => `<a href="${fixLinks(h)}">${l}</a>`).join('\n        ')}
      </nav>
    </div>
    <nav class="langs" id="languages" aria-label="${t.languages}">
      ${Object.keys(COPY).map((l) => `<a href="${base}${pathOf(l).slice(1)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${COPY[l].name}</a>`).join('\n      ')}
    </nav>
    <p class="credits-line">${t.footer.credits}</p>
    <div class="legal">${t.footer.legal.map((l) => `<p>${l}</p>`).join('')}</div>
  </div>
</footer>

<script>
(function () {
  // Outage simulator: the "normal phone" column goes dark, ours keeps working.
  var sim = document.querySelector('.sim');
  if (sim) {
    var btn = sim.querySelector('button'), label = btn.querySelector('span'), touched = false;
    var set = function (off) {
      if (off) sim.setAttribute('data-offline', ''); else sim.removeAttribute('data-offline');
      btn.setAttribute('aria-pressed', String(off));
      label.textContent = off ? sim.dataset.restore : sim.dataset.cut;
    };
    btn.addEventListener('click', function () { touched = true; set(!sim.hasAttribute('data-offline')); });
    var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm && 'IntersectionObserver' in window) {
      var seen = new IntersectionObserver(function (e) {
        if (!e[0].isIntersecting) return;
        seen.disconnect();
        setTimeout(function () { if (!touched) set(true); }, 1200);
      }, { threshold: 0.6 });
      seen.observe(sim);
    }
  }
  // Fade sections in as they scroll into view.
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('in'); });
  // Suggest, once, the page in the browser's first language we have, when it isn't this one.
  var hint = document.querySelector('.lang-hint');
  try {
    var pages = ${JSON.stringify(Object.fromEntries(others.map((l) => [l, { href: base + pathOf(l).slice(1), ...COPY[l].hint }])))};
    var have = ${JSON.stringify(Object.keys(COPY))}, page = '${lang}', best = null;
    (navigator.languages || [navigator.language || '']).some(function (n) {
      var p = n.toLowerCase().split('-')[0];
      var code = p === 'zh' ? 'zh-Hans' : p;
      if (have.indexOf(code) > -1) { best = code; return true; }
    });
    var h = best && best !== page && pages[best];
    if (h && !localStorage.getItem('og-lang-hint')) {
      var span = hint.querySelector('span');
      span.setAttribute('lang', best);
      span.dir = ${JSON.stringify(RTL)}.indexOf(best) > -1 ? 'rtl' : 'ltr';
      span.textContent = h.text + ' ';
      var a = document.createElement('a');
      a.href = h.href; a.hreflang = best; a.textContent = h.link;
      span.appendChild(a);
      hint.classList.add('show');
    }
    hint.querySelector('button').addEventListener('click', function () {
      hint.classList.remove('show');
      try { localStorage.setItem('og-lang-hint', '1'); } catch (e) {}
    });
  } catch (e) {}
})();
</script>
</body>
</html>
`;
}

// Help and legal pages, in English like deenod.com's: one shell, the same pills on top, privacy.html's footer.
const DOC_NAV = [['/help', 'Help'], ['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/copyright', 'Copyright']];
const REPORT = `<a href="mailto:${EMAIL}?subject=Copyright%20report%3A%20Offgrid">${EMAIL}</a> with the subject “Copyright report: Offgrid”`;

const DOCS = {
  help: {
    title: 'Help',
    description: 'Help for Offgrid: buying the app, refunds, reporting a bug and getting in touch.',
    h1: 'How the app works.',
    intro: `Short, honest answers about Offgrid. Anything these pages don’t cover: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    body: `
  <h2>Buying Offgrid</h2>
  <p>Offgrid costs $3.99 once (or the store’s price in your currency), bought in the App Store or Google Play. There is no
    subscription, no ads and no account to make. The app is yours on every device signed in to the same Apple ID or Google
    account: install it again from the store’s list of your purchases.</p>

  <h2>Refunds</h2>
  <p>The store takes the payment, so the store handles refunds; we never see your card. On iPhone and iPad, ask Apple at
    <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. On Android, ask from your order history in Google
    Play (<a href="https://support.google.com/googleplay/answer/2479637">Google’s refund guide</a>).</p>

  <h2>Downloads, space and how it works offline</h2>
  <p>The home page answers the common questions: how much space a country takes, what works with no connection, and what
    the app does on Android. See the <a href="/#faq">FAQ</a>.</p>

  <h2>Official alerts and your data</h2>
  <p>Official alerts are optional. What the alerts server keeps while they’re on, and how turning them off deletes it, is in
    the <a href="/privacy">privacy policy</a>.</p>

  <h2>Something’s broken</h2>
  <p>Open an issue on <a href="${GITHUB}/issues">GitHub</a> or email <a href="mailto:${EMAIL}">${EMAIL}</a>. Tell us your
    device, its iOS or Android version, the app version (in the app’s settings) and what you did before it went wrong; a
    screenshot helps.</p>`,
  },

  terms: {
    title: 'Terms',
    description: 'Terms and conditions for the Offgrid app and its website.',
    h1: 'Terms &amp; conditions.',
    updated: 'Effective December 19, 2026',
    intro: 'These terms cover the Offgrid app and this website.',
    body: `
  <h2>Acceptance</h2>
  <p>By using the Offgrid app or this site, you agree to these terms. If you do not agree, do not use them. We may update
    these terms over time; the effective date above always reflects the current version.</p>

  <h2>What we offer</h2>
  <p>Offgrid is an app for iPhone, iPad and Android that downloads maps, guides, reference archives and a local AI model
    while you are online, so you can use them with no connection. It costs $3.99 once, bought through the App Store or
    Google Play; the purchase and any refund are governed by that store’s terms. This site is the app’s public site, with
    information about it and its policies.</p>

  <h2>Not an emergency service</h2>
  <div class="card"><p>Offgrid helps when there is no network, but it does not replace the emergency services, a doctor, or
    the alerts your authorities send to your phone. In an emergency, call your local emergency number if you can.</p></div>
  <ul>
    <li>The AI assistant runs on your phone and can be wrong.</li>
    <li>Medical and first-aid information is general guidance, not professional advice.</li>
    <li>Maps, routes and points of interest come from open data and can be incomplete or out of date.</li>
    <li>Offgrid does not issue alerts. Official alerts are relayed from public services and can arrive late or not at all.</li>
  </ul>

  <h2>Open source</h2>
  <p>The app’s source code is free software under the <a href="https://www.gnu.org/licenses/gpl-3.0.html">GNU General Public
    License, version 3 or later</a>, published at <a href="${GITHUB}">github.com/DevMoodie/offgrid</a>. It is based on
    <a href="${UPSTREAM}">Nomad Pocket</a> by Fran Linde Blázquez and contributors. Nothing in these terms limits your rights
    under that licence. The licence covers the code, not the Offgrid name, logo and wordmark.</p>

  <h2>Content from others</h2>
  <p>What the app downloads (Wikipedia and the other Kiwix archives, OpenStreetMap maps and routing data, official alerts and
    registers) belongs to its authors and comes under their own licences, such as CC BY-SA and ODbL. The app’s Credits
    screen lists them. We don’t control those sources and are not responsible for their content.</p>

  <h2>Acceptable use</h2>
  <ul>
    <li>Do not attempt to disrupt, overload or exploit this site or the alerts server.</li>
    <li>Do not submit automated or false registrations to the alerts server.</li>
    <li>Do not impersonate Offgrid, or use its name to defame, harass or threaten any person or group.</li>
  </ul>

  <h2>Intellectual property</h2>
  <p>The Offgrid name, logo and wordmark belong to ${OPERATOR}. You may refer to the app by name and link to it. Using the name
    or logo for another app, or in a way that suggests we endorse something, needs written permission.</p>

  <h2>Disclaimers</h2>
  <p>The app and the site are provided as-is and as-available, without warranties of any kind, as the GPL also states. To the
    maximum extent permitted by law, ${OPERATOR} is not liable for any indirect, incidental, special, consequential, or
    punitive damages arising from use of the app or the site.</p>

  <h2>Governing law</h2>
  <p>These terms are governed by the laws of the Province of Ontario and the federal laws of Canada. Disputes will be resolved
    in the courts of Toronto, Ontario.</p>

  <h2>Contact</h2>
  <p>Questions about these terms: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>

  <p class="muted">These terms are our own writing. Before the app goes on sale, they are reviewed by a lawyer.</p>`,
  },

  copyright: {
    title: 'Copyright',
    description: 'How rights holders can report a copyright or trademark problem in Offgrid.',
    h1: 'Copyright &amp; trademarks.',
    updated: 'Last updated December 19, 2026',
    intro: `This page is for rights holders and anyone acting for them. To report a problem, email ${REPORT}.`,
    body: `
  <h2>What Offgrid is</h2>
  <p>Offgrid is an offline app for iPhone, iPad and Android. It has no accounts and no way for people to upload or share
    anything with each other: what someone saves in the app stays on their phone. What it shows comes from:</p>
  <ul>
    <li>archives listed in the app for download from Kiwix’s mirrors: Wikipedia, Wikivoyage, guides, books and courses;</li>
    <li>map and routing packs built from OpenStreetMap, which we publish on <a href="${GITHUB}">GitHub</a>;</li>
    <li>official alerts and health registers from public services;</li>
    <li>the emergency guide and the texts we write ourselves.</li>
  </ul>

  <h2>What to send</h2>
  <ul>
    <li>Your name, your email address, and the rights holder you act for.</li>
    <li>The work or trademark it is about. For a registered trademark, add the registration number and country.</li>
    <li>Where you saw it: the link to the page or store listing, or the screen in the app with the archive’s name, the device
      and the app version. A screenshot helps.</li>
    <li>A statement that you believe in good faith that the use is not authorized by the rights holder or the law, that your
      report is accurate, and that you are allowed to act for the rights holder.</li>
    <li>Your signature. Your typed full name is fine.</li>
  </ul>

  <h2>What we can do</h2>
  <ul>
    <li>Change or remove what we publish: the app, its store listings, this site, our map and routing packs, and the texts we
      write.</li>
    <li>Stop offering an archive in the app’s catalog. Changes inside the app reach people with the next update from the App
      Store or Google Play.</li>
  </ul>

  <h2>What we can’t do</h2>
  <ul>
    <li>Remove a file from Kiwix, Wikipedia or OpenStreetMap. We don’t run them; their own reporting processes can act on it.</li>
    <li>Erase a copy someone already downloaded to their phone.</li>
  </ul>

  <h2>Where to send it</h2>
  <p>Email ${REPORT}. For anything else, write to the same address.</p>`,
  },
};

function doc(slug, d) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${d.title} · Offgrid</title>
  <meta name="description" content="${attr(d.description)}">
  <link rel="canonical" href="${ORIGIN}/${slug}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon.png" sizes="48x48">
  <link rel="stylesheet" href="/${css('style.css')}">
</head>
<body>
<main>
  <header class="brand">
    <div><a href="/" class="wordmark">offgrid<b>.</b></a><div class="tag">${d.title}</div></div>
    <nav class="lang" aria-label="Help and legal">${DOC_NAV.map(([h, l]) => `<a href="${h}"${h === `/${slug}` ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
  </header>
  <h1>${d.h1}</h1>
  ${d.updated ? `<p class="muted">${d.updated}</p>\n  ` : ''}<p class="lead">${d.intro}</p>
${d.body}

  <footer>© 2026 ${OPERATOR} · <a href="/">Offgrid</a> · Based on <a href="${UPSTREAM}">Nomad Pocket</a>, © 2026 Fran Linde Blázquez and contributors · GPL‑3.0-or-later</footer>
</main>
</body>
</html>
`;
}

function sitemap() {
  const alt = Object.keys(COPY).map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN + pathOf(l)}"/>`).join('\n');
  const entry = (loc, withAlt) => `  <url>\n    <loc>${loc}</loc>\n${withAlt ? alt + '\n' : ''}  </url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.keys(COPY).map((l) => entry(ORIGIN + pathOf(l), true)).join('\n')}
${['privacy', 'help', 'terms', 'copyright'].map((p) => entry(`${ORIGIN}/${p}`, false)).join('\n')}
</urlset>
`;
}

const outputs = {
  ...Object.fromEntries(Object.keys(COPY).map((l) => [`${pathOf(l).slice(1)}index.html`, page(l)])),
  'help.html': doc('help', DOCS.help),
  'terms.html': doc('terms', DOCS.terms),
  'copyright.html': doc('copyright', DOCS.copyright),
  'sitemap.xml': sitemap(),
};
const check = process.argv.includes('--check');
let stale = 0;
for (const [rel, content] of Object.entries(outputs)) {
  const file = join(SITE, rel);
  if (check) {
    if (!existsSync(file) || readFileSync(file, 'utf8') !== content) {
      console.error(`stale: site/${rel}`);
      stale++;
    }
    continue;
  }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  console.log(`wrote site/${rel}`);
}
if (stale) {
  console.error('Run: node scripts/site/build.mjs');
  process.exit(1);
}
