import { Reveal } from "../ui/Reveal";
import { ServiceIndex } from "./ServiceIndex";
import "./ServiceMap.css";

// Reuses the /services page's interactive rail-and-panel component instead
// of a card grid or plain list: a sticky numbered rail on the left swaps a
// large panel on the right as each service is selected (falls back to the
// accordion version on narrow viewports -- see ServiceIndex.jsx).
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

        <ServiceIndex services={items} />
      </div>
    </section>
  );
}
