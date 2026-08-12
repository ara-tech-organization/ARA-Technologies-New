import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./Accordion.css";

export function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div className={`accordion__row ${isOpen ? "is-open" : ""}`} key={item.q}>
            <button
              className="accordion__trigger"
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              <span className="accordion__index">{String(i + 1).padStart(2, "0")}</span>
              <span className="accordion__question">{item.q}</span>
              <span className="accordion__icon" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="accordion__panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p>{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
