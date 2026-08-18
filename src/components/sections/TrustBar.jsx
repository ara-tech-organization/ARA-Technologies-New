import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Marquee } from "../ui/Marquee";
import { techPartnerMarquee } from "../../data/brand";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./TrustBar.css";

// `overlap` is opt-in (used only right after the homepage's pinned hero) so
// the rise-and-cover treatment never leaks onto other pages that render
// TrustBar in normal document flow (e.g. About).
export function TrustBar({ overlap = false }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const lift = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);

  return (
    <motion.section
      ref={ref}
      className={`trust-bar ${overlap ? "trust-bar--overlap" : ""}`}
      style={overlap && !reducedMotion ? { y: lift, scale } : undefined}
    >
      <div className="container trust-bar__label">
        <span>Built with the technologies enterprises already trust</span>
      </div>
      <Marquee items={techPartnerMarquee} speed={38} />
    </motion.section>
  );
}
