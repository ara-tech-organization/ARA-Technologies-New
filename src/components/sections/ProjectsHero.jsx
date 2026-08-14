import { motion } from "framer-motion";
import { StatsRow } from "../ui/StatsRow";
import { Marquee } from "../ui/Marquee";
import { useParallax } from "../../lib/useParallax";
import { useScrollParallax } from "../../lib/useScrollParallax";
import { useTilt } from "../../lib/useTilt";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ProjectsHero.css";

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

// Bento collage — real project screenshots in an asymmetric static grid,
// each tile tilting toward the pointer on hover. No auto-motion; the "wow"
// comes from the layout and per-tile depth response, not a moving loop.
function BentoTile({ item, index }) {
  const tiltRef = useTilt({ max: 6, scale: 1.02 });
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      ref={tiltRef}
      className="projects-hero__bento-tile"
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.35 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <img src={item.image} alt="" loading="lazy" />
    </motion.div>
  );
}

function HeroBento({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="projects-hero__bento" aria-hidden="true">
      {items.map((item, i) => (
        <BentoTile key={item.name} item={item} index={i} />
      ))}
    </div>
  );
}

export function ProjectsHero({ id, eyebrow, h1, body, stats, tickerItems, deckItems, ghostLabel = "150+" }) {
  const reducedMotion = usePrefersReducedMotion();
  const initial = reducedMotion ? false : { opacity: 0, y: 22 };
  const [fieldRef, pos] = useParallax();
  const [ghostRef, ghostY] = useScrollParallax(70);

  const fieldStyle = reducedMotion
    ? undefined
    : {
        "--px": pos.x.toFixed(3),
        "--py": pos.y.toFixed(3),
      };

  return (
    <section id={id} className="projects-hero" ref={fieldRef}>
      <div className="projects-hero__field" style={fieldStyle} aria-hidden="true">
        <span className="projects-hero__orb projects-hero__orb--a" />
        <span className="projects-hero__orb projects-hero__orb--b" />
        <span className="projects-hero__orb projects-hero__orb--c" />
      </div>
      <motion.span
        ref={ghostRef}
        className="ghost-num projects-hero__ghost-num"
        style={{ y: ghostY }}
        aria-hidden="true"
      >
        {ghostLabel}
      </motion.span>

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

        <HeroBento items={deckItems} />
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
