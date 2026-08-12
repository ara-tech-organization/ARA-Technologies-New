import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export function useCountUp(target, { active = true, duration = 1400 } = {}) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!active || startedRef.current || reducedMotion || !Number.isFinite(target)) return undefined;
    startedRef.current = true;

    let raf;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration, reducedMotion]);

  if (reducedMotion && active && Number.isFinite(target)) {
    return target;
  }

  return value;
}
