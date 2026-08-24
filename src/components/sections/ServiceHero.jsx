import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import "./ServiceHero.css";

export function ServiceHero({ eyebrow, h1, body, primaryCta, secondaryCta }) {
  return (
    <section className="service-hero">
      <div className="live-aurora" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className="live-grid-bg" aria-hidden="true" />

      <div className="container service-hero__inner">
        <Reveal className="eyebrow">{eyebrow}</Reveal>

        <Reveal as="h1" className="service-hero__heading" delay={0.06}>
          {h1}
        </Reveal>

        <Reveal as="p" className="service-hero__body" delay={0.14}>
          {body}
        </Reveal>

        <Reveal className="service-hero__actions" delay={0.22}>
          {primaryCta && <Button {...primaryCta} variant="primary" className="btn--shimmer" />}
          {secondaryCta && <Button {...secondaryCta} variant="outline" />}
        </Reveal>
      </div>
    </section>
  );
}
