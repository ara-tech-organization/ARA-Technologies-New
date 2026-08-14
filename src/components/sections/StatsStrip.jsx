import { motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { StatBlock } from "../ui/StatBlock";
import { trustStats } from "../../data/brand";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./StatsStrip.css";

function StatItem({ stat, index }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className="stats-strip__item"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <StatBlock value={stat.value} suffix={stat.suffix} label={stat.label} />
    </motion.div>
  );
}

export function StatsStrip({ eyebrow = "By The Numbers" }) {
  return (
    <section className="section section--tight section--dark stats-strip">
      <div className="container stats-strip__inner">
        <div className="section-top">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
        </div>

        <div className="stats-strip__row">
          {trustStats.map((s, i) => (
            <StatItem key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
