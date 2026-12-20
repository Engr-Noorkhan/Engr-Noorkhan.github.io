// Page shell: <head>, header/nav, hero, "at a glance" strip, footer, lightbox, 404 page.
import { html, raw, join, a, md, icon, esc, plural } from './util.mjs';
import { SECTION_RENDERERS, SOCIALS } from './sections.mjs';

const NAV_LABELS = {
  about: 'About', research: 'Research', publications: 'Publications', projects: 'Projects',
  experience: 'Experience', education: 'Education', honours: 'Honours', skills: 'Skills', contact: 'Contact',
};

// A section is shown only if it has content.
const HAS_CONTENT = {
  about: (m) => m.bio.length || m.news.length,
  research: (m) => m.research.length,
  publications: (m) => m.publications.length || m.talks.length,
  projects: (m) => m.projects.length,
  experience: (m) => m.experience.length || m.service.length,
  education: (m) => m.education.length,
  honours: (m) => m.awards.length || m.certificates.length,
  skills: (m) => m.skills.length,
  contact: () => true,
};

/** Frequency-nadir curve: the hero's only decoration (a nod to frequency-stability research). */
function frequencyCurve() {
  const W = 1200, H = 130, nominal = 34, event = 400, K = 40;
  const pts = [];
  for (let x = 0; x <= W; x += 4) {
    let y = nominal;
    if (x > event) {
      const t = x - event;
      y = nominal + K * (1 - Math.exp(-0.03 * t)) + 0.9 * K * Math.exp(-0.012 * t) * Math.sin(0.055 * t);
    }
    pts.push([x, +y.toFixed(1)]);
  }
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const nadir = pts.reduce((b, p) => (p[1] > b[1] ? p : b), pts[0]);
  return raw(`
<svg class="freq" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <line class="freq__nominal" x1="0" y1="${nominal}" x2="${W}" y2="${nominal}"/>
  <path class="freq__trace" d="${d}" pathLength="1"/>
  <line class="freq__tick" x1="${nadir[0]}" y1="${nadir[1] + 6}" x2="${nadir[0]}" y2="${nadir[1] + 20}"/>
  <text class="freq__label" x="${nadir[0] + 8}" y="${nadir[1] + 22}">nadir</text>
  <text class="freq__label freq__label--edge" x="${W - 24}" y="${nominal - 10}" text-anchor="end">nominal frequency</text>
  <text class="freq__label freq__label--edge" x="${W - 230}" y="${nominal + K + 26}">settling</text>
</svg>`);
}

function socialList(m, cls = 'social') {
  const { links, cv } = m.site;
  const items = SOCIALS.filter((s) => links[s.key]).map(
    (s) => html`<li><a href="${links[s.key]}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" title="${s.label}">${icon(s.icon)}<span class="social__text">${s.label}</span></a></li>`,
  );
  if (links.email) items.push(html`<li><a href="mailto:${links.email}" aria-label="Email" title="Email">${icon('mail')}<span class="social__text">Email</span></a></li>`);
  return html`<ul class="${cls}">${items}</ul>`;
}

function header(m, navIds) {
  const { site } = m;
  return html`
<header class="site-header" id="top-bar">
  <div class="container site-header__inner">
    <a class="brand" href="#top" aria-label="${site.name}, back to top">
      <svg class="brand__mark" viewBox="0 0 28 20" aria-hidden="true" focusable="false"><path d="M1 10h5l2.5-7 4 14 3-10 2 3h9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span class="brand__name">${site.name}</span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu">${icon('menu', 'nav-toggle__open')}${icon('close', 'nav-toggle__close')}</button>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      <ul>${navIds.map((id) => html`<li><a href="#${id}" data-nav="${id}">${NAV_LABELS[id]}</a></li>`)}</ul>
      <a class="btn btn--small btn--nav" href="${site.cv.file}" download>${icon('download')}<span>CV</span></a>
    </nav>
  </div>
</header>`;
}

function glance(m) {
  const nPub = m.publications.length;
  const published = m.publications.filter((p) => p.status === 'published').length;
  const other = nPub - published;
  const cur = m.experience.find((e) => e.current);
  const msc = m.education.find((e) => e.gpa);
  const items = [];
  if (cur) items.push({ big: 'Industrial PhD', small: `${cur.org} · since ${cur.period.split(' – ')[0]}` });
  if (nPub) items.push({ big: String(nPub), small: `${m.firstAuthorAll ? 'first-author ' : ''}${nPub === 1 ? 'publication' : 'publications'}: ${published} published${other ? `, ${other} under review` : ''}`, href: '#publications' });
  if (m.talks.length) items.push({ big: String(m.talks.length), small: `conference ${m.talks.length === 1 ? 'presentation' : 'presentations'}`, href: '#talks' });
  if (msc) items.push({ big: msc.gpa.replace(/\s/g, ''), small: `MSc GPA, ${msc.institution.replace(/ \(.*\)/, '').replace('Skolkovo Institute of Science and Technology', 'Skoltech')}${msc.qualifier ? ' · ' + msc.qualifier : ''}`, href: '#education' });
  if (!items.length) return '';
  return html`
<section class="glance" aria-label="At a glance">
  <ul class="container glance__list">${items.map((i) => html`<li>${i.href ? raw(`<a class="glance__item" href="${esc(i.href)}">`) : raw('<div class="glance__item">')}<span class="glance__big">${i.big}</span><span class="glance__small">${i.small}</span>${raw(i.href ? '</a>' : '</div>')}</li>`)}</ul>
</section>`;
}

function hero(m) {
  const { site } = m;
  return html`
<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="hero__bg" aria-hidden="true"></div>
  <div class="container hero__grid">
    <div class="hero__text">
      <p class="eyebrow hero__eyebrow">${site.role} <span aria-hidden="true">·</span> Cyber-Physical Energy Systems</p>
      <h1 id="hero-title">${site.name}</h1>
      <p class="hero__tagline">${site.tagline}</p>
      <div class="hero__intro">${site.intro.map((p) => html`<p>${md(p)}</p>`)}</div>
      <ul class="chips" aria-label="Research interests">${site.heroInterests.map((c) => html`<li>${c}</li>`)}</ul>
      <div class="hero__cta">
        <a class="btn btn--primary" href="${site.cv.file}" download>${icon('download')}<span>${site.cv.label}</span></a>
        <a class="btn btn--secondary" href="#publications">View publications</a>
      </div>
      ${socialList(m)}
    </div>
    <figure class="hero__photo">
      <div class="hero__frame"><img src="${site.photo.src}" width="${site.photo.width}" height="${site.photo.height}" alt="${site.photo.alt}" fetchpriority="high"></div>
      <figcaption>${join(site.affiliations.map((x) => a(x.url, x.label)), html`<span aria-hidden="true"> × </span>`)}</figcaption>
    </figure>
  </div>
  ${frequencyCurve()}
</section>`;
}

function footer(m, buildDate) {
  const { site } = m;
  const year = buildDate.getUTCFullYear();
  const upd = buildDate.toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return html`
<footer class="site-footer">
  <div class="container site-footer__inner">
    <p>© ${year} ${site.name}. Content last built ${upd}.</p>
    <p><a href="#top">Back to top</a></p>
  </div>
</footer>
<button class="to-top" type="button" aria-label="Back to top" hidden>${icon('up')}</button>
<dialog class="lightbox" id="lightbox" aria-label="Figure viewer">
  <div class="lightbox__inner">
    <button class="lightbox__btn lightbox__close" type="button" data-lb-close aria-label="Close">${icon('close')}</button>
    <button class="lightbox__btn lightbox__nav lightbox__prev" type="button" data-lb-prev aria-label="Previous figure">${icon('chevron')}</button>
    <button class="lightbox__btn lightbox__nav lightbox__next" type="button" data-lb-next aria-label="Next figure">${icon('chevron')}</button>
    <figure><img alt=""><figcaption></figcaption></figure>
  </div>
</dialog>`;
}

function jsonLd(m, siteUrl) {
  const { site } = m;
  const sameAs = SOCIALS.map((s) => site.links[s.key]).filter(Boolean);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: siteUrl + '/',
    image: `${siteUrl}/${site.photo.src}`,
    jobTitle: site.role,
    description: site.description,
    worksFor: { '@type': 'Organization', name: 'SingularLogic S.A.' },
    affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Oldenburg' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Skolkovo Institute of Science and Technology (Skoltech)' },
      { '@type': 'CollegeOrUniversity', name: 'Sukkur IBA University' },
    ],
    knowsAbout: m.research.map((r) => r.title),
    sameAs,
  };
  return raw(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
}

function head(m, { siteUrl, assetVersion, title, canonical, base = '', noindex = false }) {
  const { site } = m;
  const og = `${siteUrl}/assets/images/og-image.png`;
  return html`
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${base ? raw(`<base href="${esc(base)}">`) : ''}
<meta name="description" content="${site.description}">
<meta name="author" content="${site.name}">
${noindex ? raw('<meta name="robots" content="noindex">') : ''}
<meta name="theme-color" content="#102A43">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${site.title}">
<meta property="og:description" content="${site.description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${site.name}, ${site.role}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${site.title}">
<meta name="twitter:description" content="${site.description}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preload" href="assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/source-serif-4-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/site.css?v=${assetVersion}">
<script>document.documentElement.classList.replace('no-js','js')</script>`;
}

export function renderIndex(m, ctx) {
  const navIds = m.site.sections.filter((id) => SECTION_RENDERERS[id] && HAS_CONTENT[id](m));
  m._num = {};
  navIds.forEach((id, i) => (m._num[id] = String(i + 1).padStart(2, '0')));
  const sections = navIds.map((id) => SECTION_RENDERERS[id](m));
  const canonical = ctx.siteUrl + '/';
  return html`<!doctype html>
<html lang="en" class="no-js">
<head>${head(m, { ...ctx, title: m.site.title, canonical })}
${jsonLd(m, ctx.siteUrl)}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${header(m, navIds)}
<main id="main">
${hero(m)}
${glance(m)}
${sections}
</main>
${footer(m, ctx.buildDate)}
<script src="assets/site.js?v=${ctx.assetVersion}" defer></script>
</body>
</html>
`;
}

export function render404(m, ctx) {
  const { site } = m;
  return html`<!doctype html>
<html lang="en" class="no-js">
<head>${head(m, { ...ctx, title: `Page not found | ${site.name}`, canonical: ctx.siteUrl + '/', base: ctx.basePath, noindex: true })}</head>
<body class="page-404">
<main id="main" class="nf">
  <div class="container nf__inner">
    <svg class="brand__mark nf__mark" viewBox="0 0 28 20" aria-hidden="true" focusable="false"><path d="M1 10h5l2.5-7 4 14 3-10 2 3h9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <p class="eyebrow">404</p>
    <h1>This page could not be found.</h1>
    <p class="lead">The address may be mistyped, or the page may have moved. The sections below are on the home page.</p>
    <p class="nf__links">
      <a class="btn btn--primary" href="./">Go to the home page</a>
      <a class="btn btn--secondary" href="./#publications">Publications</a>
      <a class="btn btn--secondary" href="${site.cv.file}" download>Download CV</a>
    </p>
  </div>
</main>
</body>
</html>
`;
}
