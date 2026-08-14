import { useRef } from "react";
import { Link } from "react-router-dom";
import { brand } from "../../data/brand";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./Button.css";

function resolveHref(type) {
  if (type === "phone") return brand.phoneHref;
  if (type === "whatsapp") return brand.whatsappHref;
  return undefined;
}

export function Button({ label, type, to, onClick, submit = false, variant = "primary", className = "", ...rest }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const classes = `btn btn--${variant} ${className}`.trim();

  const handleMove = (e) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.setProperty("--mx", `${x * 0.28}px`);
    ref.current.style.setProperty("--my", `${y * 0.35}px`);
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty("--mx", "0px");
    ref.current.style.setProperty("--my", "0px");
  };

  const content = (
    <span className="btn__inner">
      <span className="btn__label">{label}</span>
      <span className="btn__arrow" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3.5 12.5 12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );

  const sharedProps = {
    ref,
    className: classes,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    ...rest,
  };

  if (to) {
    return (
      <Link to={to} {...sharedProps}>
        {content}
      </Link>
    );
  }

  const href = resolveHref(type);
  if (href) {
    return (
      <a
        href={href}
        target={type === "whatsapp" ? "_blank" : undefined}
        rel={type === "whatsapp" ? "noreferrer" : undefined}
        {...sharedProps}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={submit ? "submit" : "button"} onClick={onClick} {...sharedProps}>
      {content}
    </button>
  );
}
