import { SectionIntro } from "../ui/SectionIntro";
import { ProcessTimeline } from "../ui/ProcessTimeline";
import { Button } from "../ui/Button";
import "./ProcessSection.css";

export function ProcessSection({ eyebrow, h2, body, steps, cta, tone = "", variant }) {
  return (
    <section className={`section process-section ${tone}`}>
      <div className="container">
        <SectionIntro eyebrow={eyebrow} heading={h2} body={body} />
        <ProcessTimeline steps={steps} variant={variant} />
        {cta && (
          <div style={{ marginTop: "var(--space-xl)", display: "flex", justifyContent: "center" }}>
            <Button {...cta} variant={tone === "section--dark" ? "ghost-light" : "primary"} />
          </div>
        )}
      </div>
    </section>
  );
}
