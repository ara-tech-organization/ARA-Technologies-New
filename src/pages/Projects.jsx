import { PageMeta } from "../components/layout/PageMeta";
import { PageHero } from "../components/sections/PageHero";
import { FeaturedWorkList } from "../components/sections/FeaturedWorkList";
import { SectionIntro } from "../components/ui/SectionIntro";
import { Pills } from "../components/ui/Pills";
import { StatsRow } from "../components/ui/StatsRow";
import { Gratitude } from "../components/sections/Gratitude";
import {
  projectsSeo,
  projectsHero,
  featuredWork,
  franchiseNetwork,
  internalProducts,
  gratitude,
} from "../data/projects";

export default function Projects() {
  return (
    <>
      <PageMeta title={projectsSeo.title} description={projectsSeo.description} canonical={projectsSeo.canonical} />

      <PageHero
        eyebrow="Our Work"
        h1={projectsHero.h1}
        body={projectsHero.body}
        extra={
          <div style={{ marginTop: "var(--space-md)" }}>
            <StatsRow
              stats={[
                { value: "150+", label: "Projects Delivered" },
                { value: "50+", label: "Happy Clients" },
                { value: "99%", label: "Client Satisfaction" },
              ]}
            />
          </div>
        }
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <FeaturedWorkList items={featuredWork} />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionIntro
            eyebrow="Franchise Network"
            heading={franchiseNetwork.brand}
            body={`${franchiseNetwork.category} — deployed as a dedicated site per location, across ${franchiseNetwork.locations.length} cities in Tamil Nadu and beyond.`}
          />
          <Pills items={franchiseNetwork.locations} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro eyebrow="Built by ARA" heading="Also From Our Own Studio" />
          <div className="internal-products">
            {internalProducts.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="internal-products__item">
                {p.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <Gratitude
        heading={gratitude.heading}
        body={gratitude.body}
        quote={gratitude.quote}
        finalLine={gratitude.finalLine}
        cta={gratitude.cta}
      />
    </>
  );
}
