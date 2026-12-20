// ============================================================================
//  PUBLICATIONS  —  add a new entry at the TOP of the list; the page sorts itself.
//
//  Required:   id, type, status, year, title, authors, venue
//  Optional:   shortVenue, location, pages, volume, doi, url, note, etAl, topics, links, abstract
//
//  type    : 'journal' | 'conference' | 'preprint' | 'thesis' | 'book-chapter' | 'other'
//  status  : 'published' | 'accepted' | 'under-review' | 'preprint' | 'in-preparation'
//  authors : in order. Write your name exactly as in site.mjs → `me` ("N. Khan") to have it highlighted.
//  etAl    : true when the full author list is not known (shows "N. Khan et al."; BibTeX is then disabled)
//  doi     : bare DOI without https://doi.org/ . Title becomes a link when doi or url is present.
//  links   : extra buttons, e.g. { label: 'Slides', url: '...' }, { label: 'PDF', url: 'files/paper.pdf' },
//            { label: 'Code', url: 'https://github.com/...' }
//  topics  : ids from research.mjs (used for the "related" counts and filters)
//  hidden  : true to keep an entry in the file without showing it.
//
//  Template to copy:
//  {
//    id: 'short-unique-id', type: 'journal', status: 'accepted', year: 2027,
//    title: 'Exact Title Of The Paper',
//    authors: ['N. Khan', 'A. Coauthor'],
//    venue: 'Full Journal Name', volume: '12', pages: '1–10', doi: '10.xxxx/xxxxx',
//    topics: ['trust'], links: [],
//  },
// ============================================================================

export default [
  {
    id: 'epsr-contingency-2026',
    type: 'journal',
    status: 'under-review',
    year: 2026,
    title:
      'A Contingency-Sensitive Scenario-Based Optimal Control Framework with AI-Based Contingency Detection for Frequency Regulation',
    authors: ['N. Khan'],
    etAl: true,
    venue: 'Electric Power Systems Research',
    note: 'Under review (Oct 2026)',
    topics: ['ai-contingency'],
  },
  {
    id: 'icrera-2026',
    type: 'conference',
    status: 'published',
    year: 2026,
    title: 'An Optimal Adaptive Control for VSM-Based Grid-Forming Inverters',
    authors: ['N. Khan', 'O. O. Khamisov', 'A. Ali', 'M. M. Gulzar'],
    venue: '2026 15th International Conference on Renewable Energy Research and Applications (ICRERA)',
    shortVenue: 'ICRERA 2026',
    location: 'Paris, France',
    pages: '88–93',
    doi: '10.1109/ICRERA71598.2026.11801701',
    links: [{ label: 'Slides', url: 'https://drive.google.com/file/d/1neheB2HLxIKSgnKQkWxWvxeCCGB23RuF/view' }],
    topics: ['gfm', 'hil'],
  },
  {
    id: 'summa-2025',
    type: 'conference',
    status: 'published',
    year: 2025,
    title: 'An Optimal Contingency-Sensitive Inertia and Damping Control for Grid-Forming Inverters',
    authors: ['N. Khan', 'G. Hassan', 'O. O. Khamisov', 'S. Akhtar', 'M. A. Anwar', 'P. Wongsuwan'],
    venue:
      '2025 7th International Conference on Control Systems, Mathematical Modeling, Automation and Energy Efficiency (SUMMA)',
    shortVenue: 'SUMMA 2025',
    location: 'Lipetsk, Russian Federation',
    pages: '906–911',
    doi: '10.1109/SUMMA68668.2025.11302304',
    links: [
      { label: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11302304' },
      { label: 'Slides', url: 'https://drive.google.com/file/d/1kvpJFTP--AS3cDSMnrwQzXaAq0_wxcSV/view?usp=sharing' },
    ],
    topics: ['gfm'],
  },
];

// Statuses the page knows how to label. Add a new one here if you ever need it.
export const STATUS_LABELS = {
  published: 'Published',
  accepted: 'Accepted',
  'under-review': 'Under review',
  preprint: 'Preprint',
  'in-preparation': 'In preparation',
};

export const TYPE_LABELS = {
  journal: 'Journal',
  conference: 'Conference',
  preprint: 'Preprint',
  thesis: 'Thesis',
  'book-chapter': 'Book chapter',
  other: 'Other',
};
