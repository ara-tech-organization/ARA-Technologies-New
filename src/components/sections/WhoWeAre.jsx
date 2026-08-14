import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { ScrollText } from "../ui/ScrollText";
import { useScrollParallax } from "../../lib/useScrollParallax";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import whoWeAreImage from "../../assets/educonnect-hero-people.png";
import "./WhoWeAre.css";

export function WhoWeAre({ eyebrow, h2, body }) {
  const [imgRef, imgY] = useScrollParallax(24);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reducedMotion ? [1, 1, 1] : [1.1, 1.02, 1.08]);

  // Curtain-wipe reveal, scrubbed to scroll position (not an enter trigger) —
  // keeps it in lockstep with the same scroll-driven mechanism used by
  // ScrollText and the philosophy gallery, rather than a one-shot
  // IntersectionObserver animation.
  const { scrollYProgress: wipeProgress } = useScroll({ target: imgRef, offset: ["start 0.92", "start 0.4"] });
  const wipeInset = useTransform(wipeProgress, [0, 1], reducedMotion ? [0, 0] : [100, 0]);
  const clipPath = useTransform(wipeInset, (v) => `inset(0px 0px 0px ${v}%)`);

  const splitAt = body.indexOf(". ");
  const intro = splitAt === -1 ? body : body.slice(0, splitAt + 1);
  const rest = splitAt === -1 ? "" : body.slice(splitAt + 1).trim();

  return (
    <section className="section section--soft who-we-are">
      <div className="container">
        <div className="who-we-are__top">
          <div className="section-top who-we-are__top-row">
            <span className="index-num">01</span>
            <Reveal className="eyebrow">{eyebrow}</Reveal>
          </div>
          <Reveal as="h2" className="who-we-are__heading" delay={0.05}>
            {h2}
          </Reveal>
        </div>

        <div className="who-we-are__row">
          <div className="who-we-are__image-card">
            <div ref={imgRef} className="who-we-are__frame">
              <motion.div className="who-we-are__wipe" style={{ clipPath }}>
                <motion.img
                  className="who-we-are__image"
                  src={whoWeAreImage}
                  alt=""
                  style={{ y: imgY, scale }}
                />
              </motion.div>
            </div>
            <Reveal direction="none" delay={0.4} className="who-we-are__badge">
              <span className="who-we-are__badge-dot" />
              5+ Years Building
            </Reveal>
          </div>

          <div className="who-we-are__copy">
            <div className="who-we-are__intro">
              <ScrollText as="p" text={intro} />
            </div>
            {rest && (
              <Reveal as="p" delay={0.15} className="who-we-are__body">
                {rest}
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
