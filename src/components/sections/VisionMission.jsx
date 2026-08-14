import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./VisionMission.css";

function Compass() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
      <path d="M15 9l-2 5-5 2 2-5 5-2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function Target() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}

function Panel({ index, icon, h2, body, direction }) {
  const reducedMotion = usePrefersReducedMotion();
  const offset = direction === "right" ? { x: -28 } : { x: 28 };

  return (
    <motion.div
      className="vision-mission__col"
      initial={reducedMotion ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="vision-mission__icon">{icon}</span>
      <span className="vision-mission__num">{String(index + 1).padStart(2, "0")}</span>
      <h2>{h2}</h2>
      <p>{body}</p>
    </motion.div>
  );
}

export function VisionMission({ items }) {
  const [vision, mission] = items;

  return (
    <section className="section vision-mission">
      <div className="container">
        <div className="section-top">
          <span className="eyebrow">Vision &amp; Mission</span>
        </div>

        <div className="vision-mission__grid">
          <Panel index={0} icon={<Compass />} h2={vision.h2} body={vision.body} direction="left" />
          <Panel index={1} icon={<Target />} h2={mission.h2} body={mission.body} direction="right" />
          <span className="vision-mission__divider-dot" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
