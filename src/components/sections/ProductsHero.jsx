import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import "./ProductsHero.css";

export function ProductsHero({ eyebrow, h1, body, primaryCta, secondaryCta }) {
  return (
    <section className="products-hero">
      <div className="live-aurora" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className="live-grid-bg" aria-hidden="true" />

      <div className="container products-hero__inner">
        <Reveal className="eyebrow">{eyebrow}</Reveal>

        <Reveal as="h1" className="products-hero__heading" delay={0.06}>
          {h1}
        </Reveal>

        <Reveal as="p" className="products-hero__body" delay={0.14}>
          {body}
        </Reveal>

        <Reveal className="products-hero__actions" delay={0.22}>
          {primaryCta && <Button {...primaryCta} variant="primary" className="btn--shimmer" />}
          {secondaryCta && <Button {...secondaryCta} variant="outline" />}
        </Reveal>
      </div>
    </section>
  );
}
