import { useInView } from "../../lib/useInView";
import "./MockDashboard.css";

const BAR_HEIGHTS = [40, 70, 55, 90, 65, 45, 80];

export function MockDashboard({ tone = "surface", variant = "full" }) {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <div className={`mock-dashboard mock-dashboard--${tone} ${inView ? "is-active" : ""}`} ref={ref}>
      <div className="mock-dashboard__topbar">
        <span className="mock-dashboard__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mock-dashboard__search" />
        <span className="mock-dashboard__avatar" />
      </div>

      <div className="mock-dashboard__body">
        {variant !== "rows" && (
          <div className="mock-dashboard__sidebar">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i === 1 ? "is-active" : ""} />
            ))}
          </div>
        )}

        <div className="mock-dashboard__main">
          <div className="mock-dashboard__stats">
            {Array.from({ length: 3 }).map((_, i) => (
              <div className="mock-dashboard__stat" key={i}>
                <span className="mock-dashboard__stat-label" />
                <span className="mock-dashboard__stat-value" />
              </div>
            ))}
          </div>

          {variant === "rows" ? (
            <div className="mock-dashboard__rows">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} style={{ transitionDelay: `${i * 90}ms` }} />
              ))}
            </div>
          ) : (
            <div className="mock-dashboard__chart">
              {BAR_HEIGHTS.map((h, i) => (
                <span key={i} style={{ "--h": `${h}%`, transitionDelay: `${i * 60}ms` }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
