import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { accentAt } from "../../lib/accents";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./TechStackGrid.css";

const AUTO_ADVANCE_MS = 3200;

// Plain variant: every group is a static, always-visible list (no tabs) —
// matches the live site's reference layout, used only where explicitly
// opted into (see Home.jsx) so the interactive tabbed version stays the
// default everywhere else (e.g. ServiceDetail).
function PlainTechStackGrid({ groups }) {
  return (
    <div className="tech-plain">
      {groups.map((group) => (
        <div className="tech-plain__group" key={group.title}>
          <p className="tech-plain__title">{group.title}</p>
          <ul className="tech-plain__tags">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function TechStackGrid({ groups, variant }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (variant === "plain" || reducedMotion || paused) return undefined;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % groups.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [variant, reducedMotion, paused, groups.length]);

  if (variant === "plain") {
    return <PlainTechStackGrid groups={groups} />;
  }

  const group = groups[active];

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
