// One render function per section. Each receives the model from model.mjs and returns an html`` fragment,
// or '' when the section has nothing to show (so empty sections disappear automatically).
import { html, raw, join, a, md, icon, fmtMonth, plural, esc, isExternal } from './util.mjs';
import { bibtexFor } from './bibtex.mjs';

// ----------------------------------------------------------------------------- shared pieces

function sectionShell(id, num, eyebrow, title, lede, body, extraClass = '') {
  return html`
  <section class="section${extraClass ? ' ' + extraClass : ''}" id="${id}" aria-labelledby="${id}-title">
    <div class="container section__grid">
      <header class="section__head">
        <p class="eyebrow"><span class="eyebrow__num">${num}</span>${eyebrow}</p>
        <h2 id="${id}-title">${title}</h2>
        ${lede ? html`<p class="section__lede">${md(lede)}</p>` : ''}
      </header>
      <div class="section__body">${body}</div>
    </div>
  </section>`;
}

const badge = (text, kind = 'neutral') => html`<span class="badge badge--${kind}">${text}</span>`;
const subhead = (text, id) => html`<h3 class="subhead"${id ? raw(` id="${id}"`) : ''}>${text}</h3>`;

const linkItem = (l, ic = 'external') =>
  html`<li><a class="link-pill" href="${l.url}"${raw(isExternal(l.url) ? ' target="_blank" rel="noopener noreferrer"' : '')}>${l.label}${icon(ic)}</a></li>`;

// ----------------------------------------------------------------------------- about

export function about(m) {
  const visibleN = m.site.newsVisible ?? 4;
  const first = m.news.slice(0, visibleN);
  const rest = m.news.slice(visibleN);
  const item = (n) => html`
    <li class="news__item">
      <time class="news__date" datetime="${n.date}">${fmtMonth(n.date)}</time>
      <p class="news__text">${md(n.text)}${n.link ? html` <a class="news__link" href="${n.link.url}">${n.link.label}</a>` : ''}</p>
    </li>`;
  const body = html`
    <div class="prose">${m.bio.map((p) => html`<p>${md(p)}</p>`)}</div>
    ${m.news.length
      ? html`<div class="news">
      ${subhead('Recent updates')}
      <ol class="news__list">${first.map(item)}</ol>
      ${rest.length
        ? html`<details class="news__more"><summary><span>Show earlier updates (${rest.length})</span>${icon('chevron')}</summary><ol class="news__list">${rest.map(item)}</ol></details>`
        : ''}
    </div>`
      : ''}`;
  return sectionShell('about', m._num.about, 'About', 'About me', '', body);
}

// ----------------------------------------------------------------------------- research

export function research(m) {
  if (!m.research.length) return '';
  const card = (r) => {
    const c = m.counts[r.id];
    const links = [
      c.publications ? html`<a href="#publications" data-filter-link="publications" data-key="topic" data-value="${r.id}">${plural(c.publications, 'publication')}</a>` : '',
      c.projects ? html`<a href="#projects" data-filter-link="projects" data-key="topic" data-value="${r.id}">${plural(c.projects, 'project')}</a>` : '',
    ].filter(Boolean);
    return html`
      <li class="area${r.current ? ' area--current' : ''}">
        <span class="area__icon">${icon(r.icon)}</span>
        <h4 class="area__title">${r.title}</h4>
        <p class="area__text">${r.text}</p>
        ${links.length ? html`<p class="area__links">${join(links, html`<span class="dot" aria-hidden="true">·</span>`)}</p>` : html`<p class="area__links area__links--empty">${r.current ? 'Work in progress' : ''}</p>`}
      </li>`;
  };
  const cur = m.research.filter((r) => r.current);
  const prev = m.research.filter((r) => !r.current);
  const body = html`
    ${cur.length ? html`${subhead(html`Doctoral focus ${badge('Current', 'current')}`)}<ul class="areas">${cur.map(card)}</ul>` : ''}
    ${prev.length ? html`${subhead('Foundations: MSc and earlier research')}<ul class="areas">${prev.map(card)}</ul>` : ''}`;
  return sectionShell('research', m._num.research, 'Research', 'Research focus', 'What I work on now, and the work that led to it.', body, 'section--tint');
}

// ----------------------------------------------------------------------------- publications

function authorsLine(p, me) {
  const names = p.authors.map((n) => (n === me ? html`<strong class="me">${n}</strong>` : n));
  return html`${join(names, ', ')}${p.etAl ? ' et al.' : ''}`;
}

function venueLine(p) {
  const bits = [html`<em>${p.venue}</em>`];
  if (p.location) bits.push(p.location);
  if (p.volume) bits.push(`vol. ${p.volume}`);
  if (p.pages) bits.push(`pp. ${p.pages}`);
  const tail = p.status === 'published' ? `${p.year}` : p.note || '';
  if (tail) bits.push(tail);
  return html`${join(bits, ', ')}.`;
}

function publicationItem(p, m) {
  const href = p.doi ? `https://doi.org/${p.doi}` : p.url || '';
  const title = href ? a(href, p.title) : p.title;
  const bib = bibtexFor(p);
  const links = [];
  if (p.doi) links.push({ label: 'DOI', url: `https://doi.org/${p.doi}` });
  else if (p.url) links.push({ label: 'Link', url: p.url });
  (p.links || []).forEach((l) => links.push(l));
  const search = [p.title, p.authors.join(' '), p.venue, p.year, p.doi || ''].join(' ').toLowerCase();
  return html`
  <li class="pub reveal" id="pub-${p.id}" data-status="${p.status}" data-type="${p.type}" data-year="${p.year}" data-topic="${(p.topics || []).join(' ')}" data-search="${search}">
    <div class="pub__year">${p.year}</div>
    <div class="pub__main">
      <p class="pub__badges">${badge(m.pubStatusLabels[p.status], p.status)}${badge(m.pubTypeLabels[p.type], 'outline')}</p>
      <h4 class="pub__title">${title}</h4>
      <p class="pub__authors">${authorsLine(p, m.site.me)}</p>
      <p class="pub__venue">${venueLine(p)}</p>
      ${p.doi ? html`<p class="pub__doi">DOI: <span>${p.doi}</span></p>` : ''}
      ${links.length || bib
        ? html`<ul class="pub__links">${links.map((l) => linkItem(l))}${bib ? html`<li><button class="link-pill link-pill--btn" type="button" data-bib-toggle aria-expanded="false">BibTeX${icon('quote')}</button></li>` : ''}</ul>`
        : ''}
      ${bib
        ? html`<div class="bib" hidden><pre><code>${bib}</code></pre><button class="btn btn--small btn--ghost" type="button" data-copy-text="${bib}">${icon('copy')}<span>Copy BibTeX</span></button></div>`
        : ''}
    </div>
  </li>`;
}

function filterGroup(key, label, entries) {
  // entries: [[value, label], ...]
  if (entries.length < 2) return '';
  return html`
  <div class="filter" data-filter-group="${key}" role="group" aria-label="${label}">
    <span class="filter__label">${label}</span>
    <div class="filter__chips">
      <button type="button" class="chip is-active" data-value="" aria-pressed="true">All</button>
      ${entries.map(([v, l]) => html`<button type="button" class="chip" data-value="${v}" aria-pressed="false">${l}</button>`)}
    </div>
  </div>`;
}

function filterSelect(key, label, entries, allLabel) {
  if (entries.length < 2) return '';
  return html`
  <select class="filter-select" data-filter-select="${key}" aria-label="${label}">
    <option value="">${allLabel}</option>
    ${entries.map(([v, l]) => html`<option value="${v}">${l}</option>`)}
  </select>`;
}

export function publications(m) {
  if (!m.publications.length && !m.talks.length) return '';
  const statuses = [...new Set(m.publications.map((p) => p.status))].map((s) => [s, m.pubStatusLabels[s]]);
  const types = [...new Set(m.publications.map((p) => p.type))].map((t) => [t, m.pubTypeLabels[t]]);
  const years = [...new Set(m.publications.map((p) => p.year))].sort((x, y) => y - x).map((y) => [String(y), String(y)]);
  const topics = m.research.filter((r) => m.counts[r.id].publications > 0).map((r) => [r.id, r.title]);

  const talk = (t) => html`
    <li class="talk reveal">
      <div class="talk__year">${t.year}</div>
      <div class="talk__main">
        <h4 class="talk__title">${t.title}</h4>
        <p class="talk__event">${t.eventUrl ? a(t.eventUrl, t.event) : t.event}${t.location ? `, ${t.location}` : ''}</p>
        <p class="talk__meta">${badge(t.kind || 'Presentation', 'outline')}${t.slides ? html` <a class="inline-link" href="${t.slides}" target="_blank" rel="noopener noreferrer">Slides</a>` : ''}${t.paper ? html` <a class="inline-link" href="#pub-${t.paper}">Related paper</a>` : ''}</p>
      </div>
    </li>`;

  const nPub = m.publications.length;
  const body = html`
    ${nPub
      ? html`
    <div class="filters" data-filter-scope="publications" data-item-selector=".pub" data-noun="publication">
      <div class="filters__row">
        <label class="search"><span class="visually-hidden">Search publications</span>${icon('search')}<input type="search" placeholder="Search title, author, venue" data-filter-search autocomplete="off"></label>
        ${filterSelect('year', 'Filter by year', years, 'All years')}${filterSelect('topic', 'Filter by topic', topics, 'All topics')}
      </div>
      <div class="filters__row">${filterGroup('status', 'Status', statuses)}${filterGroup('type', 'Type', types)}</div>
      <p class="filters__status" aria-live="polite"><span data-filter-count>${plural(nPub, 'publication')}</span> <button type="button" class="inline-link" data-filter-reset hidden>Clear filters</button></p>
    </div>
    <ol class="pubs" data-filter-items="publications">${m.publications.map((p) => publicationItem(p, m))}</ol>
    <p class="empty" data-filter-empty hidden>No publications match these filters.</p>`
      : ''}
    ${m.talks.length ? html`${subhead('Conference presentations', 'talks')}<ol class="talks">${m.talks.map(talk)}</ol>` : ''}`;

  const counts = {};
  m.publications.forEach((p) => (counts[p.status] = (counts[p.status] || 0) + 1));
  const order = ['published', 'accepted', 'under-review', 'preprint', 'in-preparation'];
  const statusSummary = order.filter((s) => counts[s]).map((s) => `${counts[s]} ${m.pubStatusLabels[s].toLowerCase()}`).join(', ');
  const ledeParts = [];
  if (nPub) ledeParts.push(m.firstAuthorAll ? 'All first-author contributions.' : 'Selected publications.');
  if (nPub) ledeParts.push(`${statusSummary[0].toUpperCase()}${statusSummary.slice(1)}.`);
  return sectionShell('publications', m._num.publications, 'Publications', 'Publications', ledeParts.join(' '), body);
}

// ----------------------------------------------------------------------------- projects

function projectCard(p, m) {
  const figs = p.figures || [];
  const gallery = `g-${p.id}`;
  const thumb = (f) => f.src.replace(/\.webp$/, '-thumb.webp');
  const size = (src) => m.manifest[src] || {};
  const lbBtn = (f, cls, inner) =>
    html`<button type="button" class="${cls}" data-lightbox data-gallery="${gallery}" data-full="${f.src}" data-alt="${f.alt}" data-caption="${f.caption || ''}" aria-label="Enlarge figure: ${f.alt}">${inner}</button>`;
  const img = (f) => {
    const s = size(thumb(f));
    return html`<img src="${thumb(f)}" alt="${f.alt}" loading="lazy" decoding="async"${raw(s.w ? ` width="${s.w}" height="${s.h}"` : '')}>`;
  };
  const media = figs.length
    ? html`<div class="project__media">${lbBtn(figs[0], 'project__thumb', html`${img(figs[0])}<span class="project__zoom">${icon('search')}<span>${figs.length > 1 ? `${figs.length} figures` : 'Enlarge'}</span></span>`)}</div>`
    : '';
  const related = (p.related || []).map((id) => m.publications.find((x) => x.id === id)).filter(Boolean);
  const links = p.links || [];
  const detailBits = html`
    ${p.objectives?.length ? html`<h5>Technical objectives</h5><ul class="bullets">${p.objectives.map((o) => html`<li>${md(o)}</li>`)}</ul>` : ''}
    ${p.contribution ? html`<h5>My contribution</h5><p>${md(p.contribution)}</p>` : ''}
    ${p.outcome ? html`<h5>Outcome</h5><p>${md(p.outcome)}</p>` : ''}
    ${p.notes ? html`<p class="note">${md(p.notes)}</p>` : ''}
    ${figs.length > 1 ? html`<h5>Figures</h5><ul class="gallery">${figs.map((f) => html`<li>${lbBtn(f, 'gallery__item', img(f))}<span class="gallery__cap">${f.caption || ''}</span></li>`)}</ul>` : ''}
    ${related.length ? html`<h5>Related publication</h5><ul class="bullets">${related.map((r) => html`<li><a href="#pub-${r.id}">${r.title}</a></li>`)}</ul>` : ''}`;
  const hasDetails = p.objectives?.length || p.contribution || p.outcome || p.notes || figs.length > 1 || related.length;
  return html`
  <li class="project${figs.length ? '' : ' project--text'}${p.featured ? ' project--featured' : ''} reveal" id="project-${p.id}" data-phase="${p.phase}" data-topic="${(p.topics || []).join(' ')}" data-search="${[p.title, p.summary, (p.tools || []).join(' '), p.org || ''].join(' ').toLowerCase()}">
    ${media}
    <div class="project__body">
      <p class="project__badges">${badge(m.projectPhaseLabels[p.phase], p.phase === 'phd' ? 'current' : 'outline')}${badge(m.projectStatusLabels[p.status], p.status === 'ongoing' ? 'ongoing' : p.status === 'under-review' ? 'under-review' : 'published')}</p>
      <h4 class="project__title">${p.title}</h4>
      <p class="project__meta">${p.period}${p.org ? ` · ${p.org}` : ''}</p>
      <p class="project__summary">${md(p.summary)}</p>
      ${p.tools?.length ? html`<ul class="tags" aria-label="Tools and technologies">${p.tools.map((t) => html`<li>${t}</li>`)}</ul>` : ''}
      ${hasDetails ? html`<details class="more"${p.featured ? ' open' : ''}><summary><span>Objectives, contribution &amp; results</span>${icon('chevron')}</summary><div class="more__body">${detailBits}</div></details>` : ''}
      ${links.length ? html`<ul class="pub__links project__links">${links.map((l) => linkItem(l))}</ul>` : ''}
    </div>
  </li>`;
}

export function projects(m) {
  if (!m.projects.length) return '';
  const phases = [...new Set(m.projects.map((p) => p.phase))].map((ph) => [ph, m.projectPhaseLabels[ph]]);
  const topics = m.research.filter((r) => m.counts[r.id].projects > 0).map((r) => [r.id, r.title]);
  const body = html`
    <div class="filters" data-filter-scope="projects" data-item-selector=".project" data-noun="project">
      <div class="filters__row">${filterGroup('phase', 'Show', phases)}${filterSelect('topic', 'Filter by topic', topics, 'All topics')}</div>
      <p class="filters__status" aria-live="polite"><span data-filter-count>${plural(m.projects.length, 'project')}</span> <button type="button" class="inline-link" data-filter-reset hidden>Clear filters</button></p>
    </div>
    <ol class="projects" data-filter-items="projects">${m.projects.map((p) => projectCard(p, m))}</ol>
    <p class="empty" data-filter-empty hidden>No projects match these filters.</p>`;
  return sectionShell('projects', m._num.projects, 'Projects', 'Research projects', 'From current doctoral work to earlier MSc and industry projects. Ongoing and unpublished work is labelled as such.', body, 'section--tint');
}

// ----------------------------------------------------------------------------- experience

export function experience(m) {
  if (!m.experience.length && !m.service.length) return '';
  const item = (e) => {
    const proj = e.project ? m.projects.find((p) => p.id === e.project) : null;
    return html`
    <li class="tl__item${e.current ? ' is-current' : ''} reveal">
      <div class="tl__when"><span>${e.period}</span>${e.current ? badge('Current', 'current') : ''}</div>
      <div class="tl__what">
        <p class="tl__kind">${badge(e.kind, 'outline')}</p>
        <h4 class="tl__role">${e.role}</h4>
        <p class="tl__org">${e.orgUrl ? a(e.orgUrl, e.org) : e.org}${e.location ? html`<span class="tl__loc">${e.location}</span>` : ''}</p>
        ${e.bullets?.length ? html`<ul class="bullets">${e.bullets.map((b) => html`<li>${md(b)}</li>`)}</ul>` : ''}
        ${e.certificate || proj ? html`<ul class="pub__links">${e.certificate ? linkItem({ label: 'Certificate', url: e.certificate }) : ''}${proj ? html`<li><a class="link-pill" href="#project-${proj.id}" data-filter-reveal="projects">See project${icon('arrowright')}</a></li>` : ''}</ul>` : ''}
      </div>
    </li>`;
  };
  const svc = (s) => html`
    <li class="svc reveal">
      <span class="svc__role">${s.role}</span>
      <span class="svc__org">${s.orgUrl ? a(s.orgUrl, s.org) : s.org}</span>
      <span class="svc__when">${s.period}</span>
    </li>`;
  const body = html`
    ${m.experience.length ? html`<ol class="tl">${m.experience.map(item)}</ol>` : ''}
    ${m.service.length ? html`${subhead('Leadership & service')}<ul class="svcs">${m.service.map(svc)}</ul>` : ''}`;
  return sectionShell('experience', m._num.experience, 'Experience', 'Experience', 'Industrial research, research visits and internships, newest first.', body);
}

// ----------------------------------------------------------------------------- education

export function education(m) {
  if (!m.education.length) return '';
  const item = (e) => {
    const rows = [];
    if (e.gpa) rows.push(['GPA', e.gpa]);
    if (e.host) rows.push(['Host company', e.host]);
    if (e.focus) rows.push(['Area of work', e.focus]);
    if (e.thesis) rows.push(['Thesis', e.thesis]);
    if (e.supervisors?.length) rows.push([e.supervisors.length > 1 ? 'Supervisors' : 'Supervisor', join(e.supervisors.map((s) => (s.url ? a(s.url, s.name) : s.name)), ', ')]);
    return html`
    <li class="tl__item${e.current ? ' is-current' : ''} reveal">
      <div class="tl__when"><span>${e.period}</span>${e.current ? badge('Current', 'current') : ''}</div>
      <div class="tl__what">
        <h4 class="tl__role">${e.degree}${e.qualifier ? html` <span class="tl__qual">${e.qualifierUrl ? a(e.qualifierUrl, e.qualifier) : e.qualifier}</span>` : ''}</h4>
        <p class="tl__org">${e.institutionUrl ? a(e.institutionUrl, e.institution) : e.institution}${e.location ? html`<span class="tl__loc">${e.location}</span>` : ''}</p>
        ${rows.length ? html`<dl class="facts">${rows.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>` : ''}
        ${e.distinctions?.length ? html`<ul class="bullets bullets--award">${e.distinctions.map((d) => html`<li>${d}</li>`)}</ul>` : ''}
      </div>
    </li>`;
  };
  return sectionShell('education', m._num.education, 'Education', 'Education', '', html`<ol class="tl">${m.education.map(item)}</ol>`, 'section--tint');
}

// ----------------------------------------------------------------------------- honours & certificates

export function honours(m) {
  if (!m.awards.length && !m.certificates.length) return '';
  const featured = m.awards.filter((x) => x.featured);
  const others = m.awards.filter((x) => !x.featured);
  const feat = (x) => html`
    <li class="award reveal">
      <span class="award__icon">${icon(x.icon || 'award')}</span>
      <h4 class="award__title">${x.title}</h4>
      <p class="award__by">${x.by} · ${x.year}</p>
      ${x.detail ? html`<p class="award__detail">${x.detail}</p>` : ''}
    </li>`;
  const row = (x) => html`<li class="row reveal"><span class="row__main">${x.title}</span><span class="row__by">${x.by}</span><span class="row__year">${x.year}</span></li>`;
  const cert = (c) => html`
    <li class="row reveal">
      <span class="row__main">${c.title}</span><span class="row__by">${c.issuer}</span><span class="row__year">${c.year}</span>
      <a class="row__link" href="${c.url}" target="_blank" rel="noopener noreferrer">View${icon('external')}</a>
    </li>`;
  const body = html`
    ${featured.length ? html`<ul class="awards">${featured.map(feat)}</ul>` : ''}
    ${others.length ? html`<ul class="rows">${others.map(row)}</ul>` : ''}
    ${m.certificates.length ? html`${subhead('Certificates and diplomas')}<ul class="rows rows--links">${m.certificates.map(cert)}</ul>` : ''}`;
  return sectionShell('honours', m._num.honours, 'Honours', 'Honours & certificates', 'Awards, scholarships and documents that can be viewed online.', body);
}

// ----------------------------------------------------------------------------- skills

export function skills(m) {
  if (!m.skills.length) return '';
  const body = html`
    <div class="skillgrid">${m.skills.map((g) => html`
      <div class="skillgroup reveal">
        <h4>${g.group}</h4>
        <ul class="tags">${g.items.map((i) => html`<li>${i}</li>`)}</ul>
      </div>`)}</div>
    ${m.languages?.length ? html`${subhead('Languages')}<ul class="langs">${m.languages.map((l) => html`<li><strong>${l.name}</strong> <span>${l.level}</span></li>`)}</ul>` : ''}`;
  return sectionShell('skills', m._num.skills, 'Skills', 'Technical skills', 'Tools and methods I use in research, grouped by purpose.', body, 'section--tint');
}

// ----------------------------------------------------------------------------- contact

export const SOCIALS = [
  { key: 'scholar', label: 'Google Scholar', icon: 'scholar' },
  { key: 'linkedin', label: 'LinkedIn', icon: 'linkedin' },
  { key: 'github', label: 'GitHub', icon: 'github' },
  { key: 'orcid', label: 'ORCID', icon: 'orcid' },
  { key: 'researchgate', label: 'ResearchGate', icon: 'researchgate' },
];

export function contact(m) {
  const { links, contact: c, cv } = m.site;
  const socials = SOCIALS.filter((s) => links[s.key]);
  const body = html`
    <p class="lead">${md(c.intro)}</p>
    ${links.email
      ? html`<div class="contact__mail">
      <a class="contact__email" href="mailto:${links.email}">${icon('mail')}<span>${links.email}</span></a>
      <button type="button" class="btn btn--small btn--ghost" data-copy-text="${links.email}">${icon('copy')}<span>Copy address</span></button>
    </div>`
      : ''}
    <ul class="contact__links">
      ${socials.map((s) => html`<li><a href="${links[s.key]}" target="_blank" rel="noopener noreferrer">${icon(s.icon)}<span>${s.label}</span>${icon('external', 'icon--ext')}</a></li>`)}
      <li><a href="${cv.file}" download>${icon('pdf')}<span>Curriculum vitae (PDF)</span>${icon('download', 'icon--ext')}</a></li>
    </ul>
    <p class="contact__note">CV last updated ${cv.updated}.</p>`;
  return sectionShell('contact', m._num.contact, 'Contact', 'Get in touch', '', body);
}

export const SECTION_RENDERERS = { about, research, publications, projects, experience, education, honours, skills, contact };
