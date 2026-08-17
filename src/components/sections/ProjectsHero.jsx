import { useRef } from "react";
import { motion } from "framer-motion";
import { StatsRow } from "../ui/StatsRow";
import { Marquee } from "../ui/Marquee";
import { ProjectsHeroScene3D } from "./ProjectsHeroScene3D";
import { useScrollParallax } from "../../lib/useScrollParallax";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ProjectsHero.css";

// Two soft glows drifting well behind everything else, at a fraction of the
// 3D scene's scroll speed — the slowest layer in the depth stack, so the
// whole hero reads as layered depth rather than the parallax living only
// inside the canvas.
function BackgroundGlow() {
  const [refA, yA] = useScrollParallax(22);
  const [refB, yB] = useScrollParallax(14);

  return (
    <div className="projects-hero__bg" aria-hidden="true">
      <motion.span ref={refA} className="projects-hero__glow is-a" style={{ y: yA }} />
      <motion.span ref={refB} className="projects-hero__glow is-b" style={{ y: yB }} />
    </div>
  );
}

// Word-by-word mask reveal — each word slides up out of its own clipped
// wrapper instead of the whole line fading as one block.
function KineticHeading({ text }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <h1 className="projects-hero__heading">{text}</h1>;
  }

  const words = text.split(" ");

  return (
    <h1 className="projects-hero__heading">
      {words.map((word, i) => (
        <span className="projects-hero__word-mask" key={`${word}-${i}`}>
          <motion.span
            className="projects-hero__word"
            initial={{ y: "115%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function ProjectsHero({ id, eyebrow, h1, body, stats, tickerItems }) {
  const reducedMotion = usePrefersReducedMotion();
  const initial = reducedMotion ? false : { opacity: 0, y: 22 };
  const sectionRef = useRef(null);

  return (
    <section id={id} className="projects-hero" ref={sectionRef}>
      <BackgroundGlow />

      <div className="container projects-hero__grid">
        <div className="projects-hero__content">
          <motion.span className="eyebrow" initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {eyebrow}
          </motion.span>

          <KineticHeading text={h1} />

          <motion.p
            className="projects-hero__body"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            {body}
          </motion.p>

          {stats && (
            <motion.div initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.62 }}>
              <StatsRow stats={stats} />
            </motion.div>
          )}
        </div>

        <ProjectsHeroScene3D sectionRef={sectionRef} />
      </div>

      {tickerItems && tickerItems.length > 0 && (
        <motion.div
          className="projects-hero__ticker"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
        >
          <Marquee items={tickerItems} speed={26} />
        </motion.div>
      )}
    </section>
  );
}
