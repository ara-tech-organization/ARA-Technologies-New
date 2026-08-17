import { useState } from "react";
import { Reveal } from "../ui/Reveal";
import { accentAt } from "../../lib/accents";
import "./Industries.css";

function IndustriesGrid({ items }) {
  const [hovered, setHovered] = useState(null);
  return (
    <ul className="industries__grid" onMouseLeave={() => setHovered(null)}>
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item}
          delay={i * 0.03}
          className={`industries__item ${hovered !== null && hovered !== i ? "is-dim" : ""}`}
          onMouseEnter={() => setHovered(i)}
          style={{ "--item-accent": accentAt(i) }}
        >
          <span>{item}</span>
        </Reveal>
      ))}
    </ul>
  );
}

export function Industries({ eyebrow, h2, items }) {
  return (
    <section className="section section--soft industries">
      <div className="container">
        <div className="section-intro section-intro--sm">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {h2}
          </Reveal>
        </div>

        <IndustriesGrid items={items} />
      </div>
    </section>
  );
}
