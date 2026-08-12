import { useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import { accentAt } from "../../lib/accents";
import "./ServiceMap.css";

export function ServiceMap({ eyebrow, h2, body, items }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <section className="section service-map">
      <div className="container">
        <div className="section-intro section-intro--sm">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {h2}
          </Reveal>
          <Reveal as="p" delay={0.1}>
            {body}
          </Reveal>
        </div>

        <div className="service-map__grid">
          <ul className="service-map__list">
            {items.map((item, i) => (
              <li key={item.title} style={{ "--item-accent": accentAt(i) }}>
                <button
                  className={`service-map__item ${active === i ? "is-active" : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span className="service-map__index">{item.index}</span>
                  <span className="service-map__title">{item.title}</span>
                  <span className="service-map__tag">{item.tag}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="service-map__visual" style={{ "--item-accent": accentAt(active) }}>
            <div className="service-map__panel">
              <span className="service-map__panel-tag">{current.tag}</span>
              <h3>{current.title}</h3>
              <p>{current.body}</p>
              <Link className="service-map__cta" to={current.to}>
                Explore Service
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3.5 12.5 12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <div className="service-map__panel-deco" aria-hidden="true">
                <span className="service-map__ring service-map__ring--1" />
                <span className="service-map__ring service-map__ring--2" />
                <span className="service-map__dot" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
