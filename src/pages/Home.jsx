import { useEffect } from "react";
import { PageMeta } from "../components/layout/PageMeta";
import { buildFaqSchema } from "../lib/schema";
import { PortalHero } from "../components/sections/PortalHero";
import { Intro } from "../components/sections/Intro";
import { ServiceMap } from "../components/sections/ServiceMap";
import { Differentiators } from "../components/sections/Differentiators";
import { Industries } from "../components/sections/Industries";
import { TechStackSection } from "../components/sections/TechStackSection";
import { ProcessSection } from "../components/sections/ProcessSection";
import { FaqSection } from "../components/sections/FaqSection";
import { FinalCta } from "../components/sections/FinalCta";
import { CursorSpotlight } from "../components/ui/CursorSpotlight";
import {
  homeSeo,
  homeHero,
  homeIntro,
  homeServiceMap,
  homeDifferentiators,
  homeIndustries,
  homeTechStack,
  homeProcess,
  homeFaqs,
  homeFinalCta,
} from "../data/home";
import { servicesList } from "../data/servicesOverview";

export default function Home() {
  useEffect(() => {
    document.body.classList.add("has-custom-cursor");
    return () => document.body.classList.remove("has-custom-cursor");
  }, []);

  return (
    <>
      <CursorSpotlight />

      <PageMeta
        title={homeSeo.title}
        description={homeSeo.description}
        canonical={homeSeo.canonical}
        schema={buildFaqSchema(homeFaqs.items)}
      />

      <PortalHero hero={homeHero} />

      {/* Hero is left as-is; everything below is redesigned to match the
          live site's layout and Inter/red/pill-button look (see
          src/styles/live-theme.css). */}
      <div className="live-theme">
        <Intro eyebrow={homeIntro.eyebrow} h2={homeIntro.h2} body={homeIntro.body} cta={homeIntro.cta} />

        <ServiceMap
          eyebrow={homeServiceMap.eyebrow}
          h2={homeServiceMap.h2}
          body={homeServiceMap.body}
          items={servicesList}
        />

        <Differentiators
          eyebrow={homeDifferentiators.eyebrow}
          h2={homeDifferentiators.h2}
          body={homeDifferentiators.body}
          items={homeDifferentiators.items}
        />

        <Industries
          eyebrow={homeIndustries.eyebrow}
          h2={homeIndustries.h2}
          body={homeIndustries.body}
          items={homeIndustries.items}
        />

        <TechStackSection
          eyebrow={homeTechStack.eyebrow}
          h2={homeTechStack.h2}
          body={homeTechStack.body}
          groups={homeTechStack.groups}
          variant="plain"
        />

        <ProcessSection
          eyebrow={homeProcess.eyebrow}
          h2={homeProcess.h2}
          steps={homeProcess.steps}
          cta={homeProcess.cta}
          variant="plain"
        />

        <FaqSection eyebrow={homeFaqs.eyebrow} heading={homeFaqs.h2} items={homeFaqs.items} />

        <FinalCta
          heading={homeFinalCta.h2}
          body={homeFinalCta.body}
          primaryCta={homeFinalCta.primaryCta}
          secondaryCta={homeFinalCta.secondaryCta}
        />
      </div>
    </>
  );
}
