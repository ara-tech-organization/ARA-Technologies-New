import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import { accentAt } from "../../lib/accents";
import "./ServiceMap.css";

export function ServiceMap({ eyebrow, h2, body, items }) {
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
          {items.map((item, i) => (
            <Reveal
              as="div"
              key={item.title}
              delay={i * 0.06}
              className="service-map__card"
              style={{ "--item-accent": accentAt(i) }}
            >
              <div className="service-map__card-top">
                <span className="service-map__card-index">{item.index}</span>
                <span className="service-map__tag">{item.tag}</span>
              </div>

              <h3 className="service-map__card-title">{item.title}</h3>
              <p className="service-map__card-body">{item.body}</p>

              <span className="service-map__card-cta" aria-hidden="true">
                Explore Service
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.5 12.5 12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <Link
                className="service-map__card-link"
                to={item.to}
                aria-label={`Explore ${item.title}`}
                data-cursor="Explore"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
