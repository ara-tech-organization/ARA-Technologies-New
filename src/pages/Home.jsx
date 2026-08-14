import { PageMeta } from "../components/layout/PageMeta";
import { buildFaqSchema } from "../lib/schema";
import { EduconnectHero } from "../components/sections/EduconnectHero";
import { TrustBar } from "../components/sections/TrustBar";
import { Intro } from "../components/sections/Intro";
import { ServiceMap } from "../components/sections/ServiceMap";
import { Differentiators } from "../components/sections/Differentiators";
import { Industries } from "../components/sections/Industries";
import { TechStackSection } from "../components/sections/TechStackSection";
import { ProcessSection } from "../components/sections/ProcessSection";
import { FaqSection } from "../components/sections/FaqSection";
import { FinalCta } from "../components/sections/FinalCta";
import {
  homeSeo,
  homeIntro,
  homeServiceMap,
  homeDifferentiators,
  homeIndustries,
  homeTechStack,
  homeProcess,
  homeFaqs,
  homeFinalCta,
} from "../data/home";
import { educonnectHero } from "../data/educonnect";

export default function Home() {
  return (
    <>
      <PageMeta
        title={homeSeo.title}
        description={homeSeo.description}
        canonical={homeSeo.canonical}
        schema={buildFaqSchema(homeFaqs.items)}
      />

      <EduconnectHero {...educonnectHero} />

      <TrustBar />

      <Intro eyebrow={homeIntro.eyebrow} h2={homeIntro.h2} body={homeIntro.body} cta={homeIntro.cta} />

      <ServiceMap
        eyebrow={homeServiceMap.eyebrow}
        h2={homeServiceMap.h2}
        body={homeServiceMap.body}
        items={homeServiceMap.items}
      />

      <Differentiators
        eyebrow={homeDifferentiators.eyebrow}
        h2={homeDifferentiators.h2}
        body={homeDifferentiators.body}
        items={homeDifferentiators.items}
      />

      <Industries eyebrow={homeIndustries.eyebrow} h2={homeIndustries.h2} items={homeIndustries.items} />

      <TechStackSection
        eyebrow={homeTechStack.eyebrow}
        h2={homeTechStack.h2}
        body={homeTechStack.body}
        groups={homeTechStack.groups}
      />

      <ProcessSection
        eyebrow={homeProcess.eyebrow}
        h2={homeProcess.h2}
        steps={homeProcess.steps}
        cta={homeProcess.cta}
      />

      <FaqSection eyebrow={homeFaqs.eyebrow} heading={homeFaqs.h2} items={homeFaqs.items} />

      <FinalCta
        heading={homeFinalCta.h2}
        body={homeFinalCta.body}
        primaryCta={homeFinalCta.primaryCta}
        secondaryCta={homeFinalCta.secondaryCta}
      />
    </>
  );
}
