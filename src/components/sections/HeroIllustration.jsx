// An original layered SVG illustration standing in for Keka's photographic
// "banner-mountain" hero background — an abstract skyline of connected
// peaks/data-nodes in the brand palette, absolutely positioned behind the
// hero content with its own slow parallax drift.
export function HeroIllustration() {
  return (
    <svg
      className="hero-illustration"
      viewBox="0 0 1440 620"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 480 L160 340 L300 420 L460 260 L620 400 L780 220 L940 380 L1120 260 L1300 400 L1440 320 L1440 620 L0 620 Z"
        fill="var(--c-red-100)"
        opacity="0.7"
      />
      <path
        d="M0 540 L200 440 L380 500 L560 380 L760 480 L960 360 L1160 460 L1440 400 L1440 620 L0 620 Z"
        fill="var(--c-mist)"
      />
      <g stroke="var(--brand-primary)" strokeWidth="1.5" opacity="0.35">
        <line x1="300" y1="420" x2="460" y2="260" />
        <line x1="460" y1="260" x2="620" y2="400" />
        <line x1="620" y1="400" x2="780" y2="220" />
        <line x1="780" y1="220" x2="940" y2="380" />
        <line x1="940" y1="380" x2="1120" y2="260" />
      </g>
      <g fill="var(--brand-primary)">
        <circle cx="460" cy="260" r="5" />
        <circle cx="780" cy="220" r="5" />
        <circle cx="1120" cy="260" r="5" />
      </g>
      <g fill="var(--c-warm-400)">
        <circle cx="300" cy="420" r="4" />
        <circle cx="620" cy="400" r="4" />
        <circle cx="940" cy="380" r="4" />
      </g>
    </svg>
  );
}
