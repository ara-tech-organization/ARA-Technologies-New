export const primaryNav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about-us", dropdown: "about" },
  { label: "Services", to: "/services", dropdown: "services" },
  { label: "Products", to: "/our-products", dropdown: "products" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export const aboutMenu = [
  { label: "About ARA", to: "/about-us" },
  { label: "Our Vision", to: "/about-us#vision" },
  { label: "Our Mission", to: "/about-us#mission" },
  { label: "Our Philosophy", to: "/about-us#philosophy" },
];

export const aboutPromos = [
  {
    title: "We Are Problem Solvers, Not Just Developers.",
    body: "A next-generation IT company in Thanjavur delivering intelligent digital solutions through AI and automation.",
    label: "About ARA",
    to: "/about-us",
  },
  {
    title: "See Our Work",
    body: "150+ projects delivered for clients across Tamil Nadu and beyond.",
    label: "View projects",
    to: "/projects",
  },
];

export const serviceLinks = [
  { label: "Software Development", to: "/software-development" },
  { label: "Mobile App Development", to: "/mobile-app-development" },
  { label: "Website Development", to: "/website-development" },
  { label: "AI & Automation", to: "/ai-automation" },
  { label: "UI/UX Design", to: "/ui-ux-design" },
  { label: "Product Development", to: "/product-development" },
];

export const servicesMenu = [
  {
    label: "Software Development",
    to: "/software-development",
    description: "Scalable, secure custom software — ERP, CRM and SaaS — with automation baked in.",
  },
  {
    label: "Mobile App Development",
    to: "/mobile-app-development",
    description: "High-performance Android, iOS and cross-platform apps using Flutter and React Native.",
  },
  {
    label: "Website Development",
    to: "/website-development",
    description: "Fast, SEO-friendly business websites, e-commerce stores and landing pages built to convert.",
  },
  {
    label: "AI & Automation",
    to: "/ai-automation",
    description: "AI chatbots, workflow automation and predictive analytics built into your operations.",
  },
  {
    label: "UI/UX Design",
    to: "/ui-ux-design",
    description: "Research-backed interfaces, user journeys and design systems that convert.",
  },
  {
    label: "Product Development",
    to: "/product-development",
    description: "From idea validation to MVP and scalable SaaS products people want to use.",
  },
];

export const servicesPromo = {
  title: "End-to-end, under one roof",
  body: "A consistent team, a consistent vision and a single point of accountability.",
  label: "All services",
  to: "/services",
};

export const productsMenu = [
  {
    label: "ARA SchoolMate",
    to: "/our-products#schoolmate",
    description: "School ERP & parent communication",
  },
  {
    label: "ARA Social Forge",
    to: "/our-products#social-forge",
    description: "Multi-client social media control room",
  },
  {
    label: "ARA ChatPilot",
    to: "/our-products#chatpilot",
    description: "Intelligent WhatsApp automation platform",
  },
  {
    label: "Jewellery E-Commerce Platform",
    to: "/our-products#jewellery-ecommerce",
    description: "E-commerce & management for jewellery businesses",
  },
  {
    label: "ARA Humansync",
    to: "/our-products#humansync",
    description: "Smart HRM & workforce platform",
  },
];

export const productsPromo = {
  title: "Digital products that solve real problems",
  body: "Built with AI, automation and modern technology for schools, agencies and businesses.",
  label: "All products",
  to: "/our-products",
};

export const footerColumns = [
  {
    heading: "Company",
    links: [
      { label: "About Us", to: "/about-us" },
      { label: "Our Products", to: "/our-products" },
      { label: "Projects", to: "/projects" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    heading: "Services",
    links: serviceLinks,
  },
];
