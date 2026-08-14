import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ScrollRail.css";

// Fixed wayfinding rail for long single-page layouts — ticks light up as
// their section crosses the viewport's mid-band, click to jump.
export function ScrollRail({ sections }) {
  const [active, setActive] = useState(sections[0]?.id);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    const nodes = sections.map(({ id }) => document.getElementById(id)).filter(Boolean);
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sections]);

  const jumpTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav className="scroll-rail" aria-label="Jump to section">
      {sections.map((s) => (
        <a key={s.id} href={`#${s.id}`} className={`scroll-rail__item ${active === s.id ? "is-active" : ""}`} onClick={jumpTo(s.id)}>
          <span className="scroll-rail__tick" aria-hidden="true" />
          <span className="scroll-rail__label">{s.label}</span>
        </a>
      ))}
    </nav>
  );
}
