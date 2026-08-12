import { SectionIntro } from "../ui/SectionIntro";
import { ProcessTimeline } from "../ui/ProcessTimeline";
import { Button } from "../ui/Button";

export function ProcessSection({ eyebrow, h2, body, steps, cta, tone = "" }) {
  return (
    <section className={`section process-section ${tone}`}>
      <div className="container">
        <SectionIntro eyebrow={eyebrow} heading={h2} body={body} />
        <ProcessTimeline steps={steps} />
        {cta && (
          <div style={{ marginTop: "var(--space-xl)" }}>
            <Button {...cta} variant={tone === "section--dark" ? "ghost-light" : "primary"} />
          </div>
        )}
      </div>
    </section>
  );
}
