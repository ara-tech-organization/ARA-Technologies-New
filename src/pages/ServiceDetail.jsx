import { Navigate } from "react-router-dom";
import { PageMeta } from "../components/layout/PageMeta";
import { buildFaqSchema, buildServiceSchema } from "../lib/schema";
import { PageHero } from "../components/sections/PageHero";
import { SectionIntro } from "../components/ui/SectionIntro";
import { NumberedFeatureList } from "../components/ui/NumberedFeatureList";
import { StatsRow } from "../components/ui/StatsRow";
import { Pills } from "../components/ui/Pills";
import { TechStackSection } from "../components/sections/TechStackSection";
import { ProcessSection } from "../components/sections/ProcessSection";
import { FaqSection } from "../components/sections/FaqSection";
import { FinalCta } from "../components/sections/FinalCta";
import { Reveal } from "../components/ui/Reveal";
import { getServiceBySlug } from "../data/serviceDetails";

export default function ServiceDetail({ slug }) {
  const service = getServiceBySlug(slug);
  if (!service) return <Navigate to="/services" replace />;

  const schema = [
    buildServiceSchema({ name: service.h1, description: service.seo.description, slug: service.slug }),
    buildFaqSchema(service.faqs),
  ];

  return (
    <>
      <PageMeta title={service.seo.title} description={service.seo.description} canonical={service.slug} schema={schema} />

      <PageHero
        tag={service.tag}
        h1={service.h1}
        body={service.intro}
        primaryCta={service.primaryCta}
        secondaryCta={service.secondaryCta}
        extra={
          service.statsBar ? (
            <div style={{ marginTop: "var(--space-md)" }}>
              <StatsRow stats={service.statsBar} />
            </div>
          ) : service.highlights ? (
            <ul className="service-highlights">
              {service.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          ) : null
        }
      />

      <section className="section section--soft">
        <div className="container">
          <SectionIntro eyebrow="Why ARA" heading={service.benefits.h2} body={service.benefits.intro} />
          <NumberedFeatureList items={service.benefits.items} columns={2} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro eyebrow="Capabilities" heading={service.capabilities.h2} body={service.capabilities.intro} />
          <NumberedFeatureList items={service.capabilities.items} columns={2} />
          {service.notes && (
            <div className="service-notes">
              {service.notes.map((note, i) => (
                <Reveal as="p" key={i} delay={i * 0.05}>
                  {note}
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {service.useCases && (
        <section className="section section--soft">
          <div className="container">
            <SectionIntro heading={service.useCases.h2} />
            <NumberedFeatureList items={service.useCases.items} columns={2} />
          </div>
        </section>
      )}

      <TechStackSection eyebrow="Stack" h2={service.techStack.h2} groups={service.techStack.groups} />

      <ProcessSection eyebrow="Process" h2={service.process.h2} body={service.process.intro} steps={service.process.steps} />

      <section className="section section--dark">
        <div className="container">
          <SectionIntro eyebrow="Why ARA" heading={service.whyChoose.h2} body={service.whyChoose.intro} />
          <NumberedFeatureList items={service.whyChoose.items} columns={2} />
        </div>
      </section>

      {service.industries && (
        <section className="section">
          <div className="container">
            <SectionIntro eyebrow="Industries" heading="Industries We Serve" />
            <Pills items={service.industries} />
          </div>
        </section>
      )}

      <FaqSection items={service.faqs} />

      <FinalCta
        heading={service.finalCta.h2}
        body={service.finalCta.body}
        primaryCta={service.finalCta.primaryCta}
        secondaryCta={service.finalCta.secondaryCta}
      />
    </>
  );
}
