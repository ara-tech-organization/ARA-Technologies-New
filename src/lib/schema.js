import { brand } from "../data/brand";

export function buildFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function buildServiceSchema({ name, description, slug }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    url: `${brand.domain}${slug}`,
    areaServed: [
      { "@type": "City", name: brand.locality },
      { "@type": "State", name: brand.region },
    ],
    provider: { "@type": "Organization", name: brand.legalName },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    alternateName: `${brand.name} ${brand.locality}`,
    description:
      "ARA Technologies is a full-service IT company in Thanjavur offering custom software development, mobile app development, website development, and AI-driven automation solutions for businesses across Tamil Nadu.",
    url: brand.domain,
    areaServed: [
      { "@type": "City", name: brand.locality },
      { "@type": "State", name: brand.region },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.address,
      addressLocality: brand.locality,
      addressRegion: brand.region,
      addressCountry: "IN",
    },
    sameAs: Object.values(brand.social),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      telephone: brand.phoneDisplay,
      areaServed: "IN",
      availableLanguage: ["English", "Tamil"],
    },
    knowsAbout: [
      "Software Development",
      "Mobile App Development",
      "Website Development",
      "AI Automation",
      "Workflow Automation",
      "Predictive Analytics",
    ],
  };
}
