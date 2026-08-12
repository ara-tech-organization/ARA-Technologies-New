import { motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { useParallax } from "../../lib/useParallax";
import { useScrollParallax } from "../../lib/useScrollParallax";
import "./Intro.css";

export function Intro({ eyebrow, h2, body, cta }) {
  const [ref, pos] = useParallax();
  const [scrollRef, scrollY] = useScrollParallax(30);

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

        <Reveal as="div" direction="left" delay={0.1} className="intro__visual">
          <motion.div ref={scrollRef} style={{ y: scrollY }}>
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
        </Reveal>
      </div>
    </section>
  );
}
