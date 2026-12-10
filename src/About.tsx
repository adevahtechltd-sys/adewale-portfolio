import { ProfilePortrait } from "./ProfilePortrait";
import {
  biography,
  education,
  experience,
  expertise,
  profile,
} from "./profile";
import { Availability, CareerTimeline, ToolGroups } from "./Professional";

export function About() {
  return (
    <div className="container profile-page about-page">
      <header className="about-header">
        <div>
          <p className="eyebrow">{profile.location}</p>
          <h1>About Me</h1>
          <p className="profile-lede">
            I&apos;m {profile.name}, a {profile.positioning} based in{" "}
            {profile.location}.
          </p>
        </div>
        <ProfilePortrait />
      </header>
      <section className="profile-section profile-split about-biography">
        <div>
          <h2>Biography</h2>
        </div>
        <div className="profile-prose">
          {biography.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <section className="profile-section">
        <h2>Career journey</h2>
        <CareerTimeline />
        <h3 className="earlier-heading">Earlier professional experience</h3>
        <ul className="earlier-roles">
          {experience.earlier.map((role) => (
            <li key={role.organization}>
              <strong>{role.title}</strong>
              <div>
                <span>
                  {role.organization}
                  {role.location && ` · ${role.location}`}
                </span>
                {role.dates && <p>{role.dates}</p>}
                {role.duration && <p>{role.duration}</p>}
                {role.responsibilities && <p>{role.responsibilities}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="profile-section profile-split">
        <div>
          <h2>My Professional Approach</h2>
          <div className="profile-prose">
            {biography.approach.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div>
          <h2>Core competencies</h2>
          <ul className="service-preview">
            {expertise.map(({ title }) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
        </div>
      </section>
      <section
        className="profile-contact vision-values"
        aria-labelledby="vision-heading"
      >
        <h2 id="vision-heading">My Vision</h2>
        <p className="profile-lede">{biography.vision}</p>
        <h3>My Core Values</h3>
        <ul>
          {biography.values.map((value) => (
            <li key={value}>{value}</li>
          ))}
        </ul>
      </section>
      <section className="profile-section">
        <h2>Tools and technologies</h2>
        <ToolGroups />
      </section>
      <section className="profile-section">
        <h2>Education</h2>
        <ul className="earlier-roles">
          {education.map(({ school, program, dates, status }) => (
            <li key={school}>
              <strong>{school}</strong>
              <span>
                {program} · {dates}
                {status && ` · ${status}`}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <Availability heading="Availability and collaboration" />
    </div>
  );
}
