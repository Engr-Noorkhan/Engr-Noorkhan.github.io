# Noor Khan: academic website

A fast, accessible, single-page academic website for GitHub Pages. It is built to **grow with your PhD**: you add
publications, projects, talks, news and experience by editing small data files in `content/`. Nothing in the design has to
change, and filters, year lists, counts and section numbering update themselves.

- Plain HTML + CSS + a little vanilla JavaScript in the output. No framework, no runtime dependencies, no tracking.
- A tiny Node build script (`scripts/build.mjs`) turns `content/*.mjs` into `dist/`. Node 18 or newer, nothing to `npm install`.
- Works as a **user site** (`https://<user>.github.io/`) and as a **project site** (`https://<user>.github.io/<repo>/`).
  Every local URL is relative, so the same build works under any sub-path.
- Responsive, keyboard-accessible, respects "reduced motion", prints cleanly, and stays readable with JavaScript disabled.

---

## 1. Quick start

```bash
# 1. Preview locally (builds, serves, rebuilds and reloads on every edit)
npm run dev                  # → http://localhost:4173/

# 2. Production build into dist/
npm run build

# 3. Verify links, images, DOIs, CV and meta tags
npm run check                # builds, then checks
npm run check:external       # also requests every external URL (needs normal internet access)
```

To rehearse a project-repo deployment locally:

```bash
BASE_PATH=/my-repo/ SITE_URL=https://username.github.io/my-repo npm run dev
# → http://localhost:4173/my-repo/
```

(Windows PowerShell: `$env:BASE_PATH="/my-repo/"; npm run dev`.)

---

## 2. Publish on GitHub Pages

**Option A: user site (recommended for a personal site)**

1. Create a repository named exactly `<your-username>.github.io` (for example `Engr-Noorkhan.github.io`).
   If an older site already lives there, either replace its contents with this project or create a new branch and
   open a pull request; the old site's files are not needed.
2. Push this folder to the repository's `main` branch:

   ```bash
   git init
   git add .
   git commit -m "New academic website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: "GitHub Actions"**.
4. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`. The site appears at
   `https://<your-username>.github.io/` after the first run (Actions tab → "Deploy to GitHub Pages").

**Option B: project site** (any other repository name, e.g. `phd-website`)

Same steps. The site is served at `https://<your-username>.github.io/phd-website/`. The workflow asks GitHub for the
base path automatically (`actions/configure-pages`), so nothing needs to be changed.

**Custom domain:** add the domain under Settings → Pages. The workflow picks up the custom domain automatically for
canonical URLs and social previews; also set `siteUrl` in `content/site.mjs` so local builds agree.

The workflow also runs `scripts/check.mjs`, so a broken internal link, missing image or missing DOI link stops
the deployment instead of going live.

---

## 3. Keeping the site up to date (the 3–4 year plan)

All content is in `content/`. Each file starts with a comment that lists its fields and a template to copy.
**Add new items at the top of the list**; dates and years sort themselves.
`npm run dev` reloads the page on save, and `npm run build` refuses to build if you make a mistake (unknown topic or
status, duplicate id, missing image, bad cross-reference), with a message saying exactly what to fix.

| What you want to add | Edit | Notes |
|---|---|---|
| A new paper (conference, journal, preprint, thesis) | `content/publications.mjs` | Copy the template at the top of the file. Set `status` to `under-review` → `accepted` → `published` as it progresses; add `doi` once it exists. Published entries get a **BibTeX** button automatically. New years appear in the year filter. |
| A conference presentation, poster, invited talk | `content/talks.mjs` | Optional `paper:` links the talk to a publication id; `slides:` adds a Slides link. |
| A project (thesis chapter, industrial work package, side project) | `content/projects.mjs` | `phase` decides the filter tab; `topics` ties it to a research area; `figures` adds clickable figures (see below). |
| A news item ("paper accepted", "joined project X") | `content/about.mjs` → `news` | Only the latest 5 are shown (`newsVisible` in `site.mjs`); older ones stay in the file. |
| A new position, visit, internship | `content/experience.mjs` | Move `current: true` to the new entry when you change role. |
| Degree, thesis title, supervisors | `content/education.mjs` | Fill in the `thesis` and `supervisors` fields when you want them shown. |
| Award, scholarship, certificate | `content/honours.mjs` | `featured: true` puts an award in the highlighted row. |
| Reviewing, teaching, volunteering | `content/service.mjs` | Section appears as soon as the list is non-empty. |
| Skills | `content/skills.mjs` | Groups of tags; no percentage bars by design. |
| Research areas | `content/research.mjs` | The `id` of an area is what `topics: [...]` refers to everywhere else. |
| Name, links, ORCID, e-mail, intro, hero chips, CV | `content/site.mjs` | Leave a link empty (`''`) to hide it. |

**Sections hide themselves when their list is empty**, and the section numbers adjust, so you can start a new category
(for example teaching) simply by adding the first entry.

### Add a publication, step by step

```js
// content/publications.mjs: paste at the top of the array
{
  id: 'tsg-scada-trust-2027',            // short, unique, never reused
  type: 'journal',                       // journal | conference | preprint | thesis | book-chapter | other
  status: 'accepted',                    // published | accepted | under-review | preprint | in-preparation
  year: 2027,
  title: 'Exact Title Of The Paper',
  authors: ['N. Khan', 'A. Coauthor'],   // in the published order; "N. Khan" is highlighted
  venue: 'IEEE Transactions on Smart Grid',
  volume: '12', pages: '1–10',
  doi: '10.1109/XXXX.2027.0000000',      // bare DOI; the title becomes a link
  topics: ['trust'],                     // ids from research.mjs
  links: [{ label: 'PDF', url: 'files/paper.pdf' }],   // optional extra buttons
},
```

Put a PDF you are allowed to share in `public/files/paper.pdf` and it is published at `files/paper.pdf`.
Check the publisher's self-archiving policy first. If you do not know all the authors yet, set `etAl: true`
rather than guessing.

### Add a project with figures

1. Put the source image (PNG/JPG, any size) in a scratch folder.
2. Run `python3 scripts/optimize_images.py path/to/figure.png my-figure` (needs `pip install pillow`).
   It writes `public/assets/images/projects/my-figure.webp` (2000 px), `my-figure-thumb.webp` (800 px) and records the
   sizes in `manifest.json`.
3. In `content/projects.mjs`:

   ```js
   figures: [{ src: 'assets/images/projects/my-figure.webp', alt: 'What the figure shows', caption: 'Figure caption.' }],
   ```

Images are lazy-loaded, have explicit width/height (no layout shift) and open in an accessible full-size viewer.

### Replace the CV or photo

- **CV:** replace `public/cv/Noor_Khan_CV.pdf` with your own export, keep the filename (or change `cv.file`), and update
  `cv.updated` in `content/site.mjs`. The CV currently included was compiled for this build from your LaTeX source; see
  `REVIEW_NOTES.md`.
- **Photo:** replace `public/assets/images/noor-khan.webp` (about 4:5 portrait, 576×720 or larger) and adjust
  `photo.width/height` in `content/site.mjs`. The OG preview image (`og-image.png`, 1200×630) is used for link
  previews on LinkedIn, Slack, etc.

---

## 4. Project structure

```
├── content/                  ← the files you edit (one per topic)
│   ├── site.mjs              name, role, links, hero text, CV, section order
│   ├── about.mjs             bio paragraphs + news
│   ├── research.mjs          research areas (ids are used as `topics` elsewhere)
│   ├── publications.mjs      papers
│   ├── talks.mjs             presentations and posters
│   ├── projects.mjs          projects with figures and links
│   ├── experience.mjs        positions, visits, internships
│   ├── education.mjs         degrees
│   ├── honours.mjs           awards and certificates
│   ├── skills.mjs            skill tags, languages
│   └── service.mjs           leadership, volunteering, reviewing
├── public/                   ← copied to the site root as-is
│   ├── cv/Noor_Khan_CV.pdf
│   ├── assets/{images,fonts}/
│   ├── favicon.svg, favicon-32.png, apple-touch-icon.png
├── src/
│   ├── render/               HTML templating, section renderers, validation, BibTeX
│   ├── styles/site.css       all styling (design tokens at the top)
│   └── scripts/site.js       navigation, filters, BibTeX, figure viewer (progressive enhancement)
├── scripts/
│   ├── build.mjs             content + templates → dist/
│   ├── dev.mjs               local server with live reload
│   ├── check.mjs             post-build link / asset / DOI / meta verification
│   └── optimize_images.py    figure → WebP + thumbnail helper
├── .github/workflows/deploy.yml
└── dist/                     generated, git-ignored
```

## 5. Design notes

- **Palette** (CSS variables at the top of `src/styles/site.css`): navy `#102A43`, blue `#2563EB`, tint `#EAF2FF`,
  text `#243247`, muted `#64748B`, on white.
- **Type:** Source Serif 4 for headings, Inter for text, both self-hosted (latin subset, variable WOFF2) so there are no
  third-party requests.
- **Hero motif:** the thin curve under the hero is a frequency-nadir response after a disturbance, a nod to the
  stability work. It is decorative (`aria-hidden`) and animates once, unless the visitor prefers reduced motion.
- **Accessibility:** skip link, landmarks, visible focus rings, `aria-current` on the active nav item, labelled filters,
  dialog-based figure viewer with keyboard support, text colours checked against WCAG AA contrast.
- **SEO:** unique title/description, canonical URL, Open Graph + Twitter card, JSON-LD `Person`, `robots.txt`,
  `sitemap.xml`, custom `404.html`.

## 6. Troubleshooting

| Symptom | Fix |
|---|---|
| Build stops with "Content problems" | Read the listed lines; each names the entry and the field. |
| Page is unstyled on GitHub | Settings → Pages → Source must be **GitHub Actions** (not "Deploy from a branch"). |
| Workflow fails at the check step | The message names the missing file or link; fix it, push again. |
| Images missing on a project site | Paths in `content/` must be relative (`assets/...`), not starting with `/`. |
| `npm run dev` does not reload | Some systems do not support recursive file watching; re-run the command after saving. |

## 7. Licences and credits

- Site code: yours to use and modify.
- Fonts: Inter and Source Serif 4 under the SIL Open Font License 1.1 (licence files in `public/assets/fonts/`).
- Icons: inline SVG paths from [Font Awesome Free](https://fontawesome.com/license/free) (icons: CC BY 4.0).
- Figures, photo and the contents of your publications belong to you and your co-authors.
