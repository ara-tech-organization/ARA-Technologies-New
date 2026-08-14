import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "../ui/Button";
import { brand } from "../../data/brand";
import { contactFormFields } from "../../data/contact";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ContactForm.css";

const SERVICE_ICONS = {
  "Software Development": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M9 8 4 12l5 4M15 8l5 4-5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "Mobile App Development": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 18h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  "Website Development": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 12h18M12 3c2.4 2.4 3.6 5.6 3.6 9s-1.2 6.6-3.6 9c-2.4-2.4-3.6-5.6-3.6-9S9.6 5.4 12 3Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  "AI & Automation": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 3v3M12 18v3M4.2 6.2l2.1 2.1M17.7 15.7l2.1 2.1M3 12h3M18 12h3M4.2 17.8l2.1-2.1M17.7 8.3l2.1-2.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  "UI/UX Design": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.8-1.7h1.9c2 0 3.5-1.6 3.5-3.6C20 6.7 16.4 3 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="7.5" cy="11" r="1" fill="currentColor" />
      <circle cx="9.5" cy="7.3" r="1" fill="currentColor" />
      <circle cx="14.5" cy="7.3" r="1" fill="currentColor" />
    </svg>
  ),
  "Product Development": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 3 3 8l9 5 9-5-9-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M3 8v8l9 5 9-5V8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  Other: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="5" cy="12" r="1.4" fill="currentColor" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      <circle cx="19" cy="12" r="1.4" fill="currentColor" />
    </svg>
  ),
};

const initialState = { name: "", email: "", phone: "", service: "", details: "" };

const STEPS = ["name", "contact", "project", "review"];

function isEmailValid(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function isPhoneValid(v) {
  return v.replace(/\D/g, "").length >= 7;
}

export function ContactForm() {
  const reducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validateStep = () => {
    const key = STEPS[step];
    const nextErrors = {};
    if (key === "name" && !values.name.trim()) nextErrors.name = "Tell us your name";
    if (key === "contact") {
      if (!values.email.trim()) nextErrors.email = "Email is required";
      else if (!isEmailValid(values.email)) nextErrors.email = "That doesn't look like a valid email";
      if (!values.phone.trim()) nextErrors.phone = "Phone number is required";
      else if (!isPhoneValid(values.phone)) nextErrors.phone = "That doesn't look like a valid phone number";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep()) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
      e.preventDefault();
      if (step < STEPS.length - 1) goNext();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step !== STEPS.length - 1) {
      goNext();
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="contact-form contact-form--success">
        <motion.svg
          className="contact-form__check"
          width="56"
          height="56"
          viewBox="0 0 56 56"
          initial={reducedMotion ? false : "hidden"}
          animate="show"
        >
          <motion.circle
            cx="28"
            cy="28"
            r="26"
            fill="none"
            stroke="var(--brand-primary)"
            strokeWidth="2"
            variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}
          />
          <motion.path
            d="M17 29.5 24.5 37 39 20"
            fill="none"
            stroke="var(--brand-primary)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{
              hidden: { pathLength: 0 },
              show: { pathLength: 1, transition: { duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] } },
            }}
          />
        </motion.svg>

        {!reducedMotion && (
          <span className="contact-form__burst" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.span
                key={i}
                className="contact-form__spark"
                style={{ "--angle": `${i * 36}deg` }}
                initial={{ opacity: 1, scale: 0 }}
                animate={{ opacity: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
              />
            ))}
          </span>
        )}

        <h3>Thanks, {values.name.split(" ")[0]}.</h3>
        <p>We've received your project details and will get back to you within 24 hours.</p>
        <p className="contact-form__success-alt">
          Need a faster response? <a href={brand.phoneHref}>Call us</a> or{" "}
          <a href={brand.whatsappHref} target="_blank" rel="noreferrer">
            message us on WhatsApp
          </a>
          .
        </p>
      </div>
    );
  }

  const stepIndex = step + 1;

  return (
    <form className="contact-form" onSubmit={handleSubmit} onKeyDown={handleKeyDown} noValidate>
      <div className="contact-form__progress">
        <span className="contact-form__progress-label">
          Step {stepIndex} of {STEPS.length}
        </span>
        <div className="contact-form__progress-track">
          <motion.div
            className="contact-form__progress-fill"
            animate={{ width: `${(stepIndex / STEPS.length) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>

      <div className="contact-form__stage">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          {step === 0 && (
            <motion.div
              key="name"
              className="contact-form__step"
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={stepTransition}
            >
              <p className="contact-form__prompt">What should we call you?</p>
              <label>
                {contactFormFields.name.label}
                <input
                  type="text"
                  autoFocus
                  value={values.name}
                  onChange={handleChange("name")}
                  aria-invalid={!!errors.name}
                  placeholder="Your full name"
                />
                {errors.name && <span className="contact-form__error">{errors.name}</span>}
              </label>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="contact"
              className="contact-form__step"
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={stepTransition}
            >
              <p className="contact-form__prompt">Nice to meet you, {values.name.split(" ")[0] || "there"}. How can we reach you?</p>
              <label>
                {contactFormFields.email.label}
                <input type="email" value={values.email} onChange={handleChange("email")} aria-invalid={!!errors.email} placeholder="you@company.com" />
                {errors.email && <span className="contact-form__error">{errors.email}</span>}
              </label>
              <label>
                {contactFormFields.phone.label}
                <input type="tel" value={values.phone} onChange={handleChange("phone")} aria-invalid={!!errors.phone} placeholder="+91 98765 43210" />
                {errors.phone && <span className="contact-form__error">{errors.phone}</span>}
              </label>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="project"
              className="contact-form__step"
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={stepTransition}
            >
              <p className="contact-form__prompt">What are you looking to build?</p>
              <div className="contact-form__pills">
                {contactFormFields.service.options.map((opt) => (
                  <motion.button
                    type="button"
                    key={opt}
                    className={`contact-form__pill ${values.service === opt ? "is-selected" : ""}`}
                    onClick={() => setValues((v) => ({ ...v, service: v.service === opt ? "" : opt }))}
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  >
                    {SERVICE_ICONS[opt]}
                    {opt}
                  </motion.button>
                ))}
              </div>

              <label className="contact-form__details-label">
                {contactFormFields.details.label} <span className="contact-form__optional">(Optional)</span>
                <textarea rows={3} value={values.details} onChange={handleChange("details")} placeholder="A few lines about the project…" />
              </label>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="review"
              className="contact-form__step"
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={stepTransition}
            >
              <p className="contact-form__prompt">Here's what we'll send.</p>
              <div className="contact-form__summary">
                <p>
                  <strong>{values.name}</strong>, reachable at <strong>{values.email}</strong> ({values.phone}), is interested in
                  {values.service ? <strong> {values.service}</strong> : " getting in touch"}.
                </p>
                {values.details && <p className="contact-form__summary-details">“{values.details}”</p>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="contact-form__nav">
        {step > 0 && (
          <button type="button" className="contact-form__back" onClick={goBack}>
            Back
          </button>
        )}
        <div className="contact-form__nav-spacer" />
        {step < STEPS.length - 1 ? (
          <Button key="continue" label="Continue" onClick={goNext} variant="primary" />
        ) : (
          <Button key="submit" label="Send Project Details" submit variant="primary" />
        )}
      </div>
    </form>
  );
}

const stepVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 28 : -28 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -28 : 28 }),
};

const stepTransition = { duration: 0.4, ease: [0.16, 1, 0.3, 1] };
