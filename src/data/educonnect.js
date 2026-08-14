export const educonnectSeo = {
  title: "Educonnect — Smarter Technology for Connected Schools",
  description:
    "Educonnect connects students, teachers, parents and school administrators through one intelligent education platform.",
  canonical: "/educonnect",
};

export const educonnectHero = {
  eyebrow: "Smart Education Platform",
  headlineLines: ["Smarter Technology", "for Connected Schools."],
  body: "Connect students, teachers, parents and school administrators through one intelligent education platform.",
  primaryCta: { label: "Explore Educonnect", to: "/contact" },
  secondaryCta: {
    label: "See How It Works",
    onClick: () => {
      document.querySelector(".final-cta")?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
  },
};

export const educonnectFinalCta = {
  h2: "See Educonnect in Action",
  body: "Talk to our team for a walkthrough of how Educonnect connects your entire school community.",
  primaryCta: { label: "Book a Demo", type: "phone" },
  secondaryCta: { label: "Chat on WhatsApp", type: "whatsapp" },
};
