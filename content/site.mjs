// ============================================================================
//  SITE-WIDE SETTINGS  —  edit this file for name, links, hero text, CV, etc.
//  Everything else lives in the other files in /content (one file per topic).
// ============================================================================

export default {
  name: 'Noor Khan',
  role: 'Industrial PhD Researcher',
  tagline: 'Cyber-physical energy systems: security, stability and control.',

  // Used for the canonical URL / social previews when no SITE_URL env var is set.
  // (GitHub Actions sets it automatically — see .github/workflows/deploy.yml.)
  siteUrl: 'https://engr-noorkhan.github.io',

  title: 'Noor Khan | Industrial PhD Researcher, Cyber-Physical Energy Systems',
  // The description and keywords are not shown on the page: they are the text that Google and link previews use.
  description:
    'Noor Khan is an Industrial PhD researcher at the University of Oldenburg and SingularLogic S.A. ' +
    'Research on power systems cybersecurity, SCADA security and AI-based anomaly detection.',
  keywords: [
    'Noor Khan', 'Industrial PhD', 'power systems cybersecurity', 'cyber-physical energy systems', 'SCADA security',
    'trust-state assessment', 'anomaly detection', 'smart grid', 'grid-forming inverters', 'power system stability',
    'hardware-in-the-loop', 'RTDS', 'dSPACE', 'University of Oldenburg', 'SingularLogic',
  ],

  // Hero introduction (plain text, `**bold**` and `[text](url)` are supported).
  intro: [
    'I am an Industrial PhD researcher in Cyber-Physical Energy Systems at the [University of Oldenburg](https://uol.de/en/), Germany, ' +
      'hosted by [SingularLogic S.A.](https://portal.singularlogic.eu/) in Athens, Greece. My doctoral work develops a hardware-aware ' +
      'trust-state assessment framework for SCADA systems, aimed at detecting stealthy attacks.',
    'Before the PhD I completed an MSc in Energy Systems at Skoltech, where I focused on AI-based contingency detection, ' +
      'dynamic stability of low-inertia grids and contingency-sensitive control of grid-forming inverters, ' +
      'validated with RTDS and MicroLabBox.',
  ],

  // Short chips shown in the hero. Keep to 5–8.
  heroInterests: [
    'Power systems cybersecurity',
    'Trust-state assessment',
    'AI-based anomaly detection',
    'RTDS',
    'dSPACE MicroLabBox II',
  ],

  // Shown under the photo and in the footer: the institution and where it is.
  affiliations: [
    { label: 'University of Oldenburg, Germany', url: 'https://uol.de/en/' },
    { label: 'SingularLogic S.A., Athens, Greece', url: 'https://portal.singularlogic.eu/' },
  ],

  // Colour theme of the top section: 'light' (white and pale blue, the default) or 'navy' (the dark blue version).
  heroTheme: 'light',

  // Portrait shown in the hero. To use another photo, drop it into public/assets/images/ (a 4:5 portrait of
  // about 840 x 1050 px works best), then change `src`, `width` and `height`. `position` chooses which part
  // stays in view if the photo is cropped on a narrow screen (x% y%).
  photo: {
    src: 'assets/images/noor-khan.webp',
    width: 840,
    height: 1050,
    position: '50% 22%',
    alt: 'Portrait of Noor Khan',
  },

  // Downloadable CV. Replace public/cv/Noor_Khan_CV.pdf with your newest PDF and update `updated`.
  cv: {
    file: 'cv/Noor_Khan_CV.pdf',
    label: 'Download CV',
    updated: 'December 2026',
  },

  // Leave a value empty ('') to hide that link everywhere on the site.
  links: {
    email: 'engr.noorkhanhunzai@gmail.com',
    scholar: 'https://scholar.google.com/citations?user=jY-dMzAAAAAJ&hl=en&oi=ao',
    linkedin: 'https://www.linkedin.com/in/noor-khan-6882bb185',
    github: 'https://github.com/Engr-Noorkhan',
    orcid: '', // e.g. 'https://orcid.org/0000-0000-0000-0000'  (not in the supplied materials)
    researchgate: '',
  },

  // Order of the sections on the page. A section with no entries is hidden automatically.
  // Valid ids: about, research, publications, projects, experience, education, honours, skills, contact
  sections: ['about', 'research', 'publications', 'projects', 'experience', 'education', 'honours', 'skills', 'contact'],

  // Name that is highlighted in author lists (must match the text used in publications.mjs).
  me: 'N. Khan',

  // How many news items to show before "Show earlier updates".
  newsVisible: 5,

  contact: {
    intro:
      'I welcome messages about research collaboration in cyber-physical energy systems, SCADA security and grid-forming control. ' +
      'Email is the quickest way to reach me.',
  },
};
