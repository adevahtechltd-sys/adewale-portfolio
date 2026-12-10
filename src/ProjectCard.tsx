import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { projectLinks } from "./projects";
import type { Project } from "./projects";
import { Status, Tag } from "./ui";

export function ProjectArtwork({ project }: { project: Project }) {
  const image = project.images?.[0];
  const name = project.title.split(" (", 1)[0] ?? project.title;
  const acronym = name.match(/^[A-Z]{2,3}(?=\s|$)/)?.[0];
  return (
    <div className={image ? "project-art project-art-evidence" : "project-art"}>
      {image ? (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
        />
      ) : (
        <>
          <span aria-hidden="true">
            {acronym ??
              name
                .split(/\s+/)
                .slice(0, 2)
                .map((word) => word[0])
                .join("")}
          </span>
          <small>Project artwork</small>
        </>
      )}
    </div>
  );
}

export function ProjectExternalLinks({ project }: { project: Project }) {
  return projectLinks(project).map(({ href, kind }) => (
    <a className="text-action" href={href} key={href}>
      {kind === "source" ? "Source repository" : "View Demo"}{" "}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  ));
}

export function ProjectCard({
  project,
  identifyFeatured = false,
}: {
  project: Project;
  identifyFeatured?: boolean;
}) {
  return (
    <article className="featured-card project-card">
      <ProjectArtwork project={project} />
      <div className="featured-caption">
        <div className="project-labels">
          {project.category && <p className="eyebrow">{project.category}</p>}
          {identifyFeatured && project.featured && <Tag>Featured</Tag>}
        </div>
        <h3>{project.title}</h3>
        {project.status && <Status>{project.status}</Status>}
        {project.description && (
          <p className="project-summary">{project.description}</p>
        )}
        {!!project.technologies?.length && (
          <ul className="profile-tags">
            {project.technologies.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
        )}
        <div className="project-card-actions">
          <Link
            className="text-action"
            to={`/projects/${project.slug}`}
            aria-label={`View case study: ${project.title}`}
          >
            View Case Study <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <ProjectExternalLinks project={project} />
        </div>
      </div>
    </article>
  );
}
