import { Reveal } from "../ui/Reveal";
import "./ContactHero.css";

export function ContactHero({ eyebrow, h1, body }) {
  return (
    <section className="contact-hero">
      <div className="live-aurora" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className="live-grid-bg" aria-hidden="true" />

      <div className="container contact-hero__inner">
        <Reveal className="eyebrow">{eyebrow}</Reveal>

        <Reveal as="h1" className="contact-hero__heading" delay={0.06}>
          {h1}
        </Reveal>

        <Reveal as="p" className="contact-hero__body" delay={0.14}>
          {body}
        </Reveal>
      </div>
    </section>
  );
}
