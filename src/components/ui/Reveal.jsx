import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";

const DIRECTIONS = {
  up: { y: 34, x: 0, scale: 0.95 },
  down: { y: -34, x: 0, scale: 0.95 },
  left: { x: 34, y: 0, scale: 0.95 },
  right: { x: -34, y: 0, scale: 0.95 },
  pop: { x: 0, y: 0, scale: 0.9 },
  none: { x: 0, y: 0, scale: 1 },
};

export function Reveal({
  as = "div",
  direction = "up",
  delay = 0,
  duration = 0.7,
  once = true,
  amount = 0.25,
  className,
  children,
  ...rest
}) {
  const reducedMotion = usePrefersReducedMotion();
  const Component = motion[as] || motion.div;
  const offset = DIRECTIONS[direction] || DIRECTIONS.up;

  if (reducedMotion) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Component>
  );
}
