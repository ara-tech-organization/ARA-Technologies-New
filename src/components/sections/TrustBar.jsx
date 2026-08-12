import { Marquee } from "../ui/Marquee";
import { techPartnerMarquee } from "../../data/brand";
import "./TrustBar.css";

export function TrustBar() {
  return (
    <section className="trust-bar">
      <div className="container trust-bar__label">
        <span>Built with the technologies enterprises already trust</span>
      </div>
      <Marquee items={techPartnerMarquee} speed={38} />
    </section>
  );
}
