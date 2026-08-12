import { Reveal } from "../ui/Reveal";
import "./VisionMission.css";

export function VisionMission({ items }) {
  return (
    <section className="section section--dark vision-mission">
      <div className="container vision-mission__grid">
        {items.map((item, i) => (
          <Reveal as="div" key={item.h2} delay={i * 0.1} className="vision-mission__block">
            <span className="vision-mission__num">{String(i + 1).padStart(2, "0")}</span>
            <h2>{item.h2}</h2>
            <p>{item.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
