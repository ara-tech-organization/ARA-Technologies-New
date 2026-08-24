import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import "./ProjectsHero.css";

// The whole Projects page is wrapped in .live-theme (see Projects.jsx), and
// this hero now follows the exact same pattern as the About/Services/
// Products/Contact heroes: aurora + grid-bg backdrop, eyebrow, plain
// heading, lead paragraph, pill CTA row.
export function ProjectsHero({ id, eyebrow, h1, body, primaryCta, secondaryCta }) {
  return (
    <section id={id} className="projects-hero">
      <div className="live-aurora" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className="live-grid-bg" aria-hidden="true" />

      <div className="container projects-hero__inner">
        <Reveal className="eyebrow">{eyebrow}</Reveal>

        <Reveal as="h1" className="projects-hero__heading" delay={0.06}>
          {h1}
        </Reveal>

        <Reveal as="p" className="projects-hero__body" delay={0.14}>
          {body}
        </Reveal>

        <Reveal className="projects-hero__actions" delay={0.22}>
          {primaryCta && <Button {...primaryCta} variant="primary" className="btn--shimmer" />}
          {secondaryCta && <Button {...secondaryCta} variant="outline" />}
        </Reveal>
      </div>
    </section>
  );
}
