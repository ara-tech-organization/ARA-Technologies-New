import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { accentAt } from "../../lib/accents";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import { useIsDesktop } from "../../lib/useIsDesktop";
import "./Industries.css";

function IndustriesGrid({ items }) {
  const [hovered, setHovered] = useState(null);
  return (
    <ul className="industries__grid" onMouseLeave={() => setHovered(null)}>
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item}
          delay={i * 0.03}
          className={`industries__item ${hovered !== null && hovered !== i ? "is-dim" : ""}`}
          onMouseEnter={() => setHovered(i)}
          style={{ "--item-accent": accentAt(i) }}
        >
          <span>{item}</span>
        </Reveal>
      ))}
    </ul>
  );
}

function IndustriesHorizontal({ items }) {
  const wrapperRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ["start start", "end end"] });
  // Track width scales with item count; -66.6% keeps the last card comfortably in view.
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-66%"]);

  return (
    <div className="industries__pin-wrapper" ref={wrapperRef} style={{ "--item-count": items.length }}>
      <div className="industries__sticky">
        <motion.div className="industries__track" style={{ x }}>
          {items.map((item, i) => (
            <div className="industries__card" key={item} style={{ "--item-accent": accentAt(i) }}>
              <span className="industries__card-index">{String(i + 1).padStart(2, "0")}</span>
              <span className="industries__card-name">{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export function Industries({ eyebrow, h2, items }) {
  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useIsDesktop();
  const useHorizontal = isDesktop && !reducedMotion;

  return (
    <section className="section section--soft industries">
      <div className="container">
        <div className="section-intro section-intro--sm">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {h2}
          </Reveal>
        </div>
      </div>

      {useHorizontal ? (
        <IndustriesHorizontal items={items} />
      ) : (
        <div className="container">
          <IndustriesGrid items={items} />
        </div>
      )}
    </section>
  );
}
