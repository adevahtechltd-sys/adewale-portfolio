import { DirectContact } from "./DirectContact";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Clipboard, MapPin } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import {
  composeEnquiry,
  contactPath,
  emailEnquiry,
  enquiryTypes,
  publicContact,
  validateEnquiry,
  whatsappEnquiry,
} from "./contact";
import type { Enquiry, EnquiryErrors } from "./contact";
import { profile } from "./profile";
import { SocialLinks } from "./Professional";
import { findService, services } from "./services";

export function ContactPage() {
  const [params, setParams] = useSearchParams();
  const service = findService(params.get("service"))?.id ?? "";
  const type =
    enquiryTypes.find(({ id }) => id === params.get("type"))?.id ?? "";
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [draft, setDraft] = useState<
    ReturnType<typeof composeEnquiry> & { service: string; type: string }
  >();
  const [copyStatus, setCopyStatus] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const preview = useRef<HTMLHeadingElement>(null);
  const messageText = useRef<HTMLTextAreaElement>(null);

  function selectParam(name: "service" | "type", value: string) {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true, preventScrollReset: true });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const field = (name: string) => String(fields.get(name) ?? "");
    const enquiry: Enquiry = {
      name: field("name"),
      company: field("company"),
      type: field("type"),
      service: field("service"),
      budget: field("budget"),
      timeline: field("timeline"),
      message: field("message"),
    };
    const problems = validateEnquiry(enquiry);
    setErrors(problems);
    setCopyStatus("");
    const firstInvalid = Object.keys(problems)[0];
    if (firstInvalid) {
      setDraft(undefined);
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
          ?.focus(),
      );
      return;
    }
    setDraft({
      ...composeEnquiry(enquiry),
      service: enquiry.service,
      type: enquiry.type,
    });
    requestAnimationFrame(() => preview.current?.focus());
  }

  async function copy() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`);
      setCopyStatus("Enquiry copied to your clipboard.");
    } catch {
      messageText.current?.focus();
      messageText.current?.select();
      setCopyStatus(
        "Automatic copying is unavailable. The enquiry is selected so you can copy it manually.",
      );
    }
  }

  const email = draft && emailEnquiry(publicContact.email, draft);
  const whatsapp = draft && whatsappEnquiry(publicContact.whatsapp, draft);
  const activeDraft =
    draft?.service === service && draft.type === type ? draft : undefined;

  function clearDraft() {
    setDraft(undefined);
    setCopyStatus("");
  }

  return (
    <div className="container project-page conversion-page">
      <header className="project-intro">
        <h1>Contact</h1>
        <p className="profile-lede">
          Have a project, employment opportunity or business idea? Let&apos;s
          discuss how technology, creativity and practical problem-solving can
          bring it to life.
        </p>
      </header>
      <div className="contact-layout">
        <aside className="contact-options">
          <p className="eyebrow">
            <span /> Available for work
          </p>
          <h2>Work with me</h2>
          <ul className="service-preview">
            {profile.availability.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="contact-location">
            <MapPin size={17} aria-hidden="true" /> {profile.location}
          </p>
          <div className="contact-option-links">
            <Link to={contactPath({ type: "employment" })} onClick={clearDraft}>
              Employment enquiry <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link to={contactPath({ type: "freelance" })} onClick={clearDraft}>
              Freelance enquiry <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div aria-label="Direct contact methods" role="group">
            <DirectContact />
            <SocialLinks />
          </div>
          {!publicContact.email && !publicContact.whatsapp && (
            <p className="contact-note">
              Direct email and WhatsApp are pending approval. You can prepare
              and copy an enquiry or view my GitHub profile.
            </p>
          )}
        </aside>
        <section
          className="contact-composer"
          aria-labelledby="composer-heading"
        >
          <h2 id="composer-heading">Compose an enquiry</h2>
          <p className="contact-note">
            Your details stay in this page until you copy the message or open an
            approved messaging app.
          </p>
          <form ref={form} onSubmit={submit} onChange={clearDraft} noValidate>
            {Object.keys(errors).length > 0 && (
              <p className="form-error-summary" role="alert">
                Check the required fields below.
              </p>
            )}
            <div className="contact-fields">
              <div className="contact-field">
                <label htmlFor="enquiry-name">Your name</label>
                <input
                  id="enquiry-name"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <span className="contact-error" id="name-error">
                    {errors.name}
                  </span>
                )}
              </div>
              <label className="contact-field" htmlFor="enquiry-company">
                Company <span className="field-optional">(optional)</span>
                <input
                  id="enquiry-company"
                  name="company"
                  autoComplete="organization"
                  maxLength={140}
                />
              </label>
              <div className="contact-field">
                <label htmlFor="enquiry-type">Enquiry type</label>
                <select
                  id="enquiry-type"
                  name="type"
                  required
                  value={type}
                  onChange={(event) => selectParam("type", event.target.value)}
                  aria-invalid={Boolean(errors.type)}
                  aria-describedby={errors.type ? "type-error" : undefined}
                >
                  <option value="">Choose an enquiry type</option>
                  {enquiryTypes.map(({ id, label }) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </select>
                {errors.type && (
                  <span className="contact-error" id="type-error">
                    {errors.type}
                  </span>
                )}
              </div>
              <label className="contact-field" htmlFor="enquiry-service">
                Service <span className="field-optional">(optional)</span>
                <select
                  id="enquiry-service"
                  name="service"
                  value={service}
                  onChange={(event) =>
                    selectParam("service", event.target.value)
                  }
                >
                  <option value="">No service selected</option>
                  {services.map(({ id, title }) => (
                    <option key={id} value={id}>
                      {title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="contact-field" htmlFor="enquiry-budget">
                Project budget{" "}
                <span className="field-optional">(optional)</span>
                <input id="enquiry-budget" name="budget" maxLength={100} />
              </label>
              <label className="contact-field" htmlFor="enquiry-timeline">
                Project timeline{" "}
                <span className="field-optional">(optional)</span>
                <input id="enquiry-timeline" name="timeline" maxLength={100} />
              </label>
              <div className="contact-field field-wide">
                <label htmlFor="enquiry-message">Message</label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={6}
                  maxLength={2000}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                />
                {errors.message && (
                  <span className="contact-error" id="message-error">
                    {errors.message}
                  </span>
                )}
              </div>
            </div>
            <button className="button primary" type="submit">
              Prepare enquiry <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </form>
          {activeDraft && (
            <section
              className="enquiry-preview"
              aria-labelledby="preview-title"
            >
              <h3 id="preview-title" ref={preview} tabIndex={-1}>
                Enquiry preview
              </h3>
              <textarea
                ref={messageText}
                rows={8}
                readOnly
                aria-label="Prepared enquiry"
                value={`${activeDraft.subject}\n\n${activeDraft.body}`}
              />
              <div className="profile-actions">
                <button
                  className="button secondary"
                  type="button"
                  onClick={copy}
                >
                  <Clipboard size={16} aria-hidden="true" /> Copy Enquiry
                  Message
                </button>
                {email && (
                  <a className="button secondary" href={email}>
                    Continue via Email
                  </a>
                )}
                {whatsapp && (
                  <a className="button secondary" href={whatsapp}>
                    Continue via WhatsApp
                  </a>
                )}
              </div>
              <p className="contact-note">
                {email || whatsapp
                  ? "Review the draft and send it from your messaging app."
                  : "Copy your enquiry for your own use. This page does not send messages."}
              </p>
              <p className="contact-copy-status" role="status">
                {copyStatus}
              </p>
            </section>
          )}
        </section>
      </div>
    </div>
  );
}
