import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import { Reveal } from "./Reveal";
import { redShadeAt } from "../../lib/accents";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ProcessTimeline.css";

const WIDTH = 1200;
const HEIGHT = 200;
const AMP = 32;
const MID = HEIGHT / 2;
const X_MARGIN = 90;

function wavePoints(n) {
  const usable = WIDTH - X_MARGIN * 2;
  const step = usable / (n - 1);
  return Array.from({ length: n }, (_, i) => ({
    x: X_MARGIN + i * step,
    y: MID + (i % 2 === 0 ? -AMP : AMP),
  }));
}

function wavePath(points) {
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const cur = points[i];
    const cx1 = prev.x + (cur.x - prev.x) / 2;
    const cx2 = cur.x - (cur.x - prev.x) / 2;
    d += ` C ${cx1} ${prev.y} ${cx2} ${cur.y} ${cur.x} ${cur.y}`;
  }
  return d;
}

// Plain variant: a seamless hairline-divider grid of numbered steps (no
// wave path) — matches the live site's reference layout, used only where
// explicitly opted into (see Home.jsx) so the wave-timeline stays the
// default everywhere else (e.g. ServiceDetail).
function PlainProcessTimeline({ steps }) {
  return (
    <ol className="process-plain">
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 0.06} className="process-plain__item">
          <span className="process-plain__num">{String(i + 1).padStart(2, "0")}</span>
          <span className="process-plain__rule" aria-hidden="true" />
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function ProcessTimeline({ steps, variant }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const reveal = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const maskImage = useMotionTemplate`linear-gradient(90deg, #000 ${reveal}%, transparent ${reveal}%)`;

  if (variant === "plain") {
    return <PlainProcessTimeline steps={steps} />;
  }

  const points = wavePoints(steps.length);
  const d = wavePath(points);

  return (
    <div className="process-wave" ref={ref}>
      <div className="process-wave__track">
        <motion.div
          className="process-wave__svg-wrap"
          style={reducedMotion ? undefined : { WebkitMaskImage: maskImage, maskImage }}
        >
          <svg className="process-wave__svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" fill="none">
            <path d={d} className="process-wave__path" />
          </svg>
        </motion.div>

        {steps.map((step, i) => (
          <Reveal
            as="div"
            key={step.title}
            delay={i * 0.07}
            className={`process-wave__stop ${i % 2 === 0 ? "is-top" : "is-bottom"}`}
            style={{
              "--item-accent": redShadeAt(i),
              "--stop-left": `${(points[i].x / WIDTH) * 100}%`,
              "--stop-top": `${(points[i].y / HEIGHT) * 100}%`,
            }}
          >
            <span className="process-wave__dot" />
            <div className="process-wave__card">
              <span className="process-wave__num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
