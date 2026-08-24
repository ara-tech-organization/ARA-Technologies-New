import { SectionIntro } from "../ui/SectionIntro";
import { TechStackGrid } from "../ui/TechStackGrid";
import "./TechStackSection.css";

export function TechStackSection({ eyebrow, h2, body, groups, variant }) {
  return (
    <section className="section tech-stack-section">
      <div className="container">
        <SectionIntro eyebrow={eyebrow} heading={h2} body={body} align={variant === "plain" ? "left" : "center"} />
        <TechStackGrid groups={groups} variant={variant} />
      </div>
    </section>
  );
}
