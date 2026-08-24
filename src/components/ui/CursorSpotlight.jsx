import { useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import "./CursorSpotlight.css";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function CursorLaptopIcon() {
  return (
    <svg className="cursor-spotlight__laptop" width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="5" width="14" height="10" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2.5 18.5h19l-1.6 2.2a1.6 1.6 0 0 1-1.3.7H5.4a1.6 1.6 0 0 1-1.3-.7L2.5 18.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function useFinePointer() {
  const [fine, setFine] = useState(() => typeof window !== "undefined" && window.matchMedia(FINE_POINTER_QUERY).matches);

  useEffect(() => {
    const mql = window.matchMedia(FINE_POINTER_QUERY);
    const handler = (e) => setFine(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return fine;
}

// Replaces the default pointer with a magnetic ring that reads
// data-cursor="<label>" off whatever it's hovering. Fine-pointer devices
// only — mounts nothing on touch or with reduced motion on. The matching
// `(hover: hover) and (pointer: fine)` query also gates the `cursor: none`
// rule in Projects.css, so the two stay in lockstep.
export function CursorSpotlight() {
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const active = finePointer && !reducedMotion;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 30, stiffness: 340, mass: 0.4 });
  const springY = useSpring(y, { damping: 30, stiffness: 340, mass: 0.4 });
  const transform = useMotionTemplate`translate(${springX}px, ${springY}px)`;

  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!active) return undefined;

    const handleMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const handleOver = (e) => {
      setHidden(!!e.target.closest?.("[data-cursor-hide]"));
      const target = e.target.closest?.("[data-cursor]");
      setLabel(target ? target.getAttribute("data-cursor") || "" : "");
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerover", handleOver);
    document.documentElement.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [active, x, y]);

  if (!active) return null;

  return (
    <motion.div
      className={`cursor-spotlight ${label ? "is-hovering" : ""} ${visible && !hidden ? "is-visible" : ""}`}
      style={{ transform }}
      aria-hidden="true"
    >
      <span className="cursor-spotlight__icon">
        <CursorLaptopIcon />
      </span>
      <span className="cursor-spotlight__ring" />
      <span className="cursor-spotlight__label">{label}</span>
    </motion.div>
  );
}
