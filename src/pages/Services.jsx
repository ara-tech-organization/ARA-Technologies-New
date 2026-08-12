import { PageMeta } from "../components/layout/PageMeta";
import { PageHero } from "../components/sections/PageHero";
import { ServiceRows } from "../components/sections/ServiceRows";
import { FinalCta } from "../components/sections/FinalCta";
import { servicesSeo, servicesHero, servicesList } from "../data/servicesOverview";
import { homeFinalCta } from "../data/home";

export default function Services() {
  return (
    <>
      <PageMeta title={servicesSeo.title} description={servicesSeo.description} canonical={servicesSeo.canonical} />

      <PageHero h1={servicesHero.h1} body={servicesHero.body} eyebrow="What We Do" />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ServiceRows services={servicesList} />
        </div>
      </section>

      <FinalCta
        heading={homeFinalCta.h2}
        body={homeFinalCta.body}
        primaryCta={homeFinalCta.primaryCta}
        secondaryCta={homeFinalCta.secondaryCta}
      />
    </>
  );
}
