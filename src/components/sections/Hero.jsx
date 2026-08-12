import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { StatBlock } from "../ui/StatBlock";
import { MockDashboard } from "../ui/MockDashboard";
import { HeroIllustration } from "./HeroIllustration";
import { trustStats } from "../../data/brand";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import { useScrollParallax } from "../../lib/useScrollParallax";
import "./Hero.css";

const headingReveal = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } },
};

const lineReveal = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export function Hero({ eyebrow, h1, body, primaryCta, secondaryCta, showTrustStats = true }) {
  const sectionRef = useRef(null);
  const [panelStyle, setPanelStyle] = useState({});
  const reducedMotion = usePrefersReducedMotion();
  const [visualRef, visualY] = useScrollParallax(40);
  const [illustrationRef, illustrationY] = useScrollParallax(18);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || reducedMotion) return undefined;

    const handleMove = (e) => {
      const rect = node.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setPanelStyle({
        "--px1": `${x * 5}px`,
        "--py1": `${y * 5}px`,
        "--px2": `${x * 14}px`,
        "--py2": `${y * 10}px`,
      });
    };

    node.addEventListener("pointermove", handleMove);
    return () => node.removeEventListener("pointermove", handleMove);
  }, [reducedMotion]);

  const headingLines = h1.split(/(?<=,|\s—\s)/).reduce((acc, chunk) => {
    if (acc.length === 0) return [chunk];
    const last = acc[acc.length - 1];
    if ((last + chunk).length < 34) {
      acc[acc.length - 1] = last + chunk;
    } else {
      acc.push(chunk);
    }
    return acc;
  }, []);

  return (
    <section className="hero" ref={sectionRef} style={panelStyle}>
      <div className="hero__bg-layer" aria-hidden="true" />

      <motion.div className="hero__illustration" ref={illustrationRef} style={{ y: illustrationY }}>
        <HeroIllustration />
      </motion.div>

      <div className="container hero__grid">
        <div className="hero__content">
          <motion.span
            className="eyebrow"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {eyebrow}
          </motion.span>

          <motion.h1
            className="hero__heading"
            variants={reducedMotion ? undefined : headingReveal}
            initial={reducedMotion ? false : "hidden"}
            animate="show"
          >
            {headingLines.map((line, i) => (
              <span className="hero__line-wrap" key={i}>
                <motion.span className="hero__line" variants={reducedMotion ? undefined : lineReveal}>
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="hero__body"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
          >
            {body}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
          >
            {primaryCta && <Button {...primaryCta} variant="primary" />}
            {secondaryCta && <Button {...secondaryCta} variant="outline" />}
          </motion.div>

          {showTrustStats && (
            <motion.div
              className="hero__stats"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              {trustStats.map((s) => (
                <StatBlock key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
              ))}
            </motion.div>
          )}
        </div>

        <motion.div
          className="hero__visual"
          ref={visualRef}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div className="hero__visual-scroll" style={{ y: visualY }}>
            <div className="hero__visual-inner" style={{ transform: "translate(var(--px2, 0), var(--py2, 0))" }}>
              <MockDashboard tone="surface" variant="full" />
            </div>
          </motion.div>

          <div className="hero__badge hero__badge--a" style={{ transform: "translate(var(--px1, 0), var(--py1, 0))" }}>
            150+ Projects Delivered
          </div>
          <div className="hero__badge hero__badge--b" style={{ transform: "translate(calc(var(--px1, 0) * -1), calc(var(--py1, 0) * -1))" }}>
            AI-Native Delivery
          </div>
        </motion.div>
      </div>

      <div className="hero__scroll-cue" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
