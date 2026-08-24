import { useMemo, useState } from "react";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { accentAt } from "../../lib/accents";
import "./ProductShowcase.css";

const ICONS = [
  // ARA SchoolMate — graduation cap
  <svg key="cap" width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M12 4 2 9l10 5 10-5-10-5Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M6 11.5V17c0 1.4 2.7 3 6 3s6-1.6 6-3v-5.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21 9v6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>,
  // ARA Social Forge — connected nodes
  <svg key="nodes" width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="1.75" />
    <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="1.75" />
    <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="1.75" />
    <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" stroke="currentColor" strokeWidth="1.75" />
  </svg>,
  // ARA ChatPilot — chat bubble
  <svg key="chat" width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M4 12a8 8 0 1 1 3.2 6.4L4 20l1.3-3.5A7.96 7.96 0 0 1 4 12Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M8.5 11.5c.5 2 2 3.2 4 3.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>,
  // Jewellery E-Commerce — gem
  <svg key="gem" width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M4 9 8 4h8l4 5-10 11L4 9Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M4 9h16M9.5 4 8 9l4 11 4-11-1.5-5" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
  </svg>,
  // ARA Humansync — people
  <svg key="people" width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.75" />
    <path d="M3.5 19c.6-3 2.7-4.6 5.5-4.6s4.9 1.6 5.5 4.6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    <path d="M16 5.2c1.3.4 2.2 1.5 2.2 2.9 0 1.4-.9 2.5-2.2 2.9M18.5 14.7c1.9.7 3 2.2 3.5 4.3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>,
];

export function ProductShowcase({ products }) {
  const tags = useMemo(() => ["All", ...new Set(products.map((p) => p.tag))], [products]);
  const [active, setActive] = useState("All");
  const visible = active === "All" ? products : products.filter((p) => p.tag === active);

  return (
    <div className="product-showcase">
      <div className="live-filter-row">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`live-filter-pill ${active === tag ? "is-active" : ""}`}
            aria-pressed={active === tag}
            onClick={() => setActive(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <p className="product-showcase__count" aria-live="polite">
        {visible.length} product{visible.length === 1 ? "" : "s"}
      </p>

      <div className="live-card-grid">
        {visible.map((product, i) => {
          const iconIndex = products.indexOf(product);
          return (
            <Reveal key={product.name} delay={(i % 3) * 0.06}>
              <article
                id={product.slug}
                className="live-card"
                style={{ "--item-accent": accentAt(iconIndex), scrollMarginTop: "6rem" }}
              >
                <div className="live-card__top">
                  <span className="live-card__icon">{ICONS[iconIndex % ICONS.length]}</span>
                  <span className="live-card__tag">{product.tag}</span>
                </div>

                <h3 className="live-card__title">{product.name}</h3>
                <p className="live-card__body">{product.body}</p>

                <ul className="live-card__list">
                  {product.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <Button label={product.cta} type="phone" variant="outline" className="product-showcase__cta" />
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
