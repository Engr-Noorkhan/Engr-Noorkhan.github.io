// ============================================================================
//  PROJECTS  —  add a new entry at the TOP of the list.
//
//  Required: id, title, phase, status, period, summary
//  Optional: org, objectives[], contribution, outcome, tools[], links[], figures[], topics[], related[], notes, hidden
//
//  phase   : 'phd' | 'msc' | 'industry' | 'undergraduate' | 'other'   → the filter tabs (labels below)
//  status  : 'ongoing' | 'under-review' | 'published' | 'completed'
//  outcome : only write results you can already stand behind (published or final). For work in progress,
//            leave it out or describe it explicitly as preliminary.
//  figures : [{ src: 'assets/images/projects/<name>.webp', alt: '...', caption: '...' }]
//            Create the two web-ready files with:  python3 scripts/optimize_images.py <source.png> <name>
//            (the card shows <name>-thumb.webp, the lightbox opens <name>.webp)
//  related : publication ids from publications.mjs → "Related publication" links
//  links   : [{ label: 'Code', url: 'https://github.com/...' }, { label: 'Paper', url: '...' }]
//  Text fields accept **bold**, *italic* and [text](url).
// ============================================================================

export default [
  {
    id: 'scada-trust',
    title: 'Hardware-Aware Trust-State Assessment for SCADA Systems',
    phase: 'phd',
    status: 'ongoing',
    period: '2026 – present',
    org: 'University of Oldenburg × SingularLogic S.A. (DC8 Project)',
    featured: true,
    summary:
      'Doctoral research on a hardware-aware trust-assessment framework for SCADA systems, with the aim of detecting stealthy attacks.',
    objectives: [
      'Develop a hardware-aware trust assessment framework for SCADA systems to detect stealthy attacks.',
      'Correlate heterogeneous data (hardware, software and network) for real-time anomaly detection and trace-back.',
    ],
    contribution: 'Industrial PhD Researcher on the DC8 project; this is the main topic of my doctoral thesis.',
    notes: 'Work in progress. No results have been published yet.',
    topics: ['trust', 'anomaly'],
    tools: [],
    links: [],
    figures: [],
  },

  {
    id: 'digital-twin-ai-control',
    title: 'Digital Twin-Inspired AI-Integrated Adaptive Control for Hybrid Grids',
    phase: 'msc',
    status: 'under-review',
    period: '2025 – 2026',
    org: 'Skoltech / KFUPM',
    summary:
      'An optimal contingency-aware control framework that combines offline scenario-based optimisation with real-time AI contingency classification, for a hybrid grid of synchronous generators and inverter-based resources.',
    objectives: [
      'Build an IEEE 39-bus dynamic model whose results are validated against RTDS simulations.',
      'Integrate inverter-based resources to enable hybrid-grid frequency-control studies.',
      'Design an AI-based contingency detection model that uses system-wide electrical measurements.',
      'Allocate adaptive droop gains optimally, with eigenvalue-constrained stability enforcement.',
    ],
    contribution: 'Lead researcher and first author of the associated manuscript (under review).',
    outcome:
      '**Preliminary results** show a lower frequency nadir under generator-outage and load-step contingencies, and improved RoCoF and faster recovery in hybrid-grid scenarios. The manuscript is still under review.',
    tools: ['Python', 'SciPy', 'PandaPower', 'RTDS NovaCor', 'AI/ML contingency detection', 'Adaptive droop control', 'IEEE 39-bus system'],
    related: ['epsr-contingency-2026'],
    topics: ['ai-contingency', 'hil'],
    figures: [
      {
        src: 'assets/images/projects/scenario-control-architecture.webp',
        alt: 'Block diagram of the contingency-aware control architecture',
        caption: 'Control architecture: per-generator contingency classifier and gain selector feeding droop control, with scenario-based gain optimisation.',
      },
      {
        src: 'assets/images/projects/ieee39-bus-rtds.webp',
        alt: 'IEEE 39-bus system with inverter-based resources and contingency scenarios',
        caption: 'IEEE 39-bus experimental setup in RTDS.',
      },
    ],
  },

  {
    id: 'hil-adaptive-vsm',
    title: 'HIL Validation of Adaptive VSM-Based GFMI Control for MicroGrids',
    phase: 'msc',
    status: 'published',
    period: '2025 – 2026',
    org: 'Skoltech / KFUPM',
    summary:
      'A virtual governor–based adaptive droop strategy for a virtual synchronous machine (VSM) that emulates synchronous-generator dynamics, validated in hardware-in-the-loop with RTDS NovaCor and dSPACE MicroLabBox II.',
    objectives: [
      'Provide optimal control action during credible contingencies such as the disconnection of a major generator or inverter.',
      'Validate the controller in real time, exchanging signals between RTDS NovaCor and dSPACE MicroLabBox II through GTAI/GTAO cards.',
      'Test both an inverter-only grid and a grid that includes synchronous generators.',
    ],
    contribution: 'Lead researcher and first author. Implemented the adaptive droop strategy and carried out the real-time HIL validation during my KFUPM research visit.',
    outcome:
      'Improved frequency nadir, settling time and steady-state frequency deviation compared with a VSM without a virtual governor and with a governor using fixed droop settings. Published at ICRERA 2026.',
    tools: ['RTDS NovaCor', 'dSPACE MicroLabBox II', 'GTAI/GTAO', 'Grid-forming inverters', 'VSM', 'Virtual governor', 'Adaptive droop control', 'HIL testing'],
    related: ['icrera-2026'],
    topics: ['gfm', 'hil'],
    links: [
      { label: 'Paper (DOI)', url: 'https://doi.org/10.1109/ICRERA71598.2026.11801701' },
      { label: 'Slides', url: 'https://drive.google.com/file/d/1neheB2HLxIKSgnKQkWxWvxeCCGB23RuF/view' },
    ],
    figures: [
      {
        src: 'assets/images/projects/hil-experimental-setup.webp',
        alt: 'RTDS, dSPACE MicroLabBox II and host computer connected through GTAI/GTAO cards',
        caption: 'Experimental setup for the adaptive droop VSM-based controller (HIL).',
      },
      {
        src: 'assets/images/projects/realtime-control-setup.webp',
        alt: 'Signal flow between RTDS, dSPACE MicroLabBox II and the host PC',
        caption: 'Real-time control setup: RTDS NovaCor and dSPACE MicroLabBox II exchange signals via GTAI/GTAO.',
      },
      {
        src: 'assets/images/projects/vsm-virtual-governor-control.webp',
        alt: 'VSM control block diagram with virtual governor, virtual inertia and damping',
        caption: 'Updated VSM control structure with virtual governor and adaptive droop.',
      },
      {
        src: 'assets/images/projects/ieee9-bus-gfm-validation.webp',
        alt: 'Modified IEEE 9-bus system with grid-forming inverters',
        caption: 'Modified IEEE 9-bus system used for validation in inverter-only and hybrid scenarios.',
      },
    ],
  },

  {
    id: 'contingency-inertia-damping',
    title: 'Contingency-Sensitive Inertia and Damping Control for Grid-Forming Inverters',
    phase: 'msc',
    status: 'published',
    period: '2025',
    org: 'Skoltech',
    summary:
      'A contingency-aware control framework for grid-forming inverters based on the virtual synchronous machine paradigm. Optimal virtual inertia and damping are computed offline for credible contingencies and applied online through smooth gain modulation.',
    objectives: [
      'Optimise virtual inertia and damping offline with Differential Evolution.',
      'Detect contingencies locally in real time, without communication.',
      'Transition between gain sets smoothly through continuous-time modulation.',
      'Validate on inverter-dominated and hybrid grids with RTDS NovaCor.',
    ],
    contribution: 'Lead researcher and first author.',
    outcome:
      'Significant reduction in frequency nadir and RoCoF, and improved transient stability during inverter disconnection. The scheme outperformed droop, fixed VSM and adaptive-inertia controls. Published at SUMMA 2025.',
    tools: ['RTDS NovaCor', 'IEEE 9-bus', 'Grid-forming inverters', 'VSM', 'Differential Evolution', 'Python', 'MATLAB'],
    related: ['summa-2025'],
    topics: ['gfm', 'hil'],
    links: [
      { label: 'Paper (DOI)', url: 'https://doi.org/10.1109/SUMMA68668.2025.11302304' },
      { label: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11302304' },
      { label: 'Slides', url: 'https://drive.google.com/file/d/1kvpJFTP--AS3cDSMnrwQzXaAq0_wxcSV/view?usp=sharing' },
    ],
    figures: [
      {
        src: 'assets/images/projects/ieee9-bus-modified.webp',
        alt: 'Modified IEEE 9-bus system with inverter-based resources',
        caption: 'Modified IEEE 9-bus system.',
      },
    ],
  },

  {
    id: 'dynamic-modelling-9-39',
    title: 'Dynamic Modelling of IEEE 9-Bus and 39-Bus Power Systems',
    phase: 'msc',
    status: 'completed',
    period: '2024 – 2025',
    org: 'Skoltech',
    summary:
      'Nonlinear dynamic models of the IEEE 9-bus and 39-bus systems, used as test beds for optimisation-based inertia and damping control.',
    objectives: [
      'Develop nonlinear dynamic models of both benchmark systems in Python.',
      'Apply optimisation-based inertia and damping control strategies.',
      'Analyse frequency stability and system response under disturbances.',
    ],
    contribution: 'Developed the models and ran the control and stability studies.',
    tools: ['Python', 'IEEE 9-bus', 'IEEE 39-bus'],
    topics: ['gfm'],
  },

  {
    id: 'iec61850-relay-testing',
    title: 'IEC 61850-Based Virtual Relay Testing Workflow',
    phase: 'industry',
    status: 'completed',
    period: 'Jun – Jul 2025',
    org: 'Tekvel, Moscow (industrial immersion)',
    summary:
      'A differential-relay testing workflow for IEC 61850 digital substations in which software-generated Sampled Values replace conventional current-transformer hardware.',
    objectives: [
      'Design differential-protection test scenarios: healthy operation, internal winding faults and external through-faults.',
      'Build a Python IEC 61850 Sampled Value generator that emulates CT measurements and streams them into Tekvel Magic.',
      'Test end to end, from Sampled Value injection to monitoring of GOOSE trip signals.',
      'Evaluate relay operating time, selectivity and dependability.',
    ],
    contribution: 'Power System Protection & Automation Intern: designed the test scenarios, wrote the Sampled Value generator and ran the relay tests.',
    outcome:
      'Reliable relay operation for internal faults with a response time of about 12 ms and no false trips in healthy-load or external-fault scenarios, with less testing time and less dependence on physical test hardware. Awarded **Best Industrial Immersion Project 2025** (Skoltech).',
    tools: ['Tekvel Magic', 'IEC 61850', 'Sampled Values', 'GOOSE', 'Differential protection', 'Python'],
    topics: ['protection'],
    links: [
      { label: 'Poster', url: 'https://drive.google.com/file/d/1AEtRiVz6hjlK-aF4qll-zQfAod4U9q_Z/view?usp=sharing' },
      { label: 'Slides', url: 'https://drive.google.com/file/d/1GBo2xT0SUknqyioVFJjKV5zTH67tLeqv/view?usp=sharing' },
    ],
    figures: [
      {
        src: 'assets/images/projects/tekvel-test-architecture.webp',
        alt: 'Test architecture: PC sending sampled values to a protection relay over a shared LAN, with GOOSE trip signals returned',
        caption: 'Test architecture from the industrial-immersion poster: sampled values from a PC to the relay, GOOSE trip signals back, over a shared LAN.',
      },
    ],
  },

  // Present in the CV source but commented out there. Set `hidden: false` to show it.
  {
    id: 'emt-gfm-rtds',
    hidden: true,
    title: 'High-Fidelity EMT Modelling and Control of a GFM Inverter in RTDS',
    phase: 'msc',
    status: 'completed',
    period: '2025',
    org: 'Skoltech',
    summary:
      'A high-fidelity EMT model of a grid-forming inverter in RTDS using a 2–5 µs substep environment, with advanced VSM control strategies implemented on top.',
    objectives: ['Implement droop control, adaptive inertia and damping control for the VSM.'],
    tools: ['RTDS', 'EMT simulation'],
    topics: ['gfm', 'hil'],
  },
];

export const PHASE_LABELS = {
  phd: 'Doctoral',
  msc: 'MSc research',
  industry: 'Industry',
  undergraduate: 'Undergraduate',
  other: 'Other',
};

export const STATUS_LABELS = {
  ongoing: 'Ongoing',
  'under-review': 'Manuscript under review',
  published: 'Published',
  completed: 'Completed',
};
