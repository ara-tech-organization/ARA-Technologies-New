import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { useTilt } from "../../lib/useTilt";
import { brand } from "../../data/brand";
import { accentAt } from "../../lib/accents";
import "./ContactInfo.css";

const ICONS = {
  phone: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M6.5 3.5 9 9l-2.4 2c1 2.3 2.9 4.2 5.2 5.2l2-2.4 5.5 2.5v3a2 2 0 0 1-2.2 2C9.6 20.7 3.3 14.4 2.8 6.2A2 2 0 0 1 4.8 4h1.7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  whatsapp: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 20l1.3-4A8 8 0 1 1 8.2 19L4 20Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8.5 10.2c.4 2.4 2 4 4.3 4.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  email: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.5 6.5 12 13l8.5-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  location: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
};

function ContactCard({ icon, label, value, href, external, copyValue, index }) {
  const tiltRef = useTilt({ max: 7, scale: 1.03 });
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    if (!copyValue) return;
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable — the link's default behavior (tel:/mailto:) still works.
    }
  };

  const Tag = href ? "a" : "div";

  return (
    <Reveal as="div" delay={index * 0.06} className="contact-card" style={{ "--item-accent": accentAt(index) }}>
      <Tag
        ref={tiltRef}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        onClick={handleCopy}
        className="contact-card__link"
      >
        <span className="contact-card__spot" aria-hidden="true" />
        <span className="contact-card__icon">{icon}</span>
        <span className="contact-card__label">{label}</span>
        <span className="contact-card__value">{value}</span>

        {copyValue && (
          <AnimatePresence>
            {copied && (
              <motion.span
                className="contact-card__toast"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                Copied!
              </motion.span>
            )}
          </AnimatePresence>
        )}
      </Tag>
    </Reveal>
  );
}

export function ContactInfo() {
  const items = [
    { id: "phone", label: "Call Us", value: brand.phoneDisplay, href: brand.phoneHref, copyValue: brand.phoneDisplay },
    { id: "whatsapp", label: "WhatsApp", value: "Chat with our team", href: brand.whatsappHref, external: true },
    { id: "email", label: "Email", value: brand.email, href: `mailto:${brand.email}`, copyValue: brand.email },
    { id: "location", label: "Location", value: brand.address },
  ];

  return (
    <div className="contact-info">
      <div className="contact-info__grid">
        {items.map((item, i) => (
          <ContactCard key={item.id} icon={ICONS[item.id]} index={i} {...item} />
        ))}
      </div>
      <Reveal as="p" className="contact-info__note" delay={0.3}>
        We typically respond within 24 hours.
      </Reveal>
    </div>
  );
}
