import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import "./Gratitude.css";

export function Gratitude({ heading, body, quote, finalLine, cta }) {
  return (
    <section className="section gratitude">
      <div className="gratitude__glow" aria-hidden="true" />
      <div className="container gratitude__content">
        <Reveal as="h2">{heading}</Reveal>
        <Reveal as="p" className="gratitude__body" delay={0.06}>
          {body}
        </Reveal>
        <Reveal as="blockquote" className="gratitude__quote" delay={0.12}>
          “{quote}”
        </Reveal>
        <Reveal as="p" className="gratitude__final-line" delay={0.18}>
          {finalLine}
        </Reveal>
        <Reveal delay={0.24}>
          <Button {...cta} variant="ghost-light" />
        </Reveal>
      </div>
    </section>
  );
}
