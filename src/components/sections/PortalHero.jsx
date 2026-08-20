import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { StatBlock } from "../ui/StatBlock";
import { trustStats, brand } from "../../data/brand";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import { useIsDesktop } from "../../lib/useIsDesktop";
import { useTypewriter } from "../../lib/useTypewriter";
import { HeroVideo } from "./HeroVideo";
import heroVideoSrc from "./HeroVideo.mp4";
import "./PortalHero.css";

// The video is the whole hero background (not boxed into a column); the
// copy sits on top of it, aligned left, with a faint light wash over the
// whole video (see .portal-hero__wash) for a touch of separation without
// going back to a directional scrim. On desktop the headline types itself
// out character by character (see useTypewriter) instead of just fading
// in, and the video isn't playing on its own -- horizontal mouse movement
// scrubs it like a timeline (see HeroVideo.jsx). Reduced motion / mobile
// drop both: the full headline is visible immediately and the video just
// autoplays a quiet loop (muted, no scrub) instead of tracking the
// pointer.
const EASE = [0.16, 1, 0.3, 1];

// Splits the headline into a black lead-in and a red accent phrase, e.g.
// "Transforming Businesses in Thanjavur with AI-Driven Technology" ->
// black up to "AI-Driven", red from there on. Works against a partial
// (still-typing) string too -- indexOf just won't match until the whole
// marker word has been typed, so it reads as black-then-red as it types
// rather than needing the full string up front.
const HEADLINE_ACCENT_MARKER = "AI-Driven";

function TwoToneHeadline({ text }) {
  const markerIndex = text.indexOf(HEADLINE_ACCENT_MARKER);
  if (markerIndex === -1) return text;

  return (
    <>
      {text.slice(0, markerIndex)}
      <span className="portal-hero__headline-accent">{text.slice(markerIndex)}</span>
    </>
  );
}

function Pills({ hero }) {
  return (
    <div className="portal-hero__pills">
      {hero.primaryCta && (
        <PillLink cta={hero.primaryCta} variant="primary" dataCursor="Call" />
      )}
      {hero.secondaryCta && (
        <PillLink cta={hero.secondaryCta} variant="outline" dataCursor="Chat" />
      )}
    </div>
  );
}

function resolveHref(type) {
  if (type === "phone") return brand.phoneHref;
  if (type === "whatsapp") return brand.whatsappHref;
  return undefined;
}

function PillLink({ cta, variant, dataCursor }) {
  const className = `portal-hero__pill portal-hero__pill--${variant}`;

  if (cta.to) {
    return (
      <Link to={cta.to} className={className} data-cursor={dataCursor}>
        {cta.label}
      </Link>
    );
  }

  const href = resolveHref(cta.type);
  return (
    <a
      href={href}
      target={cta.type === "whatsapp" ? "_blank" : undefined}
      rel={cta.type === "whatsapp" ? "noreferrer" : undefined}
      className={className}
      data-cursor={dataCursor}
    >
      {cta.label}
    </a>
  );
}

// Shared by the reduced-motion fallback and mobile: full copy visible from
// the start, video autoplaying a quiet loop instead of scrubbing.
function StaticHero({ hero, animated }) {
  const initial = animated ? { opacity: 0, y: 18 } : false;
  return (
    <section className="portal-hero portal-hero--static">
      <video
        className="portal-hero__video"
        src={heroVideoSrc}
        muted
        playsInline
        autoPlay={animated}
        loop={animated}
        preload="auto"
        aria-hidden="true"
      />
      <div className="portal-hero__wash" aria-hidden="true" />

      <div className="container">
        <motion.div
          className="portal-hero__content"
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <span className="eyebrow portal-hero__eyebrow">{hero.eyebrow}</span>
          <h1 className="portal-hero__headline">
            <TwoToneHeadline text={hero.h1} />
          </h1>
          <p className="portal-hero__body">{hero.body}</p>
          <Pills hero={hero} />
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
  const { displayed, done } = useTypewriter(hero.h1);

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.45]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -26]);

  return (
    <section className="portal-hero-wrapper" ref={wrapperRef}>
      <motion.div className="portal-hero" style={{ opacity: heroOpacity }}>
        <HeroVideo className="portal-hero__video" />
        <div className="portal-hero__wash" aria-hidden="true" />

        <div className="container">
          <motion.div className="portal-hero__content" style={{ y: contentY }}>
            <motion.span
              className="eyebrow portal-hero__eyebrow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
            >
              {hero.eyebrow}
            </motion.span>

            <h1 className="portal-hero__headline">
              <TwoToneHeadline text={displayed} />
              {!done && <span className="portal-hero__cursor" aria-hidden="true" />}
            </h1>

            <motion.p
              className="portal-hero__body"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
            >
              {hero.body}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
            >
              <Pills hero={hero} />
            </motion.div>

            <motion.div
              className="portal-hero__stats"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65, ease: EASE }}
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
