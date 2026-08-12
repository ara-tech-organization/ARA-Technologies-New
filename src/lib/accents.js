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
