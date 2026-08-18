import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import "./FinalCta.css";

export function FinalCta({ heading, body, primaryCta, secondaryCta }) {
  return (
    <section className="section final-cta">
      <div className="final-cta__atmosphere" aria-hidden="true" />
      <div className="container final-cta__content">
        <Reveal as="h2">{heading}</Reveal>
        {body && (
          <Reveal as="p" delay={0.08}>
            {body}
          </Reveal>
        )}
        <Reveal className="final-cta__actions" delay={0.16}>
          {primaryCta && <Button {...primaryCta} variant="primary" />}
          {secondaryCta && <Button {...secondaryCta} variant="outline" />}
        </Reveal>
      </div>
    </section>
  );
}
