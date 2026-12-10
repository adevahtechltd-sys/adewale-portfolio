import { useEffect } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router";
import { filterProjects, projectLinks, projects } from "./projects";
import {
  ProjectArtwork,
  ProjectCard,
  ProjectExternalLinks,
} from "./ProjectCard";
import { ProjectGallery } from "./ProjectGallery";
import { Status, Tag } from "./ui";
import { profile } from "./profile";

const categories = [
  ...new Set(projects.map(({ category }) => category ?? "Uncategorized")),
].sort();
const statuses = [
  ...new Set(projects.map(({ status }) => status ?? "Unconfirmed")),
].sort();

function useProjectMetadata(title: string, description: string, path: string) {
  useEffect(() => {
    if (import.meta.env.PROD) return;
    const previousTitle = document.title;
    document.title = `${title} | ${profile.name}`;
    const previousDescription = document.querySelector(
      'meta[name="description"]',
    );
    const originalDescription = previousDescription?.getAttribute("content");
    previousDescription?.setAttribute("content", description);
    const restoreMetadata = (
      [
        ["og:title", document.title],
        ["og:description", description],
      ] as const
    ).map(([property, content]) => {
      const meta = document.querySelector<HTMLMetaElement>(
        `meta[property="${property}"]`,
      );
      if (!meta) return () => {};
      const previous = meta.content;
      meta.content = content;
      return () => {
        meta.content = previous;
      };
    });
    const canonical = document.createElement("link");
    const shareUrl = document.createElement("meta");
    const configuredOrigin = import.meta.env.VITE_SITE_URL;
    if (configuredOrigin) {
      try {
        const origin = new URL(configuredOrigin);
        if (origin.protocol === "https:" || origin.protocol === "http:") {
          canonical.rel = "canonical";
          canonical.href = new URL(path, origin).href;
          shareUrl.setAttribute("property", "og:url");
          shareUrl.content = canonical.href;
          document.head.append(canonical, shareUrl);
        }
      } catch {
        // Canonical metadata becomes available when a valid origin is configured.
      }
    }
    return () => {
      document.title = previousTitle;
      if (originalDescription !== undefined && originalDescription !== null) {
        previousDescription?.setAttribute("content", originalDescription);
      }
      restoreMetadata.forEach((restore) => restore());
      canonical.remove();
      shareUrl.remove();
    };
  }, [title, description, path]);
}

export function ProjectCatalogue() {
  useProjectMetadata(
    "Projects",
    "Explore the project library by name, discipline, status and technology.",
    "/projects",
  );
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const rawCategory = params.get("category") ?? "";
  const rawStatus = params.get("status") ?? "";
  const category = categories.includes(rawCategory) ? rawCategory : "";
  const status = statuses.some((value) => value === rawStatus) ? rawStatus : "";
  const results = filterProjects(projects, { query, category, status });
  const hasFilters = Boolean(query || rawCategory || rawStatus);

  function update(name: string, value: string) {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: name === "q", preventScrollReset: true });
  }

  return (
    <div className="container project-page">
      <header className="project-intro">
        <h1>Projects</h1>
        <p className="profile-lede">
          I independently plan, design and develop software with AI-assisted
          tools. My work draws on experience in software QA, web development,
          digital design and technology education.
        </p>
      </header>
      <section className="catalogue-toolbar" aria-label="Project filters">
        <label className="catalogue-field catalogue-search">
          Search projects
          <span>
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              placeholder="Name, category or technology"
              onChange={(event) => update("q", event.target.value)}
            />
          </span>
        </label>
        <label className="catalogue-field">
          Category
          <select
            value={category}
            onChange={(event) => update("category", event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <label className="catalogue-field">
          Status
          <select
            value={status}
            onChange={(event) => update("status", event.target.value)}
          >
            <option value="">All statuses</option>
            {statuses.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="button secondary"
          disabled={!hasFilters}
          onClick={() => setParams({}, { preventScrollReset: true })}
        >
          Clear filters
        </button>
      </section>
      <p className="catalogue-count" role="status">
        {results.length} of {projects.length}{" "}
        {projects.length === 1 ? "project" : "projects"}
      </p>
      {results.length ? (
        <div className="featured-grid">
          {results.map((project) => (
            <ProjectCard key={project.id} project={project} identifyFeatured />
          ))}
        </div>
      ) : (
        <section className="catalogue-empty">
          <h2>No matching projects</h2>
          <p>Try a shorter search or clear a filter to see more projects.</p>
        </section>
      )}
    </div>
  );
}

function CaseSection({
  title,
  value,
}: {
  title: string;
  value?: string | readonly string[];
}) {
  if (!value?.length) return null;
  return (
    <section className="case-section">
      <h2>{title}</h2>
      {typeof value === "string" ? (
        <p>{value}</p>
      ) : (
        <ul>
          {value.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const summary =
    project?.description ??
    (project
      ? `${project.title} is included in ${profile.name}'s project inventory.`
      : "This project is unavailable in the portfolio.");
  useProjectMetadata(
    project?.title ?? "Project unavailable",
    summary,
    project ? `/projects/${project.slug}` : "/projects",
  );
  const related = projects.filter((item) =>
    project?.related?.includes(item.id),
  );

  return (
    <article className="container project-page">
      <Link className="text-action project-return" to="/projects">
        <ArrowLeft size={16} aria-hidden="true" /> All projects
      </Link>
      {!project ? (
        <header className="project-intro">
          <h1>Project unavailable</h1>
          <p>{summary}</p>
        </header>
      ) : (
        <>
          <header className="case-intro">
            <div>
              <div className="project-labels">
                {project.category && (
                  <p className="eyebrow">{project.category}</p>
                )}
                {project.status && <Status>{project.status}</Status>}
              </div>
              <h1>{project.title}</h1>
              <p className="profile-lede">{summary}</p>
            </div>
            <ProjectArtwork project={project} />
          </header>
          <CaseSection title="Overview" value={project.overview} />
          <CaseSection title="Problem" value={project.problem} />
          <CaseSection title="Audience" value={project.audience} />
          <CaseSection title="Solution" value={project.solution} />
          <CaseSection title="My contribution" value={project.role} />
          <CaseSection
            title="Implemented features"
            value={project.implemented}
          />
          <CaseSection
            title="Demonstrated workflows and interfaces"
            value={project.demonstrated}
          />
          <CaseSection
            title="Source-documented capabilities"
            value={project.sourceDocumented}
          />
          {!!project.technologies?.length && (
            <section className="case-section">
              <h2>Technologies</h2>
              <ul className="profile-tags">
                {project.technologies.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <CaseSection title="Architecture" value={project.architecture} />
          <CaseSection
            title="Development milestones"
            value={project.milestones}
          />
          <ProjectGallery images={project.images ?? []} />
          <CaseSection title="Testing evidence" value={project.testing} />
          <CaseSection
            title="Current limitations"
            value={project.limitations}
          />
          <CaseSection
            title="Evidence sources"
            value={project.evidence?.map(
              ({ kind, note }) => kind + " · " + note,
            )}
          />
          <CaseSection title="Planned work" value={project.planned} />
          {!!projectLinks(project).length && (
            <section className="case-section">
              <h2>Project links</h2>
              <ProjectExternalLinks project={project} />
            </section>
          )}
          {!!related.length && (
            <section className="case-section">
              <h2>Related projects</h2>
              <div className="featured-grid">
                {related.map((item) => (
                  <ProjectCard key={item.id} project={item} />
                ))}
              </div>
            </section>
          )}
          <section className="case-section case-contact">
            <h2>Interested in working together?</h2>
            <Link className="text-action" to="/#availability-title">
              View my availability
            </Link>
          </section>
        </>
      )}
    </article>
  );
}
