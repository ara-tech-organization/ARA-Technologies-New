import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { Accordion } from "../ui/Accordion";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./FaqSection.css";

export function FaqSection({ eyebrow = "FAQ", heading = "Frequently Asked Questions", items }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-8%", "18%"]);
  const headingY = useTransform(scrollYProgress, [0, 1], ["0px", "160px"]);

  return (
    <section className="section section--soft faq-section" ref={ref}>
      <motion.div
        className="faq-section__glow"
        style={reducedMotion ? undefined : { y: glowY }}
        aria-hidden="true"
      />
      <div className="container faq-section__grid">
        <motion.div className="faq-section__side" style={reducedMotion ? undefined : { y: headingY }}>
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {heading}
          </Reveal>
        </motion.div>
        <div className="faq-section__main">
          <Accordion items={items} />
        </div>
      </div>
    </section>
  );
}
