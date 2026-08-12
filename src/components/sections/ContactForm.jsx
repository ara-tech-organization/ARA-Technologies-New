import { useState } from "react";
import { Button } from "../ui/Button";
import { brand } from "../../data/brand";
import { contactFormFields } from "../../data/contact";
import "./ContactForm.css";

const initialState = { name: "", email: "", phone: "", service: "", details: "" };

export function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    Object.entries(contactFormFields).forEach(([key, field]) => {
      if (field.required && !values[key].trim()) {
        nextErrors[key] = `${field.label} is required`;
      }
    });
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="contact-form contact-form--success">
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

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__row">
        <label>
          {contactFormFields.name.label} {contactFormFields.name.required && "*"}
          <input type="text" value={values.name} onChange={handleChange("name")} aria-invalid={!!errors.name} />
          {errors.name && <span className="contact-form__error">{errors.name}</span>}
        </label>
      </div>

      <div className="contact-form__row contact-form__row--split">
        <label>
          {contactFormFields.email.label} {contactFormFields.email.required && "*"}
          <input type="email" value={values.email} onChange={handleChange("email")} aria-invalid={!!errors.email} />
          {errors.email && <span className="contact-form__error">{errors.email}</span>}
        </label>
        <label>
          {contactFormFields.phone.label} {contactFormFields.phone.required && "*"}
          <input type="tel" value={values.phone} onChange={handleChange("phone")} aria-invalid={!!errors.phone} />
          {errors.phone && <span className="contact-form__error">{errors.phone}</span>}
        </label>
      </div>

      <div className="contact-form__row">
        <label>
          {contactFormFields.service.label}
          <select value={values.service} onChange={handleChange("service")}>
            <option value="">Select a service</option>
            {contactFormFields.service.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="contact-form__row">
        <label>
          {contactFormFields.details.label} <span className="contact-form__optional">(Optional)</span>
          <textarea rows={4} value={values.details} onChange={handleChange("details")} />
        </label>
      </div>

      <Button label="Send Project Details" submit variant="primary" className="contact-form__submit" />
    </form>
  );
}
