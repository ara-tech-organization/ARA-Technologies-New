export const primaryNav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about-us" },
  { label: "Services", to: "/services" },
  { label: "Products", to: "/our-products" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export const serviceLinks = [
  { label: "Software Development", to: "/software-development" },
  { label: "Mobile App Development", to: "/mobile-app-development" },
  { label: "Website Development", to: "/website-development" },
  { label: "AI & Automation", to: "/ai-automation" },
  { label: "UI/UX Design", to: "/ui-ux-design" },
  { label: "Product Development", to: "/product-development" },
];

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
