// ============================================================================
//  EXPERIENCE  —  add new positions at the TOP.
//  kind: 'Industrial research' | 'Research visit' | 'Internship' | 'Employment' | 'Academic'   (free text)
//  current: true → highlighted as the present position.
//  certificate: optional URL.   project: id from projects.mjs → "See project" link.
// ============================================================================

export default [
  {
    id: 'singularlogic-phd',
    kind: 'Industrial research',
    current: true,
    role: 'Industrial PhD Researcher (DC8 Project)',
    org: 'SingularLogic S.A.',
    orgUrl: 'https://portal.singularlogic.eu/',
    location: 'Athens, Greece',
    period: 'Aug 2026 – Present',
    bullets: [
      'Developing a hardware-aware trust assessment framework for SCADA systems to detect stealthy attacks.',
      'Correlating heterogeneous data (hardware, software, network) for real-time anomaly detection and trace-back.',
    ],
    project: 'scada-trust',
  },
  {
    id: 'kfupm-visit',
    kind: 'Research visit',
    role: 'Visiting Research Intern, Academic Mobility Program',
    org: 'King Fahd University of Petroleum & Minerals (KFUPM)',
    orgUrl: 'https://www3.kfupm.edu.sa/',
    location: 'Dhahran, Saudi Arabia',
    period: 'Jan 2026 – Mar 2026',
    certificate: 'https://drive.google.com/file/d/1l9qshWgJiInQg9TeVhItdo9_JHO6AzUm/view?usp=sharing',
    bullets: [
      'Validated AI-driven optimal contingency-aware control schemes using RTDS for advanced grid stability.',
      'Executed real-time HIL validation of adaptive GFM control using dSPACE MicroLabBox II.',
    ],
    project: 'hil-adaptive-vsm',
  },
  {
    id: 'tekvel-intern',
    kind: 'Internship',
    role: 'Power System Protection & Automation Intern',
    org: 'Tekvel',
    orgUrl: 'https://tekvel.com/',
    location: 'Moscow, Russia',
    period: 'Jun 2025 – Jul 2025',
    certificate: 'https://drive.google.com/file/d/1W8A6n95wbt495pasJKNrjtTy_HrmCLXY/view?usp=sharing',
    bullets: [
      'Developed an IEC 61850-based virtual relay testing workflow using Sampled Values and GOOSE messaging.',
      'Awarded *Best Industrial Immersion Project 2025*.',
    ],
    project: 'iec61850-relay-testing',
  },
  {
    id: 'pwd-intern',
    kind: 'Internship',
    role: 'Engineering Intern',
    org: 'Power and Water Division (PWD)',
    orgUrl: 'https://wpdgb.gov.pk/',
    location: 'Skardu, Pakistan',
    period: 'May 2023 – Jun 2023',
    certificate: 'https://drive.google.com/file/d/1IgABdGdBNJ9JGynIPXfAzRxww7NalKAy/view?usp=sharing',
    bullets: [
      'Assisted in monitoring and performance assessment of hydropower generation units using SCADA systems.',
      'Conducted fault analysis and contributed to upgrade recommendations and technical documentation.',
    ],
  },
];
