import { useInView } from "../../lib/useInView";
import { useCountUp } from "../../lib/useCountUp";
import "./StatBlock.css";

export function StatBlock({ value, suffix = "", label }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const count = useCountUp(value, { active: inView });

  return (
    <div className="stat-block" ref={ref}>
      <span className="stat-block__value">
        {count}
        {suffix}
      </span>
      <span className="stat-block__label">{label}</span>
    </div>
  );
}

// For stats that are already formatted strings (e.g. "4.9★", "98/100"),
// render as-is with a light reveal instead of numeric count-up.
export function StatBlockStatic({ value, label }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <div className={`stat-block stat-block--static ${inView ? "is-visible" : ""}`} ref={ref}>
      <span className="stat-block__value">{value}</span>
      <span className="stat-block__label">{label}</span>
    </div>
  );
}
