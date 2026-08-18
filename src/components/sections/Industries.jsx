import { Reveal } from "../ui/Reveal";
import { redShadeAt } from "../../lib/accents";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./Industries.css";

function IndustryRow({ items, direction, startIndex }) {
  const doubled = [...items, ...items];
  return (
    <div className="industries__row" aria-hidden={direction === "right" ? "true" : undefined}>
      <div className={`industries__track industries__track--${direction}`}>
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="industries__pill"
            style={{ "--item-accent": redShadeAt(startIndex + (i % items.length)) }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Industries({ eyebrow, h2, items }) {
  const reducedMotion = usePrefersReducedMotion();
  const mid = Math.ceil(items.length / 2);
  const rowA = items.slice(0, mid);
  const rowB = items.slice(mid);

  return (
    <section className="section industries">
      <div className="container">
        <div className="section-intro section-intro--sm">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {h2}
          </Reveal>
        </div>
      </div>

      {reducedMotion ? (
        <div className="container">
          <ul className="industries__static">
            {items.map((item, i) => (
              <li key={item} className="industries__pill" style={{ "--item-accent": redShadeAt(i) }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <Reveal as="div" className="industries__marquee" delay={0.1}>
          <IndustryRow items={rowA} direction="left" startIndex={0} />
          <IndustryRow items={rowB} direction="right" startIndex={mid} />
        </Reveal>
      )}
    </section>
  );
}
