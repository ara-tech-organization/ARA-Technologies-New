import { SectionIntro } from "../ui/SectionIntro";
import { NumberedFeatureList } from "../ui/NumberedFeatureList";
import "./Differentiators.css";

export function Differentiators({ eyebrow, h2, body, items }) {
  return (
    <section className="section differentiators">
      <div className="container">
        <SectionIntro eyebrow={eyebrow} heading={h2} body={body} />
        <NumberedFeatureList items={items} columns={3} />
      </div>
    </section>
  );
}
