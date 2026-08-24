import { PageMeta } from "../components/layout/PageMeta";
import { ContactHero } from "../components/sections/ContactHero";
import { ContactForm } from "../components/sections/ContactForm";
import { ContactInfo } from "../components/sections/ContactInfo";
import { contactSeo, contactHero } from "../data/contact";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="live-theme">
      <PageMeta title={contactSeo.title} description={contactSeo.description} canonical={contactSeo.canonical} />

      <ContactHero eyebrow="Contact" h1={contactHero.h1} body={contactHero.body} />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container contact-page__grid">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
