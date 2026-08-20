import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { useParallax } from "../../lib/useParallax";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import aboutImg from "../../assets/About.png";
import "./Intro.css";

// Intro is the hero's handoff partner: as the hero recedes (see
// PortalHero.jsx), this section's visual card slides in from the right as
// the counter-move. It's tied to this section's own scroll progress (not
// the hero's) so the motion completes as the section settles into view and
// ordinary vertical scrolling continues after.
export function Intro({ eyebrow, h2, body, cta }) {
  const [ref, pos] = useParallax();
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.4"] });

  const visualX = useTransform(scrollYProgress, [0, 1], [180, 0]);
  const visualOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="section intro" ref={ref}>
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
            <img className="intro__card-img" src={aboutImg} alt="" />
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
