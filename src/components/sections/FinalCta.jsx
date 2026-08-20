import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import birdImg from "../../assets/ara-bird.png";
import "./FinalCta.css";

// Signature moment 03: the bird returns to close the story. The rest of the
// page's motion (atmosphere blobs, marquees, count-ups) quiets down here --
// a single small perched bird settles beside the closing statement, a
// deliberately calmer echo of the hero's arrival rather than a repeat of it.
export function FinalCta({ heading, body, primaryCta, secondaryCta }) {
  return (
    <section className="section final-cta">
      <div className="final-cta__atmosphere" aria-hidden="true" />
      <div className="container final-cta__content">
        <Reveal className="final-cta__bird" direction="none" delay={0.1} duration={1}>
          <img src={birdImg} alt="" aria-hidden="true" width={440} height={726} />
        </Reveal>
        <Reveal as="h2">{heading}</Reveal>
        {body && (
          <Reveal as="p" delay={0.08}>
            {body}
          </Reveal>
        )}
        <Reveal className="final-cta__actions" delay={0.16}>
          {primaryCta && <Button {...primaryCta} variant="primary" data-cursor="Open" />}
          {secondaryCta && <Button {...secondaryCta} variant="outline" data-cursor="Chat" />}
        </Reveal>
      </div>
    </section>
  );
}
