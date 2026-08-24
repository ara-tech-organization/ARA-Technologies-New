import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import { accentAt } from "../../lib/accents";
import { SERVICE_ICONS } from "../../lib/serviceIcons";

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3.5 12.5 12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ServiceIndex({ services }) {
  return (
    <div className="live-card-grid">
      {services.map((service, i) => (
        <Reveal key={service.title} delay={(i % 3) * 0.06}>
          <article className="live-card" style={{ "--item-accent": accentAt(i) }}>
            <div className="live-card__top">
              <span className="live-card__icon">{SERVICE_ICONS[i % SERVICE_ICONS.length]}</span>
              <span className="live-card__tag">{service.tag}</span>
            </div>

            <h3 className="live-card__title">{service.title}</h3>
            <p className="live-card__body">{service.body}</p>

            <ul className="live-card__list">
              {service.bullets.slice(0, 4).map((b) => (
                <li key={b}>{b.split(" — ")[0]}</li>
              ))}
            </ul>

            <Link className="live-card__link" to={service.to} data-cursor="Explore">
              Explore service
              <Arrow />
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
