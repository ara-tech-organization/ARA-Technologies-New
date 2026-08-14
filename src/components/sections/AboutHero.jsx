import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { StatBlock } from "../ui/StatBlock";
import { trustStats } from "../../data/brand";
import { aboutPhilosophy } from "../../data/about";
import "./AboutHero.css";

function AboutHeading({ h1 }) {
  const words = h1.split(" ");
  const splitAt = Math.ceil(words.length / 2);
  const lineOne = words.slice(0, splitAt).join(" ");
  const lineTwo = words.slice(splitAt).join(" ");

  return (
    <h1 className="about-hero__heading">
      <span className="about-hero__line">{lineOne}</span>
      <span className="about-hero__line is-accent">{lineTwo}</span>
    </h1>
  );
}

export function AboutHero({ eyebrow, h1, body, cta }) {
  const [projectsStat, , , satisfactionStat] = trustStats;

  return (
    <section className="about-hero">
      <div className="container about-hero__grid">
        <div className="about-hero__col">
          <Reveal className="eyebrow">{eyebrow}</Reveal>

          <Reveal delay={0.06}>
            <AboutHeading h1={h1} />
          </Reveal>

          <Reveal as="p" className="about-hero__body" delay={0.14}>
            {body}
          </Reveal>

          <Reveal className="about-hero__callout" delay={0.2}>
            <div className="about-hero__callout-stat">
              <span className="about-hero__callout-value">
                {projectsStat.value}
                {projectsStat.suffix}
              </span>
              <span className="about-hero__callout-label">{projectsStat.label}</span>
            </div>
            <ul className="about-hero__callout-list">
              {aboutPhilosophy.items.map((item) => (
                <li key={item.title}>{item.title}</li>
              ))}
            </ul>
          </Reveal>

          {cta && (
            <Reveal delay={0.28}>
              <Button {...cta} variant="primary" />
            </Reveal>
          )}
        </div>

        <Reveal direction="pop" delay={0.15} className="about-hero__col-visual">
          <div className="about-hero__visual-panel" aria-hidden="true" />
          <div className="about-hero__visual-card">
            <StatBlock value={satisfactionStat.value} suffix={satisfactionStat.suffix} label={satisfactionStat.label} />
          </div>
          <div className="about-hero__visual-badge">
            <span className="about-hero__badge-dot" />
            5+ years in the making
          </div>
        </Reveal>
      </div>
    </section>
  );
}
