import { Reveal } from "../ui/Reveal";
import { Marquee } from "../ui/Marquee";
import { techPartnerMarquee } from "../../data/brand";
import "./TrustBar.css";

// `overlap` is opt-in (used only right after the homepage's hero) so the
// flow-in treatment never leaks onto other pages that render TrustBar in
// normal document flow (e.g. About).
export function TrustBar({ overlap = false }) {
  return (
    <Reveal as="section" direction="up" className={`trust-bar ${overlap ? "trust-bar--overlap" : ""}`}>
      <div className="container trust-bar__label">
        <span>Built with the technologies enterprises already trust</span>
      </div>
      <Marquee items={techPartnerMarquee} speed={38} />
    </Reveal>
  );
}
