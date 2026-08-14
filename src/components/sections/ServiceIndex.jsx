import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ServiceSelector } from "./ServiceSelector";
import { useIsDesktop } from "../../lib/useIsDesktop";
import { accentAt } from "../../lib/accents";
import "./ServiceIndex.css";

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3.5 12.5 12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ServiceIndex({ services }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const isDesktop = useIsDesktop(900);

  if (!isDesktop) {
    return <ServiceSelector services={services} />;
  }

  const active = services[activeIndex];

  return (
    <div className="service-index">
      <nav className="service-index__rail" aria-label="Services">
        {services.map((service, i) => (
          <button
            key={service.title}
            type="button"
            className={`service-index__item ${i === activeIndex ? "is-active" : ""}`}
            style={{ "--item-accent": accentAt(i) }}
            onClick={() => setActiveIndex(i)}
            aria-current={i === activeIndex ? "true" : undefined}
          >
            <span className="service-index__num">{String(i + 1).padStart(2, "0")}</span>
            <span className="service-index__title">{service.title}</span>
          </button>
        ))}
      </nav>

      <div className="service-index__panel" style={{ "--item-accent": accentAt(activeIndex) }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active.title}
            className="service-index__panel-inner"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="ghost-num service-index__ghost" aria-hidden="true">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <span className="service-index__tag">{active.tag}</span>
            <h3 className="service-index__heading">{active.title}</h3>
            <p className="service-index__body">{active.body}</p>

            <ul className="service-index__bullets">
              {active.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <Link className="service-index__cta" to={active.to}>
              Explore Service
              <Arrow />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
