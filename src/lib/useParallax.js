import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

// Tracks normalized cursor position (-1..1) relative to the given element,
// for subtle multi-layer parallax. Returns {0,0} when reduced motion is on.
export function useParallax() {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reducedMotion) return undefined;

    let frame = null;

    const handleMove = (e) => {
      const rect = node.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setPos({ x, y }));
    };

    const handleLeave = () => setPos({ x: 0, y: 0 });

    node.addEventListener("pointermove", handleMove);
    node.addEventListener("pointerleave", handleLeave);
    return () => {
      node.removeEventListener("pointermove", handleMove);
      node.removeEventListener("pointerleave", handleLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return [ref, pos];
}
