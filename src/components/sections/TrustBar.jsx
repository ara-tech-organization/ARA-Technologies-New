import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Marquee } from "../ui/Marquee";
import { techPartnerMarquee } from "../../data/brand";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./TrustBar.css";

// `overlap` is opt-in (used only right after the homepage's hero) so the
// flow-in treatment never leaks onto other pages that render TrustBar in
// normal document flow (e.g. About).
//
// Enters by sliding in from the left (translateX, not translateY) so it
// reads as "flowing in" right after the hero's cinematic open, rather than
// rising up from below like a panel being pulled over the hero.
export function TrustBar({ overlap = false }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const flowX = useTransform(scrollYProgress, [0, 1], [-72, 0]);
  const flowOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);

  return (
    <motion.section
      ref={ref}
      className={`trust-bar ${overlap ? "trust-bar--overlap" : ""}`}
      style={overlap && !reducedMotion ? { x: flowX, opacity: flowOpacity, scale } : undefined}
    >
      <div className="container trust-bar__label">
        <span>Built with the technologies enterprises already trust</span>
      </div>
      <Marquee items={techPartnerMarquee} speed={38} />
    </motion.section>
  );
}
