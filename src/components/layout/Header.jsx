import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  primaryNav,
  aboutMenu,
  aboutPromos,
  servicesMenu,
  servicesPromo,
  productsMenu,
  productsPromo,
} from "@/data/nav";
import { SERVICE_ICONS } from "@/lib/serviceIcons";
import { PRODUCT_ICONS } from "@/lib/productIcons";
import { Button } from "../ui/Button";
import logo from "@/assets/Logo.png";
import "./Header.css";

function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="site-header__chevron">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Promo({ promo }) {
  return (
    <div className="site-header__promo">
      <p className="site-header__promo-title">{promo.title}</p>
      <p className="site-header__promo-body">{promo.body}</p>
      <Link to={promo.to} className="site-header__promo-link">
        {promo.label} →
      </Link>
    </div>
  );
}

function AboutPanel() {
  return (
    <div className="site-header__panel-split site-header__panel-split--list">
      <ul className="site-header__panel-list">
        {aboutMenu.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
      <div className="site-header__promo-row">
        {aboutPromos.map((promo) => (
          <Promo key={promo.to} promo={promo} />
        ))}
      </div>
    </div>
  );
}

function ServicesPanel() {
  return (
    <div className="site-header__panel-split">
      <div className="site-header__panel-grid site-header__panel-grid--services">
        {servicesMenu.map((link, i) => (
          <Link key={link.to} to={link.to} className="site-header__panel-tile">
            <span className="site-header__panel-icon">{SERVICE_ICONS[i % SERVICE_ICONS.length]}</span>
            <span>
              <span className="site-header__panel-tile-label">{link.label}</span>
              <span className="site-header__panel-tile-desc">{link.description}</span>
            </span>
          </Link>
        ))}
      </div>
      <Promo promo={servicesPromo} />
    </div>
  );
}

function ProductsPanel() {
  return (
    <div className="site-header__panel-split">
      <div className="site-header__panel-grid site-header__panel-grid--products">
        {productsMenu.map((link, i) => (
          <Link key={link.to} to={link.to} className="site-header__panel-tile">
            <span className="site-header__panel-icon">{PRODUCT_ICONS[i % PRODUCT_ICONS.length]}</span>
            <span>
              <span className="site-header__panel-tile-label">{link.label}</span>
              <span className="site-header__panel-tile-desc">{link.description}</span>
            </span>
          </Link>
        ))}
      </div>
      <Promo promo={productsPromo} />
    </div>
  );
}

const PANELS = {
  about: AboutPanel,
  services: ServicesPanel,
  products: ProductsPanel,
};

export function Header() {
  const [scrolled, setScrolled] = useState(() => typeof window !== "undefined" && window.scrollY > 24);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openKey, setOpenKey] = useState(null);
  const closeTimer = useRef(null);
  const location = useLocation();
  const [lastPathname, setLastPathname] = useState(location.pathname);

  if (location.pathname !== lastPathname) {
    setLastPathname(location.pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const openNow = (key) => {
    clearTimeout(closeTimer.current);
    setOpenKey(key);
  };

  const closeSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenKey(null), 120);
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" aria-label="ARA Technologies home">
          <span className="site-header__logo-crop">
            <img src={logo} alt="" aria-hidden="true" />
          </span>
        </Link>

        <nav className="site-header__nav" aria-label="Primary">
          {primaryNav.map((item) => {
            const Panel = item.dropdown && PANELS[item.dropdown];

            if (!Panel) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `site-header__link ${isActive ? "is-active" : ""}`}
                >
                  {item.label}
                </NavLink>
              );
            }

            const isOpen = openKey === item.dropdown;

            return (
              <div
                key={item.to}
                className="site-header__item"
                onMouseEnter={() => openNow(item.dropdown)}
                onMouseLeave={closeSoon}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) => `site-header__link ${isActive ? "is-active" : ""}`}
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  onClick={() => setOpenKey((k) => (k === item.dropdown ? null : item.dropdown))}
                >
                  {item.label}
                  <Chevron />
                </NavLink>

                <div className={`site-header__panel ${isOpen ? "is-open" : ""}`}>
                  <div className="container site-header__panel-inner">
                    <Panel />
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="site-header__cta">
          <Button label="Talk to Us" type="phone" variant="primary" data-cursor="Call" />
        </div>

        <button
          className="site-header__burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="site-header__mobile" role="dialog" aria-modal="true">
        <nav className="site-header__mobile-nav" aria-label="Mobile">
          {primaryNav.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `site-header__mobile-link ${isActive ? "is-active" : ""}`}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Button label="Talk to Us" type="phone" variant="primary" className="site-header__mobile-cta" />
      </div>
    </header>
  );
}
