import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "../ui/Button";
import { StatBlock } from "../ui/StatBlock";
import { trustStats } from "../../data/brand";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import { useIsDesktop } from "../../lib/useIsDesktop";
import { HeroScene3D } from "./HeroScene3D";
import birdImg from "../../assets/ara-bird.png";
import "./PortalHero.css";

// "The bird enters the digital world": a real WebGL stage (see
// HeroScene3D.jsx) fills the whole hero as a full-bleed backdrop -- layered
// particle dust and the bird in continuous flight, looping above and around
// the centered copy rather than sharing a boxed-off column with it. The
// copy itself reveals progressively -- eyebrow, a word-by-word headline,
// body, actions, then the trust stats. Scrolling past the hero recedes the
// HTML content with a soft parallax/fade and feeds the same scroll progress
// into the 3D scene, no scroll-jacking.
const EASE = [0.16, 1, 0.3, 1];
const HEADLINE_STAGGER = 0.045;

const headlineContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: HEADLINE_STAGGER, delayChildren: 0.95 } },
};

const wordVariant = {
  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.65, ease: EASE } },
};

function Headline({ text }) {
  const words = text.split(" ");
  return (
    <motion.h1 className="portal-hero__headline" variants={headlineContainer} initial="hidden" animate="visible">
      {words.map((word, i) => (
        <span className="portal-hero__word" key={`${word}-${i}`}>
          <motion.span className="portal-hero__word-inner" variants={wordVariant}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}

// Shared by the reduced-motion fallback and mobile: the bird sits above a
// plain, non-choreographed content column with the full copy visible from
// the start. Mobile drops the cinematic entrance and cursor-tilt entirely --
// there's no pointer to react to, and the flight-in only reads well with the
// screen-width of travel a desktop viewport gives it.
function StaticHero({ hero, animated }) {
  const initial = animated ? { opacity: 0, y: 18 } : false;
  return (
    <section className="portal-hero portal-hero--static">
      <div className="portal-hero__atmosphere" aria-hidden="true" />
      <div className="container portal-hero__static-grid">
        <motion.div
          className="portal-hero__bird-static"
          initial={animated ? { opacity: 0, y: -24, scale: 0.9 } : false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <img src={birdImg} alt="" aria-hidden="true" width={440} height={726} />
        </motion.div>
        <motion.div
          className="portal-hero__content"
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <span className="eyebrow portal-hero__eyebrow">{hero.eyebrow}</span>
          <h1 className="portal-hero__headline portal-hero__headline--static">{hero.h1}</h1>
          <p className="portal-hero__body">{hero.body}</p>
          <div className="portal-hero__actions">
            {hero.primaryCta && <Button {...hero.primaryCta} variant="primary" data-cursor="Call" />}
            {hero.secondaryCta && <Button {...hero.secondaryCta} variant="outline" data-cursor="Chat" />}
          </div>
          <div className="portal-hero__stats">
            {trustStats.map((s) => (
              <StatBlock key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function PortalHero({ hero }) {
  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useIsDesktop(900);

  if (reducedMotion) {
    return <StaticHero hero={hero} animated={false} />;
  }

  if (!isDesktop) {
    return <StaticHero hero={hero} animated />;
  }

  return <HeroDesktop hero={hero} />;
}

function HeroDesktop({ hero }) {
  const wrapperRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ["start start", "end start"] });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.45]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const contentX = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <section className="portal-hero-wrapper" ref={wrapperRef}>
      <motion.div className="portal-hero" style={{ opacity: heroOpacity }}>
        <div className="portal-hero__atmosphere" aria-hidden="true" />
        <HeroScene3D scrollValue={() => scrollYProgress.get()} />

        <div className="container portal-hero__layout">
          <motion.div className="portal-hero__content" style={{ x: contentX, y: contentY }}>
            <motion.span
              className="eyebrow portal-hero__eyebrow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
            >
              {hero.eyebrow}
            </motion.span>

            <Headline text={hero.h1} />

            <motion.p
              className="portal-hero__body"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.35, ease: EASE }}
            >
              {hero.body}
            </motion.p>

            <motion.div
              className="portal-hero__actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5, ease: EASE }}
            >
              {hero.primaryCta && <Button {...hero.primaryCta} variant="primary" data-cursor="Call" />}
              {hero.secondaryCta && <Button {...hero.secondaryCta} variant="outline" data-cursor="Chat" />}
            </motion.div>

            <motion.div
              className="portal-hero__stats"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.65, ease: EASE }}
            >
              {trustStats.map((s) => (
                <StatBlock key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
              ))}
            </motion.div>
          </motion.div>
        </div>

        <div className="portal-hero__scroll-cue" aria-hidden="true">
          <span />
        </div>
      </motion.div>
    </section>
  );
}
