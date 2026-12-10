import { ProfilePortrait } from "./ProfilePortrait";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Printer,
  Clapperboard,
  CodeXml,
  Palette,
  ScanLine,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router";
import {
  biography,
  education,
  experience,
  expertise,
  profile,
} from "./profile";
import { featuredProjects, projects } from "./projects";
import { ProjectCard } from "./ProjectCard";
import { services } from "./services";
import { contactPath } from "./contact";
import {
  Availability,
  CareerTimeline,
  SocialLinks,
  ToolGroups,
} from "./Professional";

const expertiseIcons = [
  CodeXml,
  ScanLine,
  Palette,
  Sparkles,
  Clapperboard,
  BookOpen,
  BriefcaseBusiness,
  Printer,
] as const;

export function Home() {
  const [titleLead, titleAccent] = profile.positioning.split(" & ");
  return (
    <div className="container profile-page">
      <section className="home-hero">
        <div>
          <p className="eyebrow">
            <span /> Available for work{" "}
            <i className="hero-divider" aria-hidden="true" /> {profile.location}
          </p>
          <p className="hero-greeting">Hello, I&apos;m {profile.name}.</p>
          <h1>
            {titleLead} &amp; <span>{titleAccent}</span>
          </h1>
          <p className="hero-copy">
            Building practical digital solutions through technology, design and
            creative innovation.
          </p>
          <div className="profile-actions">
            <Link className="button primary" to="/projects">
              Explore My Work <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="button secondary" to={contactPath()}>
              Hire Me <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <SocialLinks />
        </div>
        <ProfilePortrait />
      </section>
      <dl className="profile-highlights" aria-label="Professional highlights">
        <div>
          <dt>Multidisciplinary professional experience</dt>
          <dd>{profile.multidisciplinaryExperience.replace("About ", "~")}</dd>
          <dd className="highlight-date">
            <small>As of {profile.experienceAsOf}</small>
          </dd>
        </div>
        <div>
          <dt>Freelance web development and digital design</dt>
          <dd>{profile.freelanceExperience}</dd>
          <dd className="highlight-date">
            <small>As of {profile.experienceAsOf}</small>
          </dd>
        </div>
        {projects.length > 0 && (
          <div>
            <dt>Software and website projects</dt>
            <dd>{projects.length}</dd>
          </div>
        )}
        <div>
          <dt>Professional roles</dt>
          <dd>{experience.dated.length + experience.earlier.length}</dd>
        </div>
      </dl>
      <section className="profile-section profile-split">
        <div>
          <p className="eyebrow">About me</p>
          <h2>A multidisciplinary career</h2>
        </div>
        <div>
          <p className="profile-lede">{biography.preview}</p>
          <Link className="text-action" to="/about">
            Read my profile <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="profile-section">
        <h2>Core expertise</h2>
        <div className="expertise-grid">
          {expertise.map(({ title, description }, index) => {
            const Icon = expertiseIcons[index];
            return (
              <article key={title}>
                {Icon && <Icon size={21} aria-hidden="true" />}
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
        <div className="phase4-home-links">
          <Link className="text-action" to="/creative">
            Explore the Creative Portfolio{" "}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link className="text-action" to="/qa">
            Explore the QA Portfolio <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="profile-section" aria-labelledby="featured-heading">
        <h2 id="featured-heading" tabIndex={-1}>
          Featured projects
        </h2>
        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>
      </section>
      <section className="profile-section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Professional experience</h2>
        <CareerTimeline />
        <Link className="text-action" to="/about">
          View my career history <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link className="text-action resume-home-link" to="/resume">
          View HTML résumé <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>
      <section className="profile-section">
        <h2>Tools and technologies</h2>
        <ToolGroups />
      </section>
      <section className="profile-section profile-split">
        <div>
          <h2>Services</h2>
          <ul className="service-preview">
            {services.map(({ id, title }) => (
              <li key={id}>{title}</li>
            ))}
          </ul>
          <Link className="text-action" to="/services">
            View all services <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="education-preview">
          <h2>Education</h2>
          <h3>{education[0].school}</h3>
          <p>{education[0].program}</p>
          <p>
            {education[0].dates} · {education[0].status}
          </p>
        </div>
      </section>
      <Availability />
    </div>
  );
}
