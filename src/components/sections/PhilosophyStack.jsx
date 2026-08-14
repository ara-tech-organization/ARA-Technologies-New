import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { accentAt } from "../../lib/accents";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./PhilosophyStack.css";

// A highlighter-marker sweep behind the intro line, scrubbed to scroll
// position — a distinct mechanism from the blur-focus word reveal used in
// the Who We Are manifesto, so each section reads as its own move.
function HighlightSweep({ text }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.45"] });
  const raw = useTransform(scrollYProgress, [0, 1], reducedMotion ? [100, 100] : [0, 100]);
  const backgroundSize = useTransform(raw, (v) => `${v}% 42%`);

  return (
    <motion.span ref={ref} className="highlight-sweep" style={{ backgroundSize }}>
      {text}
    </motion.span>
  );
}

function IconGear() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M12 3.5v2.4M12 18.1v2.4M20.5 12h-2.4M5.9 12H3.5M17.7 6.3l-1.7 1.7M8 16l-1.7 1.7M17.7 17.7 16 16M8 8 6.3 6.3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSpark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3.5c.6 3.4 2.6 5.4 6 6-3.4.6-5.4 2.6-6 6-.6-3.4-2.6-5.4-6-6 3.4-.6 5.4-2.6 6-6Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M19 15.5c.3 1.6 1.2 2.5 2.8 2.8-1.6.3-2.5 1.2-2.8 2.8-.3-1.6-1.2-2.5-2.8-2.8 1.6-.3 2.5-1.2 2.8-2.8Z" fill="currentColor" />
    </svg>
  );
}

function IconBolt() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M13 3 5 13.5h5.5L11 21l8-11.5h-5.5L13 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS = [IconGear, IconSpark, IconBolt];

function PrincipleCard({ item, index }) {
  const reducedMotion = usePrefersReducedMotion();
  const Icon = ICONS[index % ICONS.length];
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      className="philosophy__card"
      style={{ "--item-accent": accentAt(index) }}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="philosophy__card-top">
        <span className="philosophy__card-icon">
          <Icon />
        </span>
        <span className="philosophy__card-num">{num}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.body}</p>
    </motion.div>
  );
}

export function PhilosophyStack({ eyebrow, h2, intro, items }) {
  const words = h2.split(" ");
  const [firstWord, ...restWords] = words;

  return (
    <section className="section philosophy">
      <div className="container">
        <div className="philosophy__top">
          <div className="section-top">
            <Reveal className="eyebrow">{eyebrow}</Reveal>
          </div>

          <Reveal as="h2" className="philosophy__heading" delay={0.05}>
            <span className="philosophy__heading-outline">{firstWord}</span>{" "}
            <span>{restWords.join(" ")}</span>
          </Reveal>

          <p className="philosophy__intro-text">
            <HighlightSweep text={intro} />
          </p>
        </div>

        <div className="philosophy__cards">
          {items.map((item, i) => (
            <PrincipleCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
