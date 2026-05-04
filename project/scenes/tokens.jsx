// Suhail design tokens — restrained, editorial, premium.
// 9:16 at 4K = 2160 × 3840. All scene coordinates use this canvas.

const Suhail = {
  // Palette: warm cream paper, deep ink, Canopus gold accent, navy depth.
  ink:       '#0E1116',  // primary text — near-black with cool tilt
  paper:     '#F2EDE3',  // warm cream (matches profile aesthetic)
  paperDeep: '#E8E1D3',
  gold:      '#B8964A',  // Canopus gold — very used sparingly
  goldSoft:  '#C9A968',
  navy:      '#0B1828',  // night-sky background
  navyDeep:  '#06101C',
  fog:       '#5A5448',  // muted secondary text on cream
  fogDark:   '#8A8273',  // tertiary
  rule:      'rgba(14,17,22,0.18)',
  ruleSoft:  'rgba(14,17,22,0.10)',
  ruleNight: 'rgba(255,247,232,0.22)',
  ruleNightSoft: 'rgba(255,247,232,0.10)',
};

// Type stack — high-contrast serif for display, refined sans for utility,
// mono for technical/numeric callouts. (System-available premium fallbacks.)
const Type = {
  serif: '"GT Sectra", "Tiempos Headline", "Canela", "Cormorant Garamond", "Playfair Display", Georgia, serif',
  sans:  '"Söhne", "Inter Tight", "Inter", "Helvetica Neue", system-ui, sans-serif',
  mono:  '"JetBrains Mono", "IBM Plex Mono", ui-monospace, SFMono-Regular, monospace',
  // Arabic — for the "سُهَيْل" wordmark moment
  arabic: '"Noto Naskh Arabic", "Amiri", "Scheherazade New", serif',
};

// Canvas dimensions
const CANVAS_W = 2160;
const CANVAS_H = 3840;

Object.assign(window, { Suhail, Type, CANVAS_W, CANVAS_H });
