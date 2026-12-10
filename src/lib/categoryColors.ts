import type { CharacterCategory } from '../types/disco';

export interface CategoryTheme {
  border: string;
  bg: string;
  text: string;
}

const categoryColors: Record<CharacterCategory, CategoryTheme> = {
  'Investigating Detectives': { border: '#d96b27', bg: 'rgba(217, 107, 39, 0.15)', text: '#eb7a34' },
  'Internal Psyche & Shadows': { border: '#e0538b', bg: 'rgba(224, 83, 139, 0.15)', text: '#f27ea9' },
  'RCM Precinct 41 & 57': { border: '#5b8296', bg: 'rgba(91, 130, 150, 0.16)', text: '#7faac2' },
  'Pétanque & Old Veterans': { border: '#c97d3c', bg: 'rgba(201, 125, 60, 0.15)', text: '#e69d5e' },
  'The Victim & Mercenaries': { border: '#c5413a', bg: 'rgba(197, 65, 58, 0.16)', text: '#ee7a73' },
  'Whirling-in-Rags & Witnesses': { border: '#c4823f', bg: 'rgba(196, 130, 63, 0.14)', text: '#deb071' },
  'The Hardie Boys': { border: '#3b789e', bg: 'rgba(59, 120, 158, 0.16)', text: '#6aa9d2' },
  'Union & Dockworkers': { border: '#4a7ab5', bg: 'rgba(74, 122, 181, 0.15)', text: '#7ca8e0' },
  'Lorry Drivers & Plaza Vendors': { border: '#b88b4a', bg: 'rgba(184, 139, 74, 0.15)', text: '#d8ab6a' },
  'Corporate & Wild Pines': { border: '#5a9387', bg: 'rgba(90, 147, 135, 0.16)', text: '#7abdb0' },
  'Street Folk & Youths': { border: '#8e5b9f', bg: 'rgba(142, 91, 159, 0.15)', text: '#b987cc' },
  'Coastal Folk & Fishing Village': { border: '#4a8f8a', bg: 'rgba(74, 143, 138, 0.15)', text: '#74bfb9' },
  'The Church & Ravers': { border: '#d15e8b', bg: 'rgba(209, 94, 139, 0.16)', text: '#e882aa' },
  'Cryptids & Researchers': { border: '#4ade80', bg: 'rgba(74, 222, 128, 0.14)', text: '#6ee7a0' },
  'Doomed Commercial Area': { border: '#b59a57', bg: 'rgba(181, 154, 87, 0.16)', text: '#d6bb78' },
  'Political Reading Group': { border: '#cf4444', bg: 'rgba(207, 68, 68, 0.15)', text: '#e86e6e' },
  'Fugitives & The Deserter': { border: '#697480', bg: 'rgba(105, 116, 128, 0.18)', text: '#b1bcc7' },
};

const fallback: CategoryTheme = { border: '#697480', bg: 'rgba(105, 116, 128, 0.18)', text: '#b1bcc7' };

export function getCategoryColor(category: CharacterCategory): CategoryTheme {
  return categoryColors[category] ?? fallback;
}

/**
 * Attribute colors are tuned for borders and large type. Small uppercase meta
 * text needs a lighter tint to clear WCAG AA (4.5:1) on the dark panels.
 * Mixes the accent 75% with the warm off-white text color.
 */
export function lightenForDark(hex: string, weight = 0.75): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const channels = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16));
  const paper = [242, 237, 228];
  return (
    '#' +
    channels
      .map((value, i) => Math.round(value * weight + paper[i] * (1 - weight)).toString(16).padStart(2, '0'))
      .join('')
  );
}
