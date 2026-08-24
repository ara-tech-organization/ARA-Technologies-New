import { Reveal } from "../ui/Reveal";
import "./Differentiators.css";

const ICONS = [
  // AI-Driven Development — sparkles
  <svg key="sparkles" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M11 3c.5 3 2.4 4.9 5.4 5.4C13.4 8.9 11.5 10.8 11 13.8c-.5-3-2.4-4.9-5.4-5.4C8.6 7.9 10.5 6 11 3Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M18 15c.3 1.6 1.2 2.5 2.8 2.8-1.6.3-2.5 1.2-2.8 2.8-.3-1.6-1.2-2.5-2.8-2.8 1.6-.3 2.5-1.2 2.8-2.8Z" fill="currentColor" />
  </svg>,
  // Automation-Based Workflows — rocket
  <svg key="rocket" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // Faster Time to Market — code brackets
  <svg key="code" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // Cost-Effective Solutions — globe
  <svg key="globe" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" stroke="currentColor" strokeWidth="1.75" />
  </svg>,
  // Scalable Architecture — smartphone
  <svg key="mobile" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="1.75" />
    <path d="M12 18h.01" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>,
  // Future-Ready Technology — pen tool
  <svg key="pen" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M15.7 21.3a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4l5.6-5.6a1 1 0 0 1 1.4 0l1.6 1.6a1 1 0 0 1 0 1.4z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="m18 13-1.4-6.9a1 1 0 0 0-.7-.8L3.2 2a1 1 0 0 0-1.2 1.2l2.3 12.6a1 1 0 0 0 .8.8L13 18" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <circle cx="11" cy="11" r="2" stroke="currentColor" strokeWidth="1.75" />
  </svg>,
];

export function Differentiators({ eyebrow, h2, body, items }) {
  return (
    <section className="section differentiators">
      <div className="container">
        <div className="live-section-head">
          <Reveal className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" delay={0.05}>
            {h2}
          </Reveal>
          {body && (
            <Reveal as="p" className="live-lead" delay={0.1}>
              {body}
            </Reveal>
          )}
        </div>

        <div className="differentiators__grid">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.06} className="differentiators__item">
              <span className="differentiators__icon">{ICONS[i % ICONS.length]}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
