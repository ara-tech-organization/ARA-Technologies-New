// Pulled directly from the live discovertechnologies.co bundle (its project
// data isn't server-rendered, so it had to be extracted from the client JS).
// Replaces the earlier placeholder — this is ARA's real, shipped portfolio.
export const projectsSeo = {
  title: "Our Projects | ARA Technologies",
  description:
    "Explore ARA Technologies' portfolio of 35+ software, app, and website projects delivered for clients across Tamil Nadu and beyond. See our work.",
  canonical: "/projects",
};

export const projectsHero = {
  h1: "Work That Speaks for Itself",
  body: "150+ projects delivered across software, mobile, web, and AI automation. Here's a look at what we've shipped — for clients, and for ourselves.",
};

export const featuredWork = [
  { name: "MSMS", category: "Education", url: "https://msmstj.in/", image: "/projects/msms.jpeg" },
  { name: "Dr. Jaswanthini Clinic", category: "Aesthetic Clinic", url: "https://drjaswanthini.com/", image: "/projects/jaswanthini.jpeg" },
  { name: "Adhi Mind Wellness Centre", category: "Wellness Centre", url: "https://adhimindwellnesscentre.com/", image: "/projects/adhimind.jpeg" },
  { name: "Envisol", category: "Eco-Friendly Manufacturing", url: "https://envisolbioplast.com/", image: "/projects/envisol.jpeg" },
  { name: "Intel Vidhyalaya", category: "Education", url: "https://intelvidyalaya.in/", image: "/projects/intelvidhyalaya.jpeg" },
  { name: "Timeline Studios", category: "Photography", url: "https://timelinestudios.in/", image: "/projects/timeline.jpeg" },
  { name: "Little Ella", category: "Education", url: "https://littleella.school/", image: "/projects/littleella.jpeg" },
  { name: "Bonita", category: "Aesthetic Clinic", url: "https://bonitaasalem.in/", image: "/projects/bonita.jpeg" },
];

// A single aesthetic-clinic brand (GroHair / GloSkin) deployed as a
// dedicated site per city — shown as a network rather than 17 near-identical
// rows.
export const franchiseNetwork = {
  brand: "GroHair & GloSkin",
  category: "Aesthetic Clinic Network",
  locations: [
    "Thanjavur", "Kanchipuram", "Karaikudi", "Chidambaram", "Dindigul", "Potheri",
    "Dharmapuri", "Kallakurichi", "Cumbum", "Villupuram", "Cantonment", "Thrissur",
    "Kottivakkam", "Kovilambakkam", "Vellore", "Cuddalore", "RK Salai",
  ],
};

export const internalProducts = [
  { name: "ARA SchoolMate", url: "http://araschoolmate.com/" },
  { name: "ARA Discoveries", url: "http://aradiscoveries.com/" },
  { name: "ARA Discover Marketing", url: "http://discovermarketing.co/" },
];

// Verbatim closing statement from the live site's own "With Gratitude and
// Love" section.
export const gratitude = {
  heading: "With Gratitude and Love",
  body: "We are deeply grateful to every client who trusted us to bring their ideas to life. Your belief fuels our passion, sharpens our engineering, and inspires us to create products that spark progress.",
  quote:
    "Innovation begins with a shared vision. To every client who walks in with courage and curiosity — we welcome you with open minds and open possibilities.",
  finalLine: "Here's to building what's next — together.",
  cta: { label: "Work With Us", to: "/contact" },
};
