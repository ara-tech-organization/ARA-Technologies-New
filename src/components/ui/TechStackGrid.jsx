import { Reveal } from "./Reveal";
import "./TechStackGrid.css";

export function TechStackGrid({ groups }) {
  return (
    <div className="tech-grid">
      {groups.map((group, i) => (
        <Reveal as="div" className="tech-grid__group" delay={i * 0.05} key={group.title}>
          <h4>{group.title}</h4>
          <p>{group.items.join(", ")}</p>
        </Reveal>
      ))}
    </div>
  );
}
