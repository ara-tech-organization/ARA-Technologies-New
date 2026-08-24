import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import aboutImg from "@/assets/About.png";
import "./Intro.css";

export function Intro({ eyebrow, h2, body, cta }) {
  return (
    <section className="section intro">
      <div className="container intro__grid">
        <div className="intro__text">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {h2}
          </Reveal>
          <Reveal as="p" delay={0.1}>
            {body}
          </Reveal>
          {cta && (
            <Reveal delay={0.15}>
              <Button label={cta.label} to={cta.to} variant="outline" />
            </Reveal>
          )}
        </div>

        <Reveal direction="right" delay={0.1} className="intro__visual">
          <img className="intro__card-img" src={aboutImg} alt="" />
        </Reveal>
      </div>
    </section>
  );
}
