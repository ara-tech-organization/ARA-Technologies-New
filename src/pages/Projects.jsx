import { useEffect } from "react";
import { PageMeta } from "../components/layout/PageMeta";
import { ProjectsHero } from "../components/sections/ProjectsHero";
import { ProjectsShowcase } from "../components/sections/ProjectsShowcase";
import { NetworkSpotlight } from "../components/sections/NetworkSpotlight";
import { BuiltByAra } from "../components/sections/BuiltByAra";
import { SectionIntro } from "../components/ui/SectionIntro";
import { Gratitude } from "../components/sections/Gratitude";
import { CursorSpotlight } from "../components/ui/CursorSpotlight";
import {
  projectsSeo,
  projectsHero,
  featuredWork,
  franchiseNetwork,
  internalProducts,
  gratitude,
} from "../data/projects";
import "./Projects.css";

export default function Projects() {
  useEffect(() => {
    document.body.classList.add("has-custom-cursor");
    return () => document.body.classList.remove("has-custom-cursor");
  }, []);

  return (
    <div className="projects-page live-theme">
      <span className="projects-page__grain" aria-hidden="true" />
      <CursorSpotlight />

      <PageMeta title={projectsSeo.title} description={projectsSeo.description} canonical={projectsSeo.canonical} />

      <ProjectsHero
        id="work-intro"
        eyebrow="Our Work"
        h1={projectsHero.h1}
        body={projectsHero.body}
        primaryCta={{ label: "Talk to Us", type: "phone" }}
        secondaryCta={{ label: "Chat Now", type: "whatsapp" }}
      />

      <section id="work-showcase" className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Selected Work"
            heading="Handpicked Case Studies"
            body="A closer look at the products and platforms we've shipped — live screenshots, straight from the browser."
          />
          <ProjectsShowcase items={featuredWork} />
        </div>
      </section>

      <NetworkSpotlight
        id="work-network"
        eyebrow="Franchise Network"
        brand={franchiseNetwork.brand}
        category={franchiseNetwork.category}
        locations={franchiseNetwork.locations}
      />

      <BuiltByAra id="work-studio" eyebrow="Built by ARA" heading="Also From Our Own Studio" items={internalProducts} />

      <Gratitude
        id="work-thanks"
        heading={gratitude.heading}
        body={gratitude.body}
        quote={gratitude.quote}
        finalLine={gratitude.finalLine}
        cta={gratitude.cta}
      />
    </div>
  );
}
