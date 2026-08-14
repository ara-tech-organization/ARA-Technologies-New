import { useEffect, useRef, useState } from "react";
import { CategoryIcon } from "../../lib/categoryIcons";
import { accentAt } from "../../lib/accents";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ProjectsShowcase.css";

function Arrow() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <path d="M3.5 12.5 12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function hostname(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function ProjectCard({ item, index, isRevealed, cardRef }) {
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMove = (e) => {
    if (reducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    frameRef.current.style.setProperty("--rx", `${(0.5 - py) * 5}deg`);
    frameRef.current.style.setProperty("--ry", `${(px - 0.5) * 6}deg`);
  };

  const handleLeave = () => {
    if (!frameRef.current) return;
    frameRef.current.style.setProperty("--rx", "0deg");
    frameRef.current.style.setProperty("--ry", "0deg");
  };

  return (
    <article
      ref={cardRef}
      id={`project-${index}`}
      data-index={index}
      className={`projects-showcase__card ${isRevealed ? "is-in-view" : ""}`}
      style={{ "--item-accent": accentAt(index) }}
    >
      <span className="projects-showcase__panel-backdrop" aria-hidden="true" />
      <span className="projects-showcase__panel-texture" aria-hidden="true" />

      <div className="projects-showcase__panel-info">
        <span className="projects-showcase__card-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="projects-showcase__panel-eyebrow">{item.category}</span>
        <h3 className="projects-showcase__panel-name">{item.name}</h3>
        <a className="projects-showcase__panel-cta" href={item.url} target="_blank" rel="noreferrer" data-cursor="Visit Site">
          Visit Site
          <Arrow />
        </a>
      </div>

      <div ref={frameRef} className="projects-showcase__panel-frame" onMouseMove={handleMove} onMouseLeave={handleLeave}>
        <div className="projects-showcase__panel-chrome" aria-hidden="true">
          <span className="projects-showcase__panel-dots">
            <i /><i /><i />
          </span>
          <span className="projects-showcase__panel-url">{hostname(item.url)}</span>
        </div>

        <div className="projects-showcase__panel-shot-wrap">
          {item.image ? (
            <img
              className={`projects-showcase__panel-shot ${loaded ? "is-loaded" : ""}`}
              src={item.image}
              alt={`${item.name} website preview`}
              onLoad={() => setLoaded(true)}
            />
          ) : (
            <div className="projects-showcase__panel-fallback" aria-hidden="true">
              <CategoryIcon category={item.category} className="projects-showcase__panel-icon" />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsShowcase({ items }) {
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState(() => new Set());
  const reducedMotion = usePrefersReducedMotion();

  // Two separate observers: one marks each card revealed the first time it's
  // ~20% visible (permanent, drives the fade-in), the other tracks whichever
  // card is crossing the viewport's center band right now (drives which rail
  // item is highlighted) — same center-band technique as ScrollRail.
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number(entry.target.dataset.index);
          setRevealed((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveIndex(Number(entry.target.dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    cardRefs.current.forEach((node) => {
      if (!node) return;
      revealObserver.observe(node);
      activeObserver.observe(node);
    });

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [items.length]);

  const jumpTo = (i) => (e) => {
    e.preventDefault();
    cardRefs.current[i]?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
  };

  return (
    <div className="projects-showcase-layout">
      <nav className="projects-showcase__rail" aria-label="Jump to project">
        {items.map((item, i) => (
          <a
            key={item.name}
            href={`#project-${i}`}
            className={`projects-showcase__rail-item ${i === activeIndex ? "is-active" : ""}`}
            style={{ "--item-accent": accentAt(i) }}
            onClick={jumpTo(i)}
          >
            <span className="projects-showcase__rail-label">{item.name}</span>
          </a>
        ))}
      </nav>

      <div className="projects-showcase-stack">
        {items.map((item, i) => (
          <ProjectCard
            key={item.name}
            item={item}
            index={i}
            isRevealed={revealed.has(i) || reducedMotion}
            cardRef={(node) => {
              cardRefs.current[i] = node;
            }}
          />
        ))}
      </div>
    </div>
  );
}
