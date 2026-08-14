import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "../ui/Button";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import landscapeImg from "../../assets/educonnect-hero-tech-landscape.png";
import dashboardImg from "../../assets/educonnect-hero-dashboard.png";
import peopleImg from "../../assets/educonnect-hero-people.png";
import "./EduconnectHero.css";

const EASE = [0.16, 1, 0.3, 1];

const lineReveal = {
  hidden: { y: "115%" },
  show: { y: 0, transition: { duration: 0.85, ease: EASE } },
};

// Verified directly against keka.com's live DOM: its hero is plain
// position: relative, no sticky pin anywhere near it. The "next section
// slides up and covers the hero" look isn't a pin/overlap trick at all —
// it's just what normal scrolling looks like past a tall background image,
// with an ordinary opaque section in normal flow right after it. Matched
// here the same way: no sticky, no buffer, no fade — the background drifts
// and zooms slower than the page, the headline lags a touch behind page
// speed, and the dashboard card scales into view, all eased in and held
// steady, then the section just ends and the next one begins normally.
export function EduconnectHero({ eyebrow, headlineLines, body, primaryCta, secondaryCta }) {
  const heroRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 0.6], ["0%", "-8%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.1]);
  const sceneY = useTransform(scrollYProgress, [0, 0.6], ["0%", "5%"]);
  const dashScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.08]);

  return (
    <section className="eh-hero" ref={heroRef}>
      <motion.div
        className="eh-hero__bg"
        style={reducedMotion ? undefined : { y: bgY, scale: bgScale }}
        aria-hidden="true"
      >
        <img className="eh-hero__bg-landscape" src={landscapeImg} alt="" />
        <img className="eh-hero__bg-people" src={peopleImg} alt="" />
      </motion.div>

      <div className="eh-hero__atmosphere" aria-hidden="true" />

      <div className="container eh-hero__layout">
        <motion.div className="eh-hero__scene" style={reducedMotion ? undefined : { y: sceneY }}>
          <motion.span
            className="eyebrow eh-hero__eyebrow"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {eyebrow}
          </motion.span>

          <h1 className="eh-hero__headline">
            {headlineLines.map((line, i) => (
              <span className="eh-hero__line-wrap" key={line}>
                <motion.span
                  className="eh-hero__line"
                  initial={reducedMotion ? false : "hidden"}
                  animate="show"
                  variants={reducedMotion ? undefined : lineReveal}
                  transition={{ delay: 0.25 + i * 0.1 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="eh-hero__body"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
          >
            {body}
          </motion.p>

          <motion.div
            className="eh-hero__actions"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {primaryCta && <Button {...primaryCta} variant="primary" />}
            {secondaryCta && <Button {...secondaryCta} variant="outline" />}
          </motion.div>
        </motion.div>

        <motion.div
          className="eh-hero__dashboard"
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
          style={reducedMotion ? undefined : { scale: dashScale }}
        >
          <div className="eh-hero__dashboard-glow" aria-hidden="true" />
          <motion.div
            className="eh-hero__dashboard-float"
            animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
            transition={reducedMotion ? undefined : { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          >
            <div className="eh-hero__dashboard-tilt">
              <img className="eh-hero__dashboard-image" src={dashboardImg} alt="Educonnect student attendance dashboard" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
