import { useRef } from "react";
import { SectionIntro } from "../ui/SectionIntro";
import { accentAt } from "../../lib/accents";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import { useInView } from "../../lib/useInView";
import "./BuiltByAra.css";

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3.5 12.5 12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BuiltByCard({ item, index }) {
  const cardRef = useRef(null);
  const arrowRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMove = (e) => {
    if (reducedMotion || !cardRef.current || !arrowRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mesh-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    cardRef.current.style.setProperty("--mesh-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);

    const arrowRect = arrowRef.current.getBoundingClientRect();
    const ax = e.clientX - (arrowRect.left + arrowRect.width / 2);
    const ay = e.clientY - (arrowRect.top + arrowRect.height / 2);
    arrowRef.current.style.setProperty("--ax", `${Math.max(-10, Math.min(10, ax * 0.25))}px`);
    arrowRef.current.style.setProperty("--ay", `${Math.max(-10, Math.min(10, ay * 0.25))}px`);
  };

  const handleLeave = () => {
    if (!arrowRef.current) return;
    arrowRef.current.style.setProperty("--ax", "0px");
    arrowRef.current.style.setProperty("--ay", "0px");
  };

  return (
    <a
      ref={cardRef}
      href={item.url}
      target="_blank"
      rel="noreferrer"
      className="built-by-ara__card"
      data-cursor="Visit"
      style={{ "--item-accent": accentAt(index), "--reveal-delay": `${index * 0.08}s` }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <span className="built-by-ara__mesh" aria-hidden="true" />
      <span className="built-by-ara__name">{item.name}</span>
      <span className="built-by-ara__arrow" ref={arrowRef}>
        <Arrow />
      </span>
    </a>
  );
}

export function BuiltByAra({ id, eyebrow, heading, items }) {
  const [gridRef, gridInView] = useInView({ threshold: 0.2 });
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id={id} className="section built-by-ara">
      <div className="container">
        <SectionIntro eyebrow={eyebrow} heading={heading} />
        <div ref={gridRef} className={`built-by-ara__grid ${gridInView || reducedMotion ? "is-in-view" : ""}`}>
          {items.map((p, i) => (
            <BuiltByCard item={p} index={i} key={p.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
