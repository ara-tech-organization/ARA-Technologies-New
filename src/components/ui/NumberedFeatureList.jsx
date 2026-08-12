import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import { accentAt } from "../../lib/accents";
import "./NumberedFeatureList.css";

export function NumberedFeatureList({ items, columns = 2 }) {
  return (
    <div className={`feature-list feature-list--cols-${columns}`}>
      {items.map((item, i) => (
        <Reveal
          as="div"
          className="feature-list__row"
          delay={i * 0.06}
          key={item.title}
          style={{ "--item-accent": accentAt(i) }}
        >
          <span className="feature-list__index">{String(i + 1).padStart(2, "0")}</span>
          <div className="feature-list__body">
            <h3 className="feature-list__title">
              {item.title}
              {item.metric && <span className="feature-list__metric">{item.metric}</span>}
            </h3>
            <p>{item.body}</p>
            {item.to && (
              <Link className="feature-list__link" to={item.to}>
                Learn more →
              </Link>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
