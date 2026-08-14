import { motion } from "framer-motion";
import { NetworkCanvas } from "../ui/NetworkCanvas";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ContactHero.css";

function KineticWords({ text, delay = 0, reducedMotion }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span className="contact-hero__word-mask" key={`${w}-${i}`}>
          <motion.span
            className="contact-hero__word"
            initial={reducedMotion ? false : { y: "115%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.8, delay: delay + i * 0.045, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </>
  );
}

export function ContactHero({ eyebrow, h1, body }) {
  const reducedMotion = usePrefersReducedMotion();
  const initial = reducedMotion ? false : { opacity: 0, y: 18 };

  return (
    <section className="contact-hero">
      <div className="contact-hero__canvas-wrap">
        <NetworkCanvas className="contact-hero__canvas" />
      </div>
      <span className="ghost-num contact-hero__ghost-num" aria-hidden="true">@</span>

      <div className="container contact-hero__content">
        <div className="section-top">
          <span className="index-num">✉</span>
          <span className="eyebrow">{eyebrow}</span>
        </div>

        <h1 className="contact-hero__heading">
          <KineticWords text={h1} reducedMotion={reducedMotion} />
        </h1>

        <motion.p
          className="contact-hero__body"
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          {body}
        </motion.p>

        <motion.div
          className="contact-hero__badge"
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.68 }}
        >
          <span className="contact-hero__badge-dot" />
          Avg. response time — within 24 hours
        </motion.div>
      </div>
    </section>
  );
}
