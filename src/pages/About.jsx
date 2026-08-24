import { PageMeta } from "../components/layout/PageMeta";
import { AboutHero } from "../components/sections/AboutHero";
import { TrustBar } from "../components/sections/TrustBar";
import { WhoWeAre } from "../components/sections/WhoWeAre";
import { StatsStrip } from "../components/sections/StatsStrip";
import { VisionMission } from "../components/sections/VisionMission";
import { PhilosophyStack } from "../components/sections/PhilosophyStack";
import { FinalCta } from "../components/sections/FinalCta";
import {
  aboutSeo,
  aboutHero,
  aboutWhoWeAre,
  aboutVisionMission,
  aboutPhilosophy,
  aboutFinalCta,
} from "../data/about";

export default function About() {
  return (
    <div className="live-theme">
      <PageMeta title={aboutSeo.title} description={aboutSeo.description} canonical={aboutSeo.canonical} />

      <AboutHero
        eyebrow={aboutHero.eyebrow}
        h1={aboutHero.h1}
        body={aboutHero.body}
        cta={aboutHero.cta}
        secondaryCta={{ label: "Chat Now", type: "whatsapp" }}
      />

      <TrustBar />

      <WhoWeAre eyebrow={aboutWhoWeAre.eyebrow} h2={aboutWhoWeAre.h2} body={aboutWhoWeAre.body} />

      <StatsStrip />

      <VisionMission items={aboutVisionMission} />

      <PhilosophyStack eyebrow="Philosophy" h2={aboutPhilosophy.h2} intro={aboutPhilosophy.intro} items={aboutPhilosophy.items} />

      <FinalCta
        heading={aboutFinalCta.h2}
        body={aboutFinalCta.body}
        primaryCta={aboutFinalCta.primaryCta}
        secondaryCta={aboutFinalCta.secondaryCta}
      />
    </div>
  );
}
