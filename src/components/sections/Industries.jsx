import { Reveal } from "../ui/Reveal";
import { INDUSTRY_ICONS, DEFAULT_INDUSTRY_ICON } from "../../lib/industryIcons";
import "./Industries.css";

export function Industries({ eyebrow, h2, body, items }) {
  return (
    <section id="industries" className="section industries" style={{ scrollMarginTop: "6rem" }}>
      <div className="container">
        <div className="live-section-head">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {h2}
          </Reveal>
          {body && (
            <Reveal as="p" className="live-lead" delay={0.1}>
              {body}
            </Reveal>
          )}
        </div>

        <div className="industries__grid">
          {items.map((item, i) => (
            <Reveal key={item.name} delay={(i % 4) * 0.05} className="industries__card" data-cursor-hide="true">
              <span className="industries__icon">{INDUSTRY_ICONS[item.name] || DEFAULT_INDUSTRY_ICON}</span>
              <h3 className="industries__name">{item.name}</h3>

              <div className="industries__detail">
                <div className="industries__detail-inner">
                  <p>
                    <strong>Challenge: </strong>
                    {item.challenge}
                  </p>
                  <p>
                    <strong>ARA solution: </strong>
                    {item.solution}
                  </p>
                  {item.tags && (
                    <ul className="industries__tags">
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
