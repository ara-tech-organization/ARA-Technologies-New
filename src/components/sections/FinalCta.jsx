import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import "./FinalCta.css";

export function FinalCta({ heading, body, primaryCta, secondaryCta }) {
  return (
    <section className="section final-cta">
      <div className="container">
        <Reveal className="final-cta__card">
          <span className="final-cta__glow final-cta__glow--a" aria-hidden="true" />
          <span className="final-cta__glow final-cta__glow--b" aria-hidden="true" />

          <div className="final-cta__content">
            <div className="final-cta__text">
              <h2>{heading}</h2>
              {body && <p>{body}</p>}
            </div>

            <div className="final-cta__actions">
              {primaryCta && <Button {...primaryCta} variant="light" data-cursor="Open" />}
              {secondaryCta && <Button {...secondaryCta} variant="primary" className="btn--shimmer" data-cursor="Chat" />}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
