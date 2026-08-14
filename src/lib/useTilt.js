import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

// Subtle 3D pointer-tilt + spotlight tracking for premium card interactions.
// Writes CSS custom properties directly (no re-render) so it stays smooth.
export function useTilt({ max = 8, scale = 1.02 } = {}) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reducedMotion) return undefined;
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;

    const handleMove = (e) => {
      const rect = node.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * max * 2;
      const rotateX = (0.5 - py) * max * 2;
      node.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      node.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      node.style.setProperty("--tilt-scale", scale);
      node.style.setProperty("--spot-x", `${(px * 100).toFixed(1)}%`);
      node.style.setProperty("--spot-y", `${(py * 100).toFixed(1)}%`);
      node.style.setProperty("--spot-o", "1");
    };

    const handleLeave = () => {
      node.style.setProperty("--tilt-x", "0deg");
      node.style.setProperty("--tilt-y", "0deg");
      node.style.setProperty("--tilt-scale", 1);
      node.style.setProperty("--spot-o", "0");
    };

    node.addEventListener("mousemove", handleMove);
    node.addEventListener("mouseleave", handleLeave);
    return () => {
      node.removeEventListener("mousemove", handleMove);
      node.removeEventListener("mouseleave", handleLeave);
    };
  }, [max, scale, reducedMotion]);

  return ref;
}
