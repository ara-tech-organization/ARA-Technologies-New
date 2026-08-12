import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./PageHero.css";

export function PageHero({ eyebrow, h1, body, primaryCta, secondaryCta, tag, extra }) {
  const reducedMotion = usePrefersReducedMotion();
  const initial = reducedMotion ? false : { opacity: 0, y: 22 };

  return (
    <section className="page-hero">
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="container page-hero__content">
        {tag && (
          <motion.span className="page-hero__tag" initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {tag}
          </motion.span>
        )}
        {eyebrow && (
          <motion.span className="eyebrow" initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          className="page-hero__heading"
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {h1}
        </motion.h1>
        {body && (
          <motion.p
            className="page-hero__body"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {body}
          </motion.p>
        )}
        {(primaryCta || secondaryCta) && (
          <motion.div
            className="page-hero__actions"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {primaryCta && <Button {...primaryCta} variant="primary" />}
            {secondaryCta && <Button {...secondaryCta} variant="outline" />}
          </motion.div>
        )}
        {extra}
      </div>
    </section>
  );
}
