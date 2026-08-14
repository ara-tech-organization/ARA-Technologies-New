import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import "./Gratitude.css";

function QuoteMark() {
  return (
    <svg width="42" height="32" viewBox="0 0 42 32" fill="none" aria-hidden="true">
      <path
        d="M0 32V20.6C0 8.9 6.2 1.7 17.4 0l1.9 4.6C11.9 6.7 8.6 11 8.6 16.6h9V32H0Zm23 0V20.6C23 8.9 29.2 1.7 40.4 0l1.9 4.6c-7.4 2.1-10.7 6.4-10.7 12v1.4L23 32Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Gratitude({ id, heading, body, quote, finalLine, cta }) {
  return (
    <section id={id} className="section gratitude">
      <div className="gratitude__texture" aria-hidden="true" />
      <div className="gratitude__glow" aria-hidden="true" />
      <div className="container gratitude__grid">
        <div className="gratitude__intro">
          <Reveal as="h2">{heading}</Reveal>
          <Reveal as="p" className="gratitude__body" delay={0.06}>
            {body}
          </Reveal>
          <Reveal delay={0.18}>
            <Button {...cta} variant="primary" data-cursor="Let's Talk" />
          </Reveal>
        </div>

        <Reveal direction="left" delay={0.1} className="gratitude__card">
          <span className="gratitude__mark">
            <QuoteMark />
          </span>
          <blockquote className="gratitude__quote">{quote}</blockquote>
          <p className="gratitude__final-line">{finalLine}</p>
        </Reveal>
      </div>
    </section>
  );
}
