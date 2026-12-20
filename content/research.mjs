// ============================================================================
//  RESEARCH AREAS
//  `current: true`  → shown under "Doctoral focus".   `false` → "Foundations".
//  Each area `id` is used as a topic tag in publications.mjs and projects.mjs;
//  the site then shows "N publications · N projects" and filters on click.
//  icon: one of the names in src/render/icons-data.mjs
// ============================================================================

export default [
  {
    id: 'trust',
    current: true,
    icon: 'shield',
    title: 'Hardware-aware trust-state assessment',
    text: 'A trust-assessment framework for SCADA systems that takes the underlying hardware into account, so that stealthy attacks can be detected.',
  },
  {
    id: 'anomaly',
    current: true,
    icon: 'nodes',
    title: 'Anomaly detection and trace-back',
    text: 'Correlating heterogeneous hardware, software and network data for real-time anomaly detection and for tracing an anomaly back to its source.',
  },
  {
    id: 'gfm',
    current: false,
    icon: 'bolt',
    title: 'Grid-forming inverter control',
    text: 'Virtual-synchronous-machine control with adaptive inertia, damping and droop for frequency stability in low-inertia, inverter-dominated grids.',
  },
  {
    id: 'ai-contingency',
    current: false,
    icon: 'brain',
    title: 'AI-based contingency detection',
    text: 'Offline scenario-based optimisation combined with real-time AI contingency classification for frequency regulation in hybrid grids.',
  },
  {
    id: 'hil',
    current: false,
    icon: 'microchip',
    title: 'Real-time simulation and HIL validation',
    text: 'Validating control schemes on RTDS and dSPACE MicroLabBox II hardware-in-the-loop setups rather than on offline simulation alone.',
  },
  {
    id: 'protection',
    current: false,
    icon: 'plug',
    title: 'Digital-substation protection testing',
    text: 'IEC 61850 Sampled Values and GOOSE messaging for testing differential protection relays without conventional CT hardware.',
  },
];
