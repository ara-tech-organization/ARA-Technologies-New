import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import "./AboutHero.css";

export function AboutHero({ eyebrow, h1, body, cta, secondaryCta }) {
  return (
    <section className="about-hero">
      <div className="live-aurora" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className="live-grid-bg" aria-hidden="true" />

      <div className="container about-hero__inner">
        <Reveal className="eyebrow">{eyebrow}</Reveal>

        <Reveal as="h1" className="about-hero__heading" delay={0.06}>
          {h1}
        </Reveal>

        <Reveal as="p" className="about-hero__body" delay={0.14}>
          {body}
        </Reveal>

        <Reveal className="about-hero__actions" delay={0.22}>
          {cta && <Button {...cta} variant="primary" className="btn--shimmer" />}
          {secondaryCta && <Button {...secondaryCta} variant="outline" />}
        </Reveal>
      </div>
    </section>
  );
}
