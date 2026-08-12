import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

// Classic "image moves slower than the page" scroll parallax: as the element
// travels through the viewport, it drifts vertically by +/- distance.
export function useScrollParallax(distance = 50) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const range = reducedMotion ? [0, 0] : [distance, -distance];
  const y = useTransform(scrollYProgress, [0, 1], range);
  return [ref, y];
}
