import { PageMeta } from "../components/layout/PageMeta";
import { ServiceHero } from "../components/sections/ServiceHero";
import { ServiceIndex } from "../components/sections/ServiceIndex";
import { FinalCta } from "../components/sections/FinalCta";
import { servicesSeo, servicesHero, servicesList } from "../data/servicesOverview";
import { homeFinalCta } from "../data/home";
import { trustStats } from "../data/brand";

export default function Services() {
  return (
    <>
      <PageMeta title={servicesSeo.title} description={servicesSeo.description} canonical={servicesSeo.canonical} />

      <ServiceHero
        eyebrow="What We Do"
        h1={servicesHero.h1}
        body={servicesHero.body}
        primaryCta={{ label: "Talk to Us", type: "phone" }}
        secondaryCta={{ label: "Chat Now", type: "whatsapp" }}
        stats={trustStats}
        badges={["150+ Projects Delivered", "AI-Native Delivery"]}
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
    </>
  );
}
