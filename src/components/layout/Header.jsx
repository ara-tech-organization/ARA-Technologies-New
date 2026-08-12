import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { primaryNav } from "../../data/nav";
import { Button } from "../ui/Button";
import logo from "../../assets/Logo.png";
import "./Header.css";

export function Header() {
  const [scrolled, setScrolled] = useState(() => typeof window !== "undefined" && window.scrollY > 24);
  const [menuOpen, setMenuOpen] = useState(false);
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

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" aria-label="ARA Technologies home">
          <span className="site-header__logo-crop">
            <img src={logo} alt="" aria-hidden="true" />
          </span>
          <span className="site-header__logo-text">Technologies</span>
        </Link>

        <nav className="site-header__nav" aria-label="Primary">
          {primaryNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `site-header__link ${isActive ? "is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__cta">
          <Button label="Talk to Us" type="phone" variant="primary" />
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
