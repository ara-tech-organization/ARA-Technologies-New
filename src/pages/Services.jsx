import { PageMeta } from "../components/layout/PageMeta";
import { ServiceHero } from "../components/sections/ServiceHero";
import { ServiceIndex } from "../components/sections/ServiceIndex";
import { FinalCta } from "../components/sections/FinalCta";
import { servicesSeo, servicesHero, servicesList } from "../data/servicesOverview";
import { homeFinalCta } from "../data/home";

export default function Services() {
  return (
    <div className="live-theme">
      <PageMeta title={servicesSeo.title} description={servicesSeo.description} canonical={servicesSeo.canonical} />

      <ServiceHero
        eyebrow="What We Do"
        h1={servicesHero.h1}
        body={servicesHero.body}
        primaryCta={{ label: "Talk to Us", type: "phone" }}
        secondaryCta={{ label: "Chat Now", type: "whatsapp" }}
      />

      <section className="section">
        <div className="container">
          <ServiceIndex services={servicesList} />
        </div>
      </section>

      <FinalCta
        heading={homeFinalCta.h2}
        body={homeFinalCta.body}
        primaryCta={homeFinalCta.primaryCta}
        secondaryCta={homeFinalCta.secondaryCta}
      />
    </div>
  );
}
