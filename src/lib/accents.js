const ACCENTS = [
  "var(--accent-aqua)",
  "var(--accent-magenta)",
  "var(--accent-green)",
  "var(--accent-yellow)",
  "var(--accent-violet)",
  "var(--accent-orange)",
];

export function accentAt(index) {
  return ACCENTS[index % ACCENTS.length];
}

const RED_SHADES = [
  "var(--c-red-600)",
  "var(--c-red-400)",
  "var(--c-red-700)",
  "var(--c-red-500)",
  "var(--c-warm-500)",
];

export function redShadeAt(index) {
  return RED_SHADES[index % RED_SHADES.length];
}
