// Abstract line-art motifs keyed by project category, used as generative
// cover art on the projects grid instead of external screenshot services
// (which proved unreliable — cold-cache placeholders, rate limits, and
// occasional dead/parked client domains rendering ugly captures).
const ICONS = {
  Education: (
    <>
      <path d="M32 14 54 24 32 34 10 24Z" />
      <path d="M18 29v11q14 8 28 0V29" />
      <path d="M44 27v15" />
      <circle cx="44" cy="45" r="2.2" fill="currentColor" stroke="none" />
    </>
  ),
  "Aesthetic Clinic": (
    <>
      <path d="M32 8 36.5 27.5 56 32 36.5 36.5 32 56 27.5 36.5 8 32 27.5 27.5Z" />
      <path d="M48 12 49.6 18.4 56 20 49.6 21.6 48 28 46.4 21.6 40 20 46.4 18.4Z" />
    </>
  ),
  "Wellness Centre": (
    <>
      <circle cx="32" cy="32" r="21" />
      <path d="M13 32h9l4-11 8 22 4-11h13" />
    </>
  ),
  "Eco-Friendly Manufacturing": (
    <>
      <path d="M46 15C22 15 15 33 15 48c22 0 34-11 34-31 0-1-1-2-3-2Z" />
      <path d="M19 45C30 34 38 26 45 19" />
    </>
  ),
  Photography: (
    <>
      <circle cx="32" cy="32" r="9" />
      <path d="M40 32 52 32M35.5 38.9 41.5 49.3M28.5 38.9 22.5 49.3M24 32 12 32M28.5 25.1 22.5 14.7M35.5 25.1 41.5 14.7" />
    </>
  ),
};

const DEFAULT_ICON = (
  <>
    <path d="M32 12 54 24 32 36 10 24Z" />
    <path d="M14 32 32 42 50 32" />
    <path d="M14 40 32 50 50 40" />
  </>
);

export function CategoryIcon({ category, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[category] || DEFAULT_ICON}
    </svg>
  );
}
