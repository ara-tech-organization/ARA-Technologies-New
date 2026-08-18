import { Reveal } from "./Reveal";
import { accentAt } from "../../lib/accents";
import "./TechStackGrid.css";

export function TechStackGrid({ groups }) {
  return (
    <div className="tech-grid">
      {groups.map((group, i) => (
        <Reveal
          as="div"
          className="tech-grid__card"
          delay={i * 0.05}
          key={group.title}
          style={{ "--item-accent": accentAt(i) }}
        >
          <h4>{group.title}</h4>
          <ul className="tech-grid__chips">
            {group.items.map((item) => (
              <li key={item} className="tech-grid__chip">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
