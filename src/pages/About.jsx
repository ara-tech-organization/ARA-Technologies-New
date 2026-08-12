import { PageMeta } from "../components/layout/PageMeta";
import { PageHero } from "../components/sections/PageHero";
import { Intro } from "../components/sections/Intro";
import { VisionMission } from "../components/sections/VisionMission";
import { SectionIntro } from "../components/ui/SectionIntro";
import { NumberedFeatureList } from "../components/ui/NumberedFeatureList";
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
    <>
      <PageMeta title={aboutSeo.title} description={aboutSeo.description} canonical={aboutSeo.canonical} />

      <PageHero
        eyebrow={aboutHero.eyebrow}
        h1={aboutHero.h1}
        body={aboutHero.body}
        primaryCta={aboutHero.cta}
      />

      <Intro eyebrow={aboutWhoWeAre.eyebrow} h2={aboutWhoWeAre.h2} body={aboutWhoWeAre.body} />

      <VisionMission items={aboutVisionMission} />

      <section className="section">
        <div className="container">
          <SectionIntro eyebrow="Philosophy" heading={aboutPhilosophy.h2} body={aboutPhilosophy.intro} />
          <NumberedFeatureList items={aboutPhilosophy.items} columns={3} />
        </div>
      </section>

      <FinalCta
        heading={aboutFinalCta.h2}
        body={aboutFinalCta.body}
        primaryCta={aboutFinalCta.primaryCta}
        secondaryCta={aboutFinalCta.secondaryCta}
      />
    </>
  );
}
