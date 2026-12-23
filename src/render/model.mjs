// Loads every file in /content, drops hidden entries, sorts, and derives counts.
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

async function load(name) {
  return import(pathToFileURL(path.join(ROOT, 'content', name + '.mjs')).href);
}

const STATUS_RANK = { 'in-preparation': 0, 'under-review': 1, accepted: 2, preprint: 3, published: 4 };

export async function buildModel() {
  const [{ default: site }, { default: research }, about, pubsMod, { default: talks }, projMod, { default: experience }, { default: education }, honours, skillsMod, { default: service }] =
    await Promise.all([
      load('site'), load('research'), load('about'), load('publications'), load('talks'), load('projects'),
      load('experience'), load('education'), load('honours'), load('skills'), load('service'),
    ]);

  const visible = (arr) => arr.filter((x) => !x.hidden);
  const areaIds = new Set(research.map((r) => r.id));

  // ---- publications
  const publications = visible(pubsMod.default)
    .map((p, i) => ({ ...p, _i: i }))
    .sort((x, y) => y.year - x.year || STATUS_RANK[x.status] - STATUS_RANK[y.status] || x._i - y._i);

  // ---- projects
  const projects = visible(projMod.default);
  const pubIds = new Set(publications.map((p) => p.id));

  // ---- validation: fail the build early on typos instead of shipping a broken page
  const problems = [];
  const seen = new Set();
  const checkId = (kind, id) => {
    if (!id) problems.push(`${kind}: entry without id`);
    else if (seen.has(kind + id)) problems.push(`${kind}: duplicate id "${id}"`);
    seen.add(kind + id);
  };
  publications.forEach((p) => {
    checkId('publication', p.id);
    ['type', 'status', 'year', 'title', 'authors', 'venue'].forEach((f) => !p[f] && problems.push(`publication ${p.id}: missing "${f}"`));
    if (!pubsMod.STATUS_LABELS[p.status]) problems.push(`publication ${p.id}: unknown status "${p.status}"`);
    if (!pubsMod.TYPE_LABELS[p.type]) problems.push(`publication ${p.id}: unknown type "${p.type}"`);
    (p.topics || []).forEach((t) => !areaIds.has(t) && problems.push(`publication ${p.id}: unknown topic "${t}"`));
    if (p.doi && /^https?:/i.test(p.doi)) problems.push(`publication ${p.id}: doi must be bare (e.g. 10.1109/xxxx), not a URL`);
  });
  projects.forEach((p) => {
    checkId('project', p.id);
    ['title', 'phase', 'status', 'period', 'summary'].forEach((f) => !p[f] && problems.push(`project ${p.id}: missing "${f}"`));
    if (!projMod.PHASE_LABELS[p.phase]) problems.push(`project ${p.id}: unknown phase "${p.phase}"`);
    if (!projMod.STATUS_LABELS[p.status]) problems.push(`project ${p.id}: unknown status "${p.status}"`);
    (p.topics || []).forEach((t) => !areaIds.has(t) && problems.push(`project ${p.id}: unknown topic "${t}"`));
    (p.related || []).forEach((r) => !pubIds.has(r) && problems.push(`project ${p.id}: related publication "${r}" not found`));
    (p.figures || []).forEach((f) => {
      for (const file of [f.src, f.src.replace(/\.webp$/, '-thumb.webp')]) {
        if (!fs.existsSync(path.join(ROOT, 'public', file))) problems.push(`project ${p.id}: image missing: public/${file}`);
      }
    });
  });
  visible(talks).forEach((t) => t.paper && !pubIds.has(t.paper) && problems.push(`talk ${t.id}: paper "${t.paper}" not found`));
  visible(experience).forEach((e) => e.project && !projects.find((p) => p.id === e.project) && problems.push(`experience ${e.id}: project "${e.project}" not found`));
  if (!fs.existsSync(path.join(ROOT, 'public', site.cv.file))) problems.push(`CV file missing: public/${site.cv.file}`);
  if (!fs.existsSync(path.join(ROOT, 'public', site.photo.src))) problems.push(`photo missing: public/${site.photo.src}`);
  if (problems.length) {
    throw new Error('Content problems:\n  - ' + problems.join('\n  - '));
  }

  const counts = Object.fromEntries(
    research.map((r) => [
      r.id,
      {
        publications: publications.filter((p) => p.topics?.includes(r.id)).length,
        projects: projects.filter((p) => p.topics?.includes(r.id)).length,
      },
    ]),
  );

  const talksList = visible(talks).sort((a, b) => b.year - a.year);
  const firstAuthorAll = publications.length > 0 && publications.every((p) => p.authors[0] === site.me);

  let manifest = {};
  try {
    manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/assets/images/manifest.json'), 'utf8'));
  } catch {}

  return {
    site,
    research,
    bio: about.bio,
    news: [...about.news].sort((a, b) => b.date.localeCompare(a.date)),
    publications,
    pubStatusLabels: pubsMod.STATUS_LABELS,
    pubTypeLabels: pubsMod.TYPE_LABELS,
    talks: talksList,
    projects,
    projectPhaseLabels: projMod.PHASE_LABELS,
    projectStatusLabels: projMod.STATUS_LABELS,
    experience: visible(experience),
    education: visible(education),
    awards: visible(honours.awards),
    certificates: visible(honours.certificates),
    skills: visible(skillsMod.skills),
    languages: skillsMod.languages,
    service: visible(service),
    counts,
    firstAuthorAll,
    manifest,
  };
}
