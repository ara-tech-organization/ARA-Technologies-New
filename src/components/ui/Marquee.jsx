import { useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./Marquee.css";

export function Marquee({ items, speed = 32 }) {
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const reducedMotion = usePrefersReducedMotion();
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const doubled = [...items, ...items];

  useAnimationFrame((_, delta) => {
    if (reducedMotion) return;
    const track = trackRef.current;
    const half = track ? track.scrollWidth / 2 : 0;
    if (!half) return;

    if (!dragging && !paused) {
      x.set(x.get() - (delta / 1000) * (half / speed));
    }

    // Keep the value wrapped within one loop's width, whether it moved via
    // the idle auto-scroll or a drag gesture — the duplicated item list
    // makes the wrap invisible.
    const current = x.get();
    if (current <= -half) x.set(current + half);
    else if (current > 0) x.set(current - half);
  });

  if (reducedMotion) {
    return (
      <div className="marquee marquee--static">
        <div className="marquee__track">
          {doubled.map((item, i) => (
            <span className="marquee__item" key={`${item}-${i}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="marquee" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <motion.div
        ref={trackRef}
        className={`marquee__track ${dragging ? "is-dragging" : ""}`}
        style={{ x }}
        drag="x"
        dragConstraints={{ left: -Infinity, right: Infinity }}
        dragElastic={0.06}
        onDragStart={() => setDragging(true)}
        onDragEnd={() => setDragging(false)}
      >
        {doubled.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
