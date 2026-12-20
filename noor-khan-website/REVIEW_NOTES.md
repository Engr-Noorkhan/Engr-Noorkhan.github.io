# Review notes: things to confirm before you publish

Your CV (the LaTeX source) was treated as the source of truth and the old GitHub Pages site as secondary. Where the two
disagreed, or something was missing, I did **not** guess; I chose the safest option and listed it here.
Everything below is a one-line change in `content/`.

## A. Please check these (inconsistent or uncertain)

1. **Venue of the journal manuscript** (`content/publications.mjs`, id `epsr-contingency-2026`).
   - CV, *Publications* list: *Electric Power Systems Research*, under review (Oct 2026). **Shown on the site.**
   - CV, *Projects* section: says under review at *Applied Energy*.
   - Old site: submitted to *IEEE Transactions on Power Systems* (3 Mar 2026), titled
     "Optimal Adaptive Droop Control with AI-Based Contingency Detection for Frequency Regulation".
   - Please confirm the journal and the exact current title. The same wording appears in `content/projects.mjs`
     (project `digital-twin-ai-control`) and in the first `news` item in `content/about.mjs`.
2. **Full author list of that manuscript.** The CV only says "N. Khan et al.", so the site shows "N. Khan et al."
   (`etAl: true`, no BibTeX button). Add the authors and remove `etAl` when you want them listed.
3. **SUMMA 2025 author list.** The CV says "et al."; the six authors shown (Khan, Hassan, Khamisov, Akhtar, Anwar, Wongsuwan)
   come from your old site. Please confirm the order.
4. **Two research lines merged.** The old site's "Optimal Adaptive Droop Control… IEEE 39-bus" work and the CV project
   "Digital Twin-Inspired AI-Integrated Adaptive Control for Hybrid Grids" are presented as one project. If they are
   separate pieces of work, split the entry in `content/projects.mjs`. The preliminary-results sentence on that project
   comes from the old site; delete `outcome` if you prefer not to state it yet.
5. **PhD start dates.** The CV gives 31 Aug 2026 (employment at SingularLogic) and 1 Oct 2026 (enrolment at Oldenburg).
   I kept both (Experience: "Aug 2026 – Present"; Education: "Oct 2026 – Present"). Dates are shown to month precision.
6. **CV PDF is my compile, not yours.** `public/cv/Noor_Khan_CV.pdf` was built from your LaTeX with a reconstructed
   `resume.cls`, stand-in icons and a photo cropped from your old site, so spacing may differ from your usual output
   (for example the Honours list breaks across pages). **Please replace it with your own export** (same filename).
   All CV PDFs in the old repository were older than your latest source (the newest was April 2026), so none was reused.

## B. Missing information (fields are empty and hidden)

| Item | Where to add it |
|---|---|
| ORCID iD | `links.orcid` in `content/site.mjs` (icon appears automatically) |
| ResearchGate | `links.researchgate` in `content/site.mjs` |
| MSc thesis title; PhD thesis title | `thesis` in `content/education.mjs` |
| Supervisors / advisors (Prof. Oleg Khamisov is commented out in your latest CV, so I left him off) | `supervisors` in `content/education.mjs` |
| GitHub profile URL | Derived from your Pages address (`github.com/Engr-Noorkhan`); not in the CV. Confirm or correct. |
| Month of the ICRERA 2026 conference | The news list only uses months that appear in the CV |

## C. Choices I made (change if you disagree)

- **E-mail:** `engr.noorkhanhunzai@gmail.com` (from the CV). The old site and older CVs used a Skoltech address, which I did not use.
- **SingularLogic link:** `portal.singularlogic.eu` (CV) rather than `www.singularlogic.eu` (old site).
- **Not copied from the old site:** university rankings (they go stale), institutional logos, eight outdated CV PDFs,
  alternate photos, and the figures `freq_comparision*.png` and `figure_modern_grid.png` because I could not attribute them
  to a specific paper. All are still in your old repository if you want them.
- **Hidden project:** the EMT/RTDS grid-forming modelling project that is commented out in your CV is kept in
  `content/projects.mjs` with `hidden: true`. Remove that line to show it.
- **Certificates section** is built from the items in the CV (the MSc diploma and the three internship/visit
  certificates). The CV lists no standalone courses or online certifications, so none were added.
- **Photo:** cropped from `Photo_Noorkan_Blue.png` (blue studio background). Swap `assets/images/noor-khan.webp` for a
  different portrait whenever you like.
- **Ongoing work** (SCADA trust-state framework) is labelled "Ongoing" and described in the present tense; nothing
  unpublished is presented as completed.
- **Dates and numbers** come from the CV (for example MSc GPA 3.93/4.00; BE Gold Medalist). Nothing was added.

## D. What I could not verify

- **External links and DOIs were not opened live.** The build sandbox blocks doi.org and most websites. The DOIs
  (`10.1109/ICRERA71598.2026.11801701`, `10.1109/SUMMA68668.2025.11302304`) were copied character-for-character from your CV and
  confirmed present on the page. On your own machine run `npm run check:external` to request every external URL, or click each one once
  after deployment.
- The Google Drive links (slides, certificates, posters) were preserved from your CV and old site; make sure their
  sharing is set to "anyone with the link" for visitors.
