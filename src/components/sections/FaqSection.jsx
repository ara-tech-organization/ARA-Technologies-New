import { Reveal } from "../ui/Reveal";
import { Accordion } from "../ui/Accordion";
import "./FaqSection.css";

export function FaqSection({ eyebrow = "FAQ", heading = "Frequently Asked Questions", items }) {
  return (
    <section className="section faq-section">
      <div className="container faq-section__grid">
        <div className="faq-section__side">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {heading}
          </Reveal>
        </div>
        <div className="faq-section__main">
          <Accordion items={items} />
        </div>
      </div>
    </section>
  );
}
