import { Reveal } from "./Reveal";
import "./SectionIntro.css";

export function SectionIntro({ eyebrow, heading, body, align = "left", size = "md" }) {
  return (
    <div className={`section-intro section-intro--${align} section-intro--${size}`}>
      {eyebrow && (
        <Reveal className="eyebrow" duration={0.5}>
          {eyebrow}
        </Reveal>
      )}
      {heading && (
        <Reveal as="h2" className="section-intro__heading" delay={0.05}>
          {heading}
        </Reveal>
      )}
      {body && (
        <Reveal as="p" className="section-intro__body" delay={0.1}>
          {body}
        </Reveal>
      )}
    </div>
  );
}
