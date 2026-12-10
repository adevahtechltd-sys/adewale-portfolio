import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { publicContact } from "./contact";
import { experience, profile, tools } from "./profile";
import { Tag } from "./ui";

export function SocialLinks() {
  return (
    <ul className="profile-socials">
      {profile.socials.map(({ label, href }) => (
        <li key={href}>
          <a className="text-action" href={href}>
            {label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function CareerTimeline() {
  return (
    <ul className="career-timeline">
      {experience.dated.map((role) => (
        <li key={role.organization}>
          <p className="career-date">{role.dates}</p>
          <div>
            <h3>{role.title}</h3>
            <p className="career-org">
              {role.organization} · {role.location}
            </p>
            <p>{role.responsibilities}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ToolGroups() {
  return (
    <div className="tool-groups">
      {tools.map(({ discipline, names }) => (
        <section key={discipline}>
          <h3>{discipline}</h3>
          <ul className="profile-tags">
            {names.map((name) => (
              <li key={name}>
                <Tag>{name}</Tag>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function Availability({
  heading = "Have a project in mind? Let's work together.",
}: {
  heading?: string;
}) {
  return (
    <section
      className="profile-contact"
      id="availability"
      aria-labelledby="availability-title"
    >
      <p className="eyebrow">
        <span /> Available for work
      </p>
      <h2 id="availability-title" tabIndex={-1}>
        {heading}
      </h2>
      <p>{profile.availability.join(" · ")}</p>
      <SocialLinks />
      <Link className="text-action" to="/contact">
        Prepare an enquiry <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
      {!publicContact.email && !publicContact.whatsapp && (
        <p className="contact-note">
          Direct email and WhatsApp are pending approval.
        </p>
      )}
    </section>
  );
}
