import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import "./ProcessTimeline.css";

export function ProcessTimeline({ steps }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.4"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <div className="process-timeline" ref={ref}>
      <div className="process-timeline__rail">
        <div className="process-timeline__rail-bg" />
        <motion.div className="process-timeline__rail-fill" style={{ scaleY: progress }} />
      </div>
      <ol className="process-timeline__list">
        {steps.map((step, i) => (
          <li className="process-timeline__step" key={step.title}>
            <span className="process-timeline__dot" />
            <span className="process-timeline__num">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
