import { Reveal } from "../ui/Reveal";
import { StatBlock } from "../ui/StatBlock";
import { accentAt } from "../../lib/accents";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import { useInView } from "../../lib/useInView";
import "./NetworkSpotlight.css";

function Pin() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
      <path
        d="M8 14.5s5-4.2 5-8.2A5 5 0 0 0 3 6.3c0 4 5 8.2 5 8.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="6.2" r="1.7" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function NetworkSpotlight({ id, eyebrow, brand, category, locations }) {
  const reducedMotion = usePrefersReducedMotion();
  const [cloudRef, cloudInView] = useInView({ threshold: 0.15 });
  const isRevealed = cloudInView || reducedMotion;

  return (
    <section id={id} className="section section--dark network-spotlight">
      <div className="network-spotlight__texture" aria-hidden="true" />
      <div className="network-spotlight__glow" aria-hidden="true" />
      <div className="container network-spotlight__grid">
        <div className="network-spotlight__intro">
          <span className="ghost-num network-spotlight__ghost-num" aria-hidden="true">{locations.length}</span>
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {brand}
          </Reveal>
          <Reveal as="p" delay={0.1} className="network-spotlight__category">
            {category}
          </Reveal>
          <Reveal delay={0.15} className="network-spotlight__stat">
            <StatBlock value={locations.length} label="Cities across Tamil Nadu and beyond — one dedicated site per location." />
          </Reveal>
        </div>

        <div ref={cloudRef} className={`network-spotlight__cloud ${isRevealed ? "is-in-view" : ""}`}>
          <div className="network-spotlight__links" aria-hidden="true" />
          {locations.map((loc, i) => (
            <span
              className="network-spotlight__pill"
              key={loc}
              style={{ "--item-accent": accentAt(i), "--reveal-delay": `${(i % 9) * 0.045}s` }}
            >
              <span className="network-spotlight__pin">
                <Pin />
              </span>
              {loc}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
