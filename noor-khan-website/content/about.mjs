// ============================================================================
//  ABOUT  —  biography and news / updates
//  Bio text supports **bold**, *italic* and [link text](https://url).
// ============================================================================

export const bio = [
  'My academic path began with a BE in Electrical Engineering at Sukkur IBA University, Pakistan, which I completed as Gold Medalist. ' +
    'In 2023 I interned at the Power and Water Division in Skardu, assisting with the monitoring and performance assessment of hydropower units through SCADA systems. ' +
    'Earlier, I had presented an undergraduate project on hybrid energy system design at the IEEE Student Conference on Engineering, Science and Technology (2021).',

  'I then moved to Moscow for an MSc in Energy Systems at Skoltech (Diploma with Honors, GPA 3.93/4.00; Best MSc Thesis Award, 2026). ' +
    'My research there centred on frequency stability of low-inertia grids: optimisation-based and AI-assisted control for grid-forming inverters, ' +
    'validated on RTDS and on hardware-in-the-loop setups. This work led to two first-author conference papers, with a journal manuscript currently under review. ' +
    'Alongside it, an internship at Tekvel on IEC 61850 relay testing received Skoltech’s Best Industrial Immersion Project award (2025), ' +
    'and an Academic Mobility Program research visit to KFUPM in Saudi Arabia (January to March 2026) gave me hands-on time with real-time hardware.',

  'Since late 2026 I have been an Industrial PhD researcher at the University of Oldenburg, working at SingularLogic S.A. in Athens. ' +
    'My doctoral work shifts the focus from frequency stability to the security of grid monitoring and control systems: ' +
    'developing a hardware-aware trust-state assessment framework for SCADA, and correlating hardware, software and network data for real-time anomaly detection and trace-back. ' +
    'I bring a background in control, real-time simulation and hardware validation to this security work.',
];

// Newest first is not required — the list is sorted by date automatically.
// date: 'YYYY-MM' (month precision is enough).  Keep each item to one or two sentences.
export const news = [
  {
    date: '2026-10',
    text: 'Manuscript on contingency-sensitive, scenario-based optimal control with AI-based contingency detection is **under review** at *Electric Power Systems Research*.',
    link: { label: 'Publications', url: '#publications' },
  },
  {
    date: '2026-10',
    text: 'Enrolled as an Industrial PhD candidate in Cyber-Physical Energy Systems at the University of Oldenburg.',
  },
  {
    date: '2026-08',
    text: 'Joined SingularLogic S.A., Athens, as Industrial PhD Researcher on the DC8 project.',
    link: { label: 'Experience', url: '#experience' },
  },
  {
    date: '2026-06',
    text: 'Completed the MSc in Energy Systems at Skoltech with a Diploma with Honors (GPA 3.93/4.00).',
    link: { label: 'Education', url: '#education' },
  },
  {
    date: '2026-01',
    text: 'Started a three-month research visit at King Fahd University of Petroleum & Minerals (KFUPM), Dhahran, through the Academic Mobility Program.',
  },
];
