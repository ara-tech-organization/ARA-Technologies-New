import { motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./PhilosophyStack.css";

function PrincipleItem({ item, index }) {
  const reducedMotion = usePrefersReducedMotion();
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      className="philosophy__item"
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="philosophy__item-num">{num}</span>
      <h3>{item.title}</h3>
      <p>{item.body}</p>
    </motion.div>
  );
}

export function PhilosophyStack({ eyebrow, h2, intro, items }) {
  return (
    <section id="philosophy" className="section philosophy" style={{ scrollMarginTop: "6rem" }}>
      <div className="container">
        <div className="philosophy__top">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" className="philosophy__heading" delay={0.05}>
            {intro || h2}
          </Reveal>
        </div>

        <div className="philosophy__list">
          {items.map((item, i) => (
            <PrincipleItem key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
