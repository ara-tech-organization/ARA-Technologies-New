import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { StatBlock } from "../ui/StatBlock";
import { useParallax } from "../../lib/useParallax";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ServiceHero.css";

export function ServiceHero({ eyebrow, h1, body, primaryCta, secondaryCta, stats, imageTop, badges }) {
  const [panelRef, pos] = useParallax();
  const reducedMotion = usePrefersReducedMotion();

  const stageStyle = reducedMotion
    ? undefined
    : {
        "--rx": `${(8 - pos.y * 6).toFixed(2)}deg`,
        "--ry": `${(-14 + pos.x * 10).toFixed(2)}deg`,
      };

  return (
    <section className="service-hero">
      <span className="ghost-num service-hero__ghost-num" aria-hidden="true">
        {stats?.[0]?.value ?? ""}
        {stats?.[0]?.suffix ?? ""}
      </span>

      <div className="container service-hero__grid">
        <div className="service-hero__content">
          <motion.span
            className="eyebrow"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {eyebrow}
          </motion.span>

          <motion.h1
            className="service-hero__heading"
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {h1}
          </motion.h1>

          <motion.p
            className="service-hero__body"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
          >
            {body}
          </motion.p>

          <motion.div
            className="service-hero__actions"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
          >
            {primaryCta && <Button {...primaryCta} variant="primary" />}
            {secondaryCta && <Button {...secondaryCta} variant="outline" />}
          </motion.div>

          {stats && (
            <motion.div
              className="service-hero__stats"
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

        <motion.div
          className="service-hero__visual"
          ref={panelRef}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="service-hero__glow" aria-hidden="true" />
          <div className="service-hero__floor" aria-hidden="true" />

          <div className="service-hero__stage" style={stageStyle}>
            <div className="service-hero__card">
              <div className="service-hero__chrome" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              {imageTop && <img className="service-hero__panel-img" src={imageTop} alt="" />}
            </div>

            {badges?.map((badge, i) => (
              <motion.div
                className={`service-hero__badge service-hero__badge--${i === 0 ? "a" : "b"}`}
                key={badge}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + i * 0.1 }}
              >
                {badge}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
