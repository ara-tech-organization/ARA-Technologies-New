import { Reveal } from "../ui/Reveal";
import { accentAt } from "../../lib/accents";
import "./FeaturedWorkList.css";

export function FeaturedWorkList({ items }) {
  return (
    <div className="featured-work">
      {items.map((item, i) => (
        <Reveal
          as="div"
          className="featured-work__row"
          delay={i * 0.05}
          key={item.name}
          style={{ "--item-accent": accentAt(i) }}
        >
          <a href={item.url} target="_blank" rel="noreferrer" className="featured-work__link">
            <span className="featured-work__index">{String(i + 1).padStart(2, "0")}</span>
            <div className="featured-work__main">
              <span className="featured-work__category">{item.category}</span>
              <h3>{item.name}</h3>
            </div>
            <span className="featured-work__arrow" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                <path d="M3.5 12.5 12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}
