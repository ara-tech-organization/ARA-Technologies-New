import { PageMeta } from "../components/layout/PageMeta";
import { PageHero } from "../components/sections/PageHero";
import { ContactForm } from "../components/sections/ContactForm";
import { ContactInfo } from "../components/sections/ContactInfo";
import { contactSeo, contactHero } from "../data/contact";
import "./Contact.css";

export default function Contact() {
  return (
    <>
      <PageMeta title={contactSeo.title} description={contactSeo.description} canonical={contactSeo.canonical} />

      <PageHero eyebrow="Contact" h1={contactHero.h1} body={contactHero.body} />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container contact-page__grid">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>
    </>
  );
}
