import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ScrollText.css";

// A short line of text "focuses in" word by word as it's scrolled through —
// each word sharpens from a soft blur/dim into full clarity, scrubbed to
// scroll position rather than time. Best used on one short, declarative
// sentence per section; not meant for long-form paragraphs.
function Word({ children, index, total, progress }) {
  const start = total <= 1 ? 0 : index / total;
  const end = total <= 1 ? 1 : (index + 1) / total;
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const blur = useTransform(progress, [start, end], [6, 0]);
  const filter = useTransform(blur, (v) => `blur(${v.toFixed(2)}px)`);

  return (
    <motion.span className="scroll-text__word" style={{ opacity, filter }}>
      {children}
      {" "}
    </motion.span>
  );
}

export function ScrollText({ text, as = "p", className = "" }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "start 0.32"] });
  const words = text.split(" ");
  const Tag = as;

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={ref} className={`scroll-text ${className}`.trim()}>
      {words.map((w, i) => (
        <Word key={`${w}-${i}`} index={i} total={words.length} progress={scrollYProgress}>
          {w}
        </Word>
      ))}
    </Tag>
  );
}
