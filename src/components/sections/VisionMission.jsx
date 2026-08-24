import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./VisionMission.css";

function Panel({ id, index, eyebrow, body, direction }) {
  const reducedMotion = usePrefersReducedMotion();
  const offset = direction === "right" ? { x: -28 } : { x: 28 };

  return (
    <motion.div
      id={id}
      className="vision-mission__col"
      style={{ scrollMarginTop: "6rem" }}
      initial={reducedMotion ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <p className="vision-mission__statement">{body}</p>
    </motion.div>
  );
}

export function VisionMission({ items }) {
  const [vision, mission] = items;

  return (
    <section className="section vision-mission">
      <div className="container">
        <div className="vision-mission__grid">
          <Panel id="vision" index={0} eyebrow="Our Vision" body={vision.body} direction="left" />
          <Panel id="mission" index={1} eyebrow="Our Mission" body={mission.body} direction="right" />
        </div>
      </div>
    </section>
  );
}
