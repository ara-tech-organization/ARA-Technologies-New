import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { Button } from "../ui/Button";
import { StatBlock } from "../ui/StatBlock";
import { trustStats } from "../../data/brand";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import { useIsDesktop } from "../../lib/useIsDesktop";
import heroImg from "../../assets/hero.png";
import "./PortalHero.css";

// The laptop opens the hero large and centered (a dominant product visual,
// no content competing with it yet). Scroll is the only thing that moves
// it: it holds briefly, then travels center -> right while scaling down,
// and settles for the rest of the hero. The existing hero copy fades/lifts
// in over the same travel window, so scrolling reads as "the laptop is
// moving out of the way to reveal the content" rather than a hard swap.
const LAPTOP_HOLD_END = 0.1;
const LAPTOP_TRAVEL_END = 0.82;

function useRevealMotion(scrollYProgress, from, to) {
  const opacity = useTransform(scrollYProgress, [from, to], [0, 1]);
  const y = useTransform(scrollYProgress, [from, to], [26, 0]);
  return { opacity, y };
}

// Decorative-only, aria-hidden: a few translucent floating spheres and faint
// drifting particles — a minimal, slow-moving technology atmosphere behind
// the laptop, all CSS transform/opacity so it stays GPU-cheap (no images, no
// WebGL). The earlier orbital rings were removed per feedback.
function AtmosphereExtras() {
  return (
    <>
      <span className="portal-hero__sphere portal-hero__sphere--a" aria-hidden="true" />
      <span className="portal-hero__sphere portal-hero__sphere--b" aria-hidden="true" />
      <span className="portal-hero__sphere portal-hero__sphere--c" aria-hidden="true" />
      <span className="portal-hero__particle" aria-hidden="true" />
      <span className="portal-hero__particle" aria-hidden="true" />
      <span className="portal-hero__particle" aria-hidden="true" />
      <span className="portal-hero__particle" aria-hidden="true" />
    </>
  );
}

// Shared by the reduced-motion fallback and mobile: a plain, non-pinned
// two-column-on-desktop/stacked-on-mobile layout with the full copy visible
// from the start. Mobile drops the scroll-pinned laptop choreography
// entirely — there isn't enough width for a dominant laptop beside the full
// hero copy without one covering the other, and forcing the desktop
// mechanic into a narrow viewport would mean clipping content inside the
// pinned frame. A light mount fade-in keeps it from feeling totally inert.
function StaticHero({ hero, animated }) {
  const initial = animated ? { opacity: 0, y: 18 } : false;
  return (
    <section className="portal-hero portal-hero--static">
      <div className="portal-hero__atmosphere" aria-hidden="true" />
      <AtmosphereExtras />
      <div className="container portal-hero__static-grid">
        <motion.div
          className="portal-hero__content"
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow portal-hero__eyebrow">{hero.eyebrow}</span>
          <h1 className="portal-hero__headline">{hero.h1}</h1>
          <p className="portal-hero__body">{hero.body}</p>
          <div className="portal-hero__actions">
            {hero.primaryCta && <Button {...hero.primaryCta} variant="primary" />}
            {hero.secondaryCta && <Button {...hero.secondaryCta} variant="outline" />}
          </div>
          <div className="portal-hero__stats">
            {trustStats.map((s) => (
              <StatBlock key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </motion.div>
        <motion.div
          className="portal-hero__laptop-static"
          initial={animated ? { opacity: 0, scale: 0.94 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <img src={heroImg} alt="ARA Technologies" width={1536} height={1024} />
        </motion.div>
      </div>
    </section>
  );
}

export function PortalHero({ hero }) {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useIsDesktop(900);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress: rawScrollProgress } = useScroll({ target: wrapperRef, offset: ["start start", "end end"] });

  // Framer's scroll-linked motion values carry an internal "accelerate" flag
  // that can opt narrow-range useTransform calls into a native CSS
  // scroll-timeline path — which, for several overlapping mid-range reveal
  // windows off the same source, was producing values that ramped up then
  // incorrectly decayed back toward 0 well before the scroll actually
  // reversed. Mirroring into a plain motion value (no such flag) forces the
  // normal, always-correct JS-computed interpolation for every transform
  // derived from it below.
  const scrollYProgress = useMotionValue(0);
  useEffect(() => {
    const unsub = rawScrollProgress.on("change", (v) => scrollYProgress.set(v));
    return unsub;
  }, [rawScrollProgress, scrollYProgress]);

  const laptopX = useTransform(
    scrollYProgress,
    [0, LAPTOP_HOLD_END, LAPTOP_TRAVEL_END],
    ["-50%", "-50%", "calc(-50% + 16vw)"]
  );
  const laptopScale = useTransform(scrollYProgress, [0, LAPTOP_HOLD_END, LAPTOP_TRAVEL_END], [1, 1, 0.74]);
  const laptopRotate = useTransform(scrollYProgress, [0, LAPTOP_HOLD_END, LAPTOP_TRAVEL_END], [0, 0, -3]);
  const shadowOpacity = useTransform(scrollYProgress, [0, LAPTOP_TRAVEL_END], [0.6, 0.4]);

  // Background moves slowest, content a little faster, laptop the most —
  // the bg -> content -> laptop depth hierarchy.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0px", "-10px"]);

  // In the final stretch, the whole hero (background included) recedes —
  // scales down and dims a touch — right as the next section's rise begins,
  // so it visibly moves away behind the incoming panel instead of just
  // sitting flat underneath it.
  const heroRecedeScale = useTransform(scrollYProgress, [0.86, 1], [1, 0.94]);
  const heroRecedeOpacity = useTransform(scrollYProgress, [0.86, 1], [1, 0.55]);

  const eyebrowReveal = useRevealMotion(scrollYProgress, 0.14, 0.32);
  const headingReveal = useRevealMotion(scrollYProgress, 0.2, 0.42);
  const bodyReveal = useRevealMotion(scrollYProgress, 0.3, 0.52);
  const actionsReveal = useRevealMotion(scrollYProgress, 0.4, 0.6);
  const statsReveal = useRevealMotion(scrollYProgress, 0.48, 0.68);

  const handlePointerMove = (e) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ x, y });
  };

  const handlePointerLeave = () => setTilt({ x: 0, y: 0 });

  if (reducedMotion) {
    return <StaticHero hero={hero} animated={false} />;
  }

  if (!isDesktop) {
    return <StaticHero hero={hero} animated />;
  }

  return (
    <section className="portal-hero-wrapper" ref={wrapperRef}>
      <motion.div
        className="portal-hero"
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ scale: heroRecedeScale, opacity: heroRecedeOpacity }}
      >
        <motion.div className="portal-hero__atmosphere" style={{ y: bgY }} aria-hidden="true" />
        <AtmosphereExtras />

        <div className="container portal-hero__layout">
          <motion.div className="portal-hero__content" style={{ y: contentY }}>
            <motion.span className="eyebrow portal-hero__eyebrow" style={eyebrowReveal}>
              {hero.eyebrow}
            </motion.span>

            <motion.h1 className="portal-hero__headline" style={headingReveal}>
              {hero.h1}
            </motion.h1>

            <motion.p className="portal-hero__body" style={bodyReveal}>
              {hero.body}
            </motion.p>

            <motion.div className="portal-hero__actions" style={actionsReveal}>
              {hero.primaryCta && <Button {...hero.primaryCta} variant="primary" />}
              {hero.secondaryCta && <Button {...hero.secondaryCta} variant="outline" />}
            </motion.div>

            <motion.div className="portal-hero__stats" style={statsReveal}>
              {trustStats.map((s) => (
                <StatBlock key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="portal-hero__laptop-slot"
            style={{ x: laptopX, y: "-50%", scale: laptopScale, rotate: laptopRotate }}
          >
            <div
              className="portal-hero__laptop-inner"
              style={{ transform: `translate(${tilt.x * 8}px, ${tilt.y * 6}px) rotate(${tilt.x * 1}deg)` }}
            >
              <motion.div className="portal-hero__laptop-shadow" style={{ opacity: shadowOpacity }} aria-hidden="true" />
              <img className="portal-hero__laptop-img" src={heroImg} alt="ARA Technologies" width={1536} height={1024} />
            </div>
          </motion.div>
        </div>

        <div className="portal-hero__scroll-cue" aria-hidden="true">
          <span />
        </div>
      </motion.div>
    </section>
  );
}
