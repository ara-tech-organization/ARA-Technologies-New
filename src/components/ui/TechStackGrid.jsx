import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { accentAt } from "../../lib/accents";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./TechStackGrid.css";

const AUTO_ADVANCE_MS = 3200;

export function TechStackGrid({ groups }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const group = groups[active];

  useEffect(() => {
    if (reducedMotion || paused) return undefined;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % groups.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [reducedMotion, paused, groups.length]);

  const tiles = group.items.map((item) => (
    <li key={item} className="tech-tabs__tile">
      <span className="tech-tabs__tile-mark" aria-hidden="true">
        {item.slice(0, 2).toUpperCase()}
      </span>
      <span className="tech-tabs__tile-label">{item}</span>
    </li>
  ));

  return (
    <div className="tech-tabs" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="tech-tabs__nav" role="tablist">
        {groups.map((g, i) => (
          <button
            key={g.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`tech-tabs__pill ${i === active ? "is-active" : ""}`}
            style={{ "--item-accent": accentAt(i) }}
            onClick={() => setActive(i)}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div className="tech-tabs__panel" style={{ "--item-accent": accentAt(active) }}>
        {reducedMotion ? (
          <ul className="tech-tabs__tiles">{tiles}</ul>
        ) : (
          <AnimatePresence mode="wait">
            <motion.ul
              key={group.title}
              className="tech-tabs__tiles"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {tiles}
            </motion.ul>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
