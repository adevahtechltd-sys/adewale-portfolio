import { DirectContact } from "./DirectContact";
import { ArrowRight, Download, Printer } from "lucide-react";
import { Link } from "react-router";
import { contactPath } from "./contact";
import { education, experience, expertise, profile } from "./profile";
import { featuredProjects } from "./projects";
import {
  engagementOptions,
  serviceQuestions,
  services,
  workflow,
} from "./services";
import { CareerTimeline, ToolGroups } from "./Professional";
import type { ResumeDownload } from "../build/resume-assets";

declare const __RESUME_DOWNLOADS__: readonly ResumeDownload[];

export function ServicesPage() {
  return (
    <div className="container project-page conversion-page">
      <header className="project-intro">
        <h1>Services</h1>
        <p className="profile-lede">
          Development, testing, design and technology education for businesses,
          teams and individuals.
        </p>
      </header>
      <section
        className="profile-section conversion-section"
        aria-labelledby="services-heading"
      >
        <h2 id="services-heading">How I can help</h2>
        <div className="service-ledger">
          {services.map((service) => (
            <article className="featured-card service-card" key={service.id}>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <ul aria-label="Potential deliverables">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                className="text-action"
                to={contactPath({ service: service.id, type: "freelance" })}
                aria-label={`Enquire about ${service.title}`}
              >
                Enquire about this service{" "}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section
        className="profile-section conversion-section"
        aria-labelledby="workflow-heading"
      >
        <h2 id="workflow-heading">How an engagement works</h2>
        <ol className="workflow-grid">
          {workflow.map(({ title, detail }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="profile-section conversion-section engagement-grid">
        <div>
          <h2>Engagement options</h2>
          <ul className="service-preview">
            {engagementOptions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Common questions</h2>
          <div className="service-faq">
            {serviceQuestions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="profile-contact conversion-cta">
        <h2>Have a brief or an idea?</h2>
        <p>Share what you need and the outcome you want to achieve.</p>
        <Link className="text-action" to="/contact">
          Start an enquiry <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}

function formatFileSize(bytes: number) {
  return bytes < 1024
    ? `${bytes} B`
    : bytes < 1024 ** 2
      ? `${(bytes / 1024).toFixed(1)} KB`
      : `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}

export function ResumePage() {
  return (
    <article className="container project-page conversion-page resume-page">
      <header className="project-intro resume-header">
        <p className="eyebrow">{profile.location}</p>
        <h1>Résumé</h1>
        <p className="resume-name">{profile.name}</p>
        <p className="profile-lede">{profile.positioning}</p>
        <div className="profile-actions resume-actions">
          <button
            className="button secondary"
            type="button"
            onClick={() => window.print()}
          >
            <Printer size={17} aria-hidden="true" /> Print résumé
          </button>
          {__RESUME_DOWNLOADS__.map(({ href, filename, format, bytes }) => (
            <a
              className={
                format === "PDF" ? "button primary" : "button secondary"
              }
              key={filename}
              href={import.meta.env.BASE_URL + href}
              download={filename}
            >
              <Download size={17} aria-hidden="true" /> Download CV ({format}){" "}
              <small>{formatFileSize(bytes)}</small>
            </a>
          ))}
          {__RESUME_DOWNLOADS__
            .filter(({ format }) => format === "PDF")
            .map(({ href }) => (
              <a
                className="button secondary"
                key={href}
                href={import.meta.env.BASE_URL + href}
                target="_blank"
                rel="noopener"
              >
                View PDF
              </a>
            ))}
        </div>
      </header>
      <section className="profile-section conversion-section">
        <h2>Professional summary</h2>
        <p className="profile-lede">
          My career began in {profile.careerStartYear}. As of{" "}
          {profile.experienceAsOf}, my background includes{" "}
          {profile.multidisciplinaryExperience.toLowerCase()} of
          multidisciplinary experience and {profile.freelanceExperience} of
          documented freelance web development and digital design.
        </p>
      </section>
      <section className="profile-section conversion-section">
        <h2>Professional experience</h2>
        <CareerTimeline />
        <h3 className="earlier-heading">Earlier professional experience</h3>
        <ul className="earlier-roles">
          {[...experience.earlier].reverse().map((role) => (
            <li key={role.organization}>
              <strong>{role.title}</strong>
              <div>
                <span>
                  {[role.organization, role.dates, role.location]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
                {role.responsibilities && <p>{role.responsibilities}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="profile-section conversion-section engagement-grid">
        <div>
          <h2>Core competencies</h2>
          <ul className="service-preview">
            {expertise.map(({ title }) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Education</h2>
          <ul className="service-preview">
            {education.map(({ school, program, dates, status }) => (
              <li key={school}>
                <strong>{school}</strong>
                <p>{[program, dates, status].filter(Boolean).join(" · ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="profile-section conversion-section">
        <h2>Technical and creative tools</h2>
        <ToolGroups />
      </section>
      <section className="profile-section conversion-section">
        <h2>Selected projects</h2>
        <ul className="resume-projects">
          {featuredProjects.map(({ slug, title, status }) => (
            <li key={slug}>
              <Link to={`/projects/${slug}`}>{title}</Link>
              {status && <span>{status}</span>}
            </li>
          ))}
        </ul>
      </section>
      <section className="profile-section conversion-section">
        <h2>Availability</h2>
        <p>{profile.availability.join(" · ")}</p>
        <DirectContact compact />
        <Link
          className="text-action resume-actions"
          to={contactPath({ type: "employment" })}
        >
          Discuss an opportunity <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </article>
  );
}
