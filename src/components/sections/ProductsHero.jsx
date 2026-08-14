import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { StatBlock } from "../ui/StatBlock";
import { accentAt } from "../../lib/accents";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ProductsHero.css";

const ICONS = [
  // School ERP — graduation cap
  <svg key="cap" width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M12 4 2 9l10 5 10-5-10-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M6 11.5V17c0 1.4 2.7 3 6 3s6-1.6 6-3v-5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21 9v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
  // Social control room — connected nodes
  <svg key="nodes" width="26" height="26" viewBox="0 0 24 24" fill="none">
    <circle cx="6" cy="6" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="18" cy="6" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="18" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 7.2 10.5 16M16 7.2 13.5 16M8.4 6h7.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
  // WhatsApp automation — chat bubble
  <svg key="chat" width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M4 12a8 8 0 1 1 3.2 6.4L4 20l1.3-3.5A7.96 7.96 0 0 1 4 12Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M8.5 11.5c.5 2 2 3.2 4 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
  // Jewellery / retail — gem
  <svg key="gem" width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M4 9 8 4h8l4 5-10 11L4 9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M4 9h16M9.5 4 8 9l4 11 4-11-1.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>,
  // HRM — people
  <svg key="people" width="26" height="26" viewBox="0 0 24 24" fill="none">
    <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
    <path d="M3.5 19c.6-3 2.7-4.6 5.5-4.6s4.9 1.6 5.5 4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M16 5.2c1.3.4 2.2 1.5 2.2 2.9 0 1.4-.9 2.5-2.2 2.9M18.5 14.7c1.9.7 3 2.2 3.5 4.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
];

export function ProductsHero({ eyebrow, h1, body, primaryCta, secondaryCta, stats, products }) {
  const reducedMotion = usePrefersReducedMotion();
  const initial = reducedMotion ? false : { opacity: 0, y: 22 };

  return (
    <section className="products-hero">
      <div className="container products-hero__grid">
        <div className="products-hero__content">
          <div className="section-top">
            <span className="index-num">01</span>
            <motion.span className="eyebrow" initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              {eyebrow}
            </motion.span>
          </div>

          <motion.h1
            className="products-hero__heading"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {h1}
          </motion.h1>

          <motion.p
            className="products-hero__body"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {body}
          </motion.p>

          <motion.div
            className="products-hero__actions"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {primaryCta && <Button {...primaryCta} variant="primary" />}
            {secondaryCta && <Button {...secondaryCta} variant="outline" />}
          </motion.div>

          {stats && (
            <motion.div
              className="products-hero__stats"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {stats.map((s) => (
                <StatBlock key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
              ))}
            </motion.div>
          )}
        </div>

        <div className="products-hero__deck" aria-hidden="true">
          <div className="products-hero__floor" />
          {products.map((p, i) => (
            <motion.div
              className="products-hero__card"
              key={p.name}
              style={{ "--item-accent": accentAt(i) }}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="products-hero__card-icon">{ICONS[i % ICONS.length]}</span>
              <span className="products-hero__card-tag">{p.tag}</span>
              <span className="products-hero__card-name">{p.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
