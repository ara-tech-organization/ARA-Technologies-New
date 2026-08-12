import { Link } from "react-router-dom";
import { footerColumns } from "../../data/nav";
import { brand } from "../../data/brand";
import { Button } from "../ui/Button";
import logo from "../../assets/Logo.png";
import "./Footer.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo">
              <img src={logo} alt="ARA Discover Technologies" />
            </Link>
            <p className="site-footer__tagline">
              AI-driven software, apps, websites, and automation — built in Thanjavur, for businesses everywhere.
            </p>
            <Button label="Book a Free Consultation" to="/contact" variant="ghost-light" />
          </div>

          <div className="site-footer__columns">
            {footerColumns.map((col) => (
              <div className="site-footer__column" key={col.heading}>
                <h4>{col.heading}</h4>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="site-footer__column">
              <h4>Contact</h4>
              <ul>
                <li>
                  <a href={brand.phoneHref}>{brand.phoneDisplay}</a>
                </li>
                <li>
                  <a href={`mailto:${brand.email}`}>{brand.email}</a>
                </li>
                <li className="site-footer__address">{brand.address}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; {year} {brand.legalName}. All rights reserved.</p>
          <div className="site-footer__social">
            <a href={brand.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={brand.social.instagram} aria-label="Instagram" target="_blank" rel="noreferrer">Instagram</a>
            <a href={brand.social.facebook} aria-label="Facebook" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
