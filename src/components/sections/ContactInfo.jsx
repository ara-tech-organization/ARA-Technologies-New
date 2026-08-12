import { Reveal } from "../ui/Reveal";
import { brand } from "../../data/brand";
import "./ContactInfo.css";

export function ContactInfo() {
  const items = [
    { label: "Call Us", value: brand.phoneDisplay, href: brand.phoneHref },
    { label: "WhatsApp", value: "Chat with our team", href: brand.whatsappHref, external: true },
    { label: "Email", value: brand.email, href: `mailto:${brand.email}` },
    { label: "Location", value: brand.address },
  ];

  return (
    <div className="contact-info">
      {items.map((item, i) => (
        <Reveal as="div" className="contact-info__row" delay={i * 0.06} key={item.label}>
          <span className="contact-info__label">{item.label}</span>
          {item.href ? (
            <a href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined}>
              {item.value}
            </a>
          ) : (
            <span>{item.value}</span>
          )}
        </Reveal>
      ))}
      <Reveal as="div" className="contact-info__note" delay={0.24}>
        We typically respond within 24 hours.
      </Reveal>
    </div>
  );
}
