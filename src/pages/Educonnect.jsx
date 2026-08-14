import { PageMeta } from "../components/layout/PageMeta";
import { EduconnectHero } from "../components/sections/EduconnectHero";
import { FinalCta } from "../components/sections/FinalCta";
import { educonnectSeo, educonnectHero, educonnectFinalCta } from "../data/educonnect";

export default function Educonnect() {
  return (
    <>
      <PageMeta title={educonnectSeo.title} description={educonnectSeo.description} canonical={educonnectSeo.canonical} />

      <EduconnectHero {...educonnectHero} />

      <FinalCta
        heading={educonnectFinalCta.h2}
        body={educonnectFinalCta.body}
        primaryCta={educonnectFinalCta.primaryCta}
        secondaryCta={educonnectFinalCta.secondaryCta}
      />
    </>
  );
}
