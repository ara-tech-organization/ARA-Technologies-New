import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { useParallax } from "../../lib/useParallax";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import birdSilhouette from "../../assets/ara-bird-silhouette.png";
import "./Intro.css";

// Intro is the hero's handoff partner: as the hero recedes (see
// PortalHero.jsx), this section's visual card slides in from the right as
// the counter-move. It's tied to this section's own scroll progress (not
// the hero's) so the motion completes as the section settles into view and
// ordinary vertical scrolling continues after.
//
// Signature moment 02: a huge, near-invisible bird silhouette drifts in from
// off-screen behind the copy as the section scrolls into view -- the bird
// "crossing the screen" to introduce the brand philosophy, kept as a quiet
// watermark (see the site's existing .ghost-num motif) so it never competes
// with the actual text.
export function Intro({ eyebrow, h2, body, cta }) {
  const [ref, pos] = useParallax();
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.4"] });

  const visualX = useTransform(scrollYProgress, [0, 1], [180, 0]);
  const visualOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const ghostX = useTransform(scrollYProgress, [0, 1], [-120, 0]);
  const ghostOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.06]);

  return (
    <section className="section intro" ref={ref}>
      {!reducedMotion && (
        <motion.img
          className="intro__bird-ghost"
          src={birdSilhouette}
          alt=""
          aria-hidden="true"
          style={{ x: ghostX, opacity: ghostOpacity }}
        />
      )}
      <div className="container intro__grid">
        <div className="intro__text">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {h2}
          </Reveal>
          <Reveal as="p" delay={0.1}>
            {body}
          </Reveal>
          {cta && (
            <Reveal delay={0.15}>
              <Button label={cta.label} to={cta.to} variant="outline" />
            </Reveal>
          )}
        </div>

        <motion.div
          className="intro__visual"
          style={!reducedMotion ? { x: visualX, opacity: visualOpacity, rotate: 2 } : undefined}
        >
          <div
            className="intro__card"
            style={{ transform: `rotate(-3deg) translate(${pos.x * 8}px, ${pos.y * 8}px)` }}
          >
            <div className="intro__card-grid">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={i} style={{ animationDelay: `${(i % 6) * 0.15}s` }} />
              ))}
            </div>
            <div className="intro__card-line" />
          </div>
          <div
            className="intro__badge intro__badge--a"
            style={{ transform: `translate(${pos.x * -14}px, ${pos.y * -14}px)` }}
          >
            5+ Years Building
          </div>
          <div
            className="intro__badge intro__badge--b"
            style={{ transform: `translate(${pos.x * 18}px, ${pos.y * 18}px)` }}
          >
            AI-Native Delivery
          </div>
        </motion.div>
      </div>
    </section>
  );
}
