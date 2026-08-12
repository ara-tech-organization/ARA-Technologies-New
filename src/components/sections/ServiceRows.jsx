import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import { accentAt } from "../../lib/accents";
import "./ServiceRows.css";

export function ServiceRows({ services }) {
  return (
    <div className="service-rows">
      {services.map((service, i) => (
        <Reveal
          as="article"
          className="service-row"
          key={service.title}
          delay={0.04}
          style={{ "--item-accent": accentAt(i) }}
        >
          <div className="service-row__head">
            <span className="service-row__index">{String(i + 1).padStart(2, "0")}</span>
            <span className="service-row__tag">{service.tag}</span>
          </div>
          <div className="service-row__body">
            <h2>{service.title}</h2>
            <p>{service.body}</p>
            <ul className="service-row__bullets">
              {service.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Link className="service-row__cta" to={service.to}>
              Explore Service
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3.5 12.5 12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
