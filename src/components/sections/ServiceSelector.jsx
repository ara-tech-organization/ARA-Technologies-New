import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { accentAt } from "../../lib/accents";
import "./ServiceSelector.css";

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3.5 12.5 12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ServiceSelector({ services }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="service-selector">
      {services.map((service, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            className={`service-selector__row ${isOpen ? "is-open" : ""}`}
            key={service.title}
            style={{ "--item-accent": accentAt(i) }}
          >
            <button
              className="service-selector__trigger"
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              <span className="service-selector__index">{String(i + 1).padStart(2, "0")}</span>
              <span className="service-selector__title">{service.title}</span>
              <span className="service-selector__tag">{service.tag}</span>
              <span className="service-selector__icon" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="service-selector__panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="service-selector__panel-inner">
                    <span className="service-selector__ghost" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <p className="service-selector__body">{service.body}</p>

                    <ul className="service-selector__bullets">
                      {service.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>

                    <Link className="service-selector__cta" to={service.to}>
                      Explore Service
                      <Arrow />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
