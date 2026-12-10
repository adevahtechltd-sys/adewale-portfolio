import { useEffect } from "react";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Images, ScanLine, Search } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router";
import { ProjectGallery } from "./ProjectGallery";
import { profile } from "./profile";
import {
  approvedMedia,
  creativeCategories,
  creativeExpertise,
  creativeWork,
  qaCases,
  qaCategories,
  qaCompetencies,
  qaMethod,
  searchPortfolio,
  visibleRecords,
} from "./portfolioContent";
import type {
  CreativeWork,
  PortfolioRecord,
  PortfolioVideo,
  QaCase,
} from "./portfolioContent";
import { Status, Tag } from "./ui";

type PortfolioProps<T> = { records?: readonly T[]; preview?: boolean };
type CollectionProps<T extends PortfolioRecord<string>> = {
  records: readonly T[];
  categories: readonly string[];
  label: string;
  title: string;
  base: "/creative" | "/qa";
  preview: boolean;
  renderCard: (item: T) => ReactNode;
};

function usePortfolioTitle(title: string) {
  useEffect(() => {
    if (import.meta.env.PROD) return;
    const original = document.title;
    document.title = `${title} | ${profile.name}`;
    return () => {
      document.title = original;
    };
  }, [title]);
}

function Expertise({
  title,
  items,
}: {
  title: string;
  items: readonly { title: string; text: string }[];
}) {
  return (
    <section className="profile-section portfolio-section">
      <h2>{title}</h2>
      <div className="expertise-grid">
        {items.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function PreviewNotice({ preview }: { preview: boolean }) {
  return (
    preview && (
      <p className="portfolio-preview" role="note">
        Development fixtures · illustrative assets and scenarios for testing
      </p>
    )
  );
}

function PortfolioIntro({
  title,
  preview,
  children,
}: {
  title: string;
  preview: boolean;
  children: ReactNode;
}) {
  return (
    <header className="project-intro portfolio-intro">
      <PreviewNotice preview={preview} />
      <h1>{title}</h1>
      <p className="profile-lede">{children}</p>
    </header>
  );
}

function PortfolioContact({ title }: { title: string }) {
  return (
    <section className="profile-contact portfolio-contact">
      <h2>{title}</h2>
      <p>
        Available for employment, freelance projects and technical
        collaboration.
      </p>
      <Link className="text-action" to="/#availability-title">
        View my availability <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}

function EmptyPortfolio({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="catalogue-empty">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

function PortfolioCollection<T extends PortfolioRecord<string>>({
  records,
  categories,
  label,
  title,
  base,
  preview,
  renderCard,
}: CollectionProps<T>) {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const categoryParam = params.get("category") ?? "";
  const category = categories.includes(categoryParam) ? categoryParam : "";
  const visible = visibleRecords(records);
  const results = searchPortfolio(visible, query, category);
  function update(name: string, value: string) {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: name === "q", preventScrollReset: true });
  }
  return (
    <section
      className="profile-section portfolio-section"
      aria-labelledby={`${base.slice(1)}-collection`}
    >
      <h2 id={`${base.slice(1)}-collection`}>{title}</h2>
      <div
        className="catalogue-toolbar portfolio-toolbar"
        aria-label={`${label} filters`}
        role="group"
      >
        <label className="catalogue-field catalogue-search">
          Search {label}
          <span>
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              placeholder="Title, category or description"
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
        <button
          className="button secondary"
          type="button"
          disabled={!query && !categoryParam}
          onClick={() =>
            setParams(preview ? { preview: "fixtures" } : {}, {
              preventScrollReset: true,
            })
          }
        >
          Clear filters
        </button>
      </div>
      {!visible.length ? (
        <EmptyPortfolio
          title={
            base === "/creative"
              ? "Creative samples awaiting approval"
              : "QA case studies awaiting authorization"
          }
        >
          {base === "/creative"
            ? "Owner-approved artwork and case studies will appear here once publication rights are confirmed."
            : "Authorized, anonymized defect reports and evidence will appear here when they are available for public use."}
        </EmptyPortfolio>
      ) : (
        <>
          <p className="catalogue-count" role="status">
            {results.length} {results.length === 1 ? "result" : "results"}
          </p>
          {results.length ? (
            <div className="featured-grid portfolio-grid">
              {results.map(renderCard)}
            </div>
          ) : (
            <EmptyPortfolio title="No matching results">
              Try a different search or clear the category filter.
            </EmptyPortfolio>
          )}
        </>
      )}
    </section>
  );
}

function caseHref(base: string, slug: string, preview: boolean) {
  return `${base}/${slug}${preview ? "?preview=fixtures" : ""}`;
}

function CreativeCard({
  item,
  preview,
}: {
  item: CreativeWork;
  preview: boolean;
}) {
  const image = approvedMedia(item.images)[0];
  return (
    <article className="featured-card portfolio-card">
      <div className="portfolio-cover">
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
          />
        ) : (
          <Images size={34} aria-label="Artwork unavailable" />
        )}
      </div>
      <div className="featured-caption">
        <p className="eyebrow">{item.category}</p>
        <h3>{item.title}</h3>
        {item.status && <Status>{item.status}</Status>}
        {item.summary && <p className="project-summary">{item.summary}</p>}
        <Link
          className="text-action"
          to={caseHref("/creative", item.slug, preview)}
          aria-label={`View creative case: ${item.title}`}
        >
          View case study <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function QaCard({ item, preview }: { item: QaCase; preview: boolean }) {
  return (
    <article className="featured-card portfolio-card qa-card">
      <div className="featured-caption">
        <p className="eyebrow">{item.category}</p>
        <h3>{item.title}</h3>
        {item.disclosure === "illustrative" && (
          <Status>Illustrative scenario</Status>
        )}
        {item.summary && <p className="project-summary">{item.summary}</p>}
        <Link
          className="text-action"
          to={caseHref("/qa", item.slug, preview)}
          aria-label={`View QA case: ${item.title}`}
        >
          View defect report <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function CreativePortfolio({
  records = creativeWork,
  preview = false,
}: PortfolioProps<CreativeWork>) {
  usePortfolioTitle("Creative Portfolio");
  const featured = visibleRecords(records).filter(({ featured }) => featured);
  return (
    <div className="container project-page portfolio-page">
      <PortfolioIntro title="Creative Portfolio" preview={preview}>
        Graphic design, branding, commercial printing, interface design and
        multimedia work by {profile.name}.
      </PortfolioIntro>
      <Expertise title="Creative expertise" items={creativeExpertise} />
      {!!featured.length && (
        <section className="profile-section portfolio-section">
          <h2>Featured creative work</h2>
          <div className="featured-grid">
            {featured.map((item) => (
              <CreativeCard key={item.id} item={item} preview={preview} />
            ))}
          </div>
        </section>
      )}
      <PortfolioCollection
        records={records}
        categories={creativeCategories}
        label="creative work"
        title="Creative gallery"
        base="/creative"
        preview={preview}
        renderCard={(item) => (
          <CreativeCard key={item.id} item={item} preview={preview} />
        )}
      />
      <PortfolioContact title="Have a creative project in mind?" />
    </div>
  );
}

export function QaPortfolio({
  records = qaCases,
  preview = false,
}: PortfolioProps<QaCase>) {
  usePortfolioTitle("QA Portfolio");
  return (
    <div className="container project-page portfolio-page">
      <PortfolioIntro title="QA Portfolio" preview={preview}>
        Practical software testing, usability evaluation and defect
        documentation for web and mobile applications.
      </PortfolioIntro>
      <Expertise title="Testing competencies" items={qaCompetencies} />
      <section className="profile-section portfolio-section">
        <h2>Testing methodology</h2>
        <ol className="qa-method">
          {qaMethod.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <PortfolioCollection
        records={records}
        categories={qaCategories}
        label="QA cases"
        title="Defect case studies"
        base="/qa"
        preview={preview}
        renderCard={(item) => (
          <QaCard key={item.id} item={item} preview={preview} />
        )}
      />
      <aside className="portfolio-policy">
        <ScanLine size={22} aria-hidden="true" />
        <div>
          <h2>Confidentiality</h2>
          <p>
            I publish defect reports and evidence only with explicit
            authorization. Illustrative scenarios are labeled. Employer systems,
            private messages and customer data stay private.
          </p>
        </div>
      </aside>
      <PortfolioContact title="Looking for a software tester?" />
    </div>
  );
}

function DetailSection({
  title,
  value,
}: {
  title: string;
  value?: string | readonly string[];
}) {
  return value?.length ? (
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
  ) : null;
}

function DetailBack({
  base,
  preview,
  children,
}: {
  base: string;
  preview: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      className="text-action project-return"
      to={base + (preview ? "?preview=fixtures" : "")}
    >
      <ArrowLeft size={16} aria-hidden="true" /> {children}
    </Link>
  );
}

function VideoPreview({ video }: { video: PortfolioVideo }) {
  return (
    <figure className="portfolio-video">
      <video
        controls
        playsInline
        preload="none"
        poster={video.poster}
        aria-label={video.description}
      >
        <source src={video.src} type={video.mimeType} />
        {video.captionsFile && (
          <track
            kind="captions"
            src={video.captionsFile}
            srcLang="en"
            label="English"
          />
        )}
        Your browser does not support this video.
      </video>
      <figcaption>
        {video.description}
        {video.caption && ` · ${video.caption}`}
      </figcaption>
    </figure>
  );
}

export function CreativeDetail({
  records = creativeWork,
  preview = false,
}: PortfolioProps<CreativeWork>) {
  const { slug } = useParams();
  const visible = visibleRecords(records);
  const item = visible.find((entry) => entry.slug === slug);
  usePortfolioTitle(item?.title ?? "Creative case unavailable");
  if (!item)
    return (
      <section className="container project-page">
        <DetailBack base="/creative" preview={preview}>
          Creative Portfolio
        </DetailBack>
        <h1 className="portfolio-missing">Creative case unavailable</h1>
        <p>This case study is unavailable in the public portfolio.</p>
      </section>
    );
  const images = approvedMedia(item.images);
  const hero = images[0];
  const videos = approvedMedia(item.videos);
  const related = visible.filter(
    (other) => other.id !== item.id && item.related?.includes(other.id),
  );
  return (
    <article className="container project-page portfolio-page">
      <DetailBack base="/creative" preview={preview}>
        Creative Portfolio
      </DetailBack>
      <PreviewNotice preview={preview} />
      <header className="case-intro portfolio-detail-intro">
        <div>
          <p className="eyebrow">{item.category}</p>
          <h1>{item.title}</h1>
          {item.status && <Status>{item.status}</Status>}
          {item.summary && <p className="profile-lede">{item.summary}</p>}
          {(item.date || item.client?.permission === "confirmed") && (
            <p className="project-summary">
              {[
                item.date,
                item.client?.permission === "confirmed"
                  ? item.client.displayName
                  : undefined,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
        </div>
        {hero && (
          <figure className="portfolio-hero-image">
            <img
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
            />
            {hero.caption && <figcaption>{hero.caption}</figcaption>}
          </figure>
        )}
      </header>
      <DetailSection title="Creative brief" value={item.brief} />
      <DetailSection title="Design objective" value={item.objective} />
      <DetailSection title="My contribution" value={item.contribution} />
      <DetailSection title="Creative approach" value={item.process} />
      <DetailSection title="Tools and techniques" value={item.tools} />
      <DetailSection title="Deliverables" value={item.deliverables} />
      <DetailSection title="AI-assisted creation" value={item.aiDisclosure} />
      <ProjectGallery images={images} heading="Creative images" />
      {!!videos.length && (
        <section className="case-section">
          <h2>Video previews</h2>
          {videos.map((video) => (
            <VideoPreview key={video.src} video={video} />
          ))}
        </section>
      )}
      {!!related.length && (
        <section className="case-section">
          <h2>Related creative work</h2>
          <div className="featured-grid">
            {related.map((other) => (
              <CreativeCard key={other.id} item={other} preview={preview} />
            ))}
          </div>
        </section>
      )}
      <PortfolioContact title="Interested in collaborating?" />
    </article>
  );
}

export function QaDetail({
  records = qaCases,
  preview = false,
}: PortfolioProps<QaCase>) {
  const { slug } = useParams();
  const visible = visibleRecords(records);
  const item = visible.find((entry) => entry.slug === slug);
  usePortfolioTitle(item?.title ?? "QA case unavailable");
  if (!item)
    return (
      <section className="container project-page">
        <DetailBack base="/qa" preview={preview}>
          QA Portfolio
        </DetailBack>
        <h1 className="portfolio-missing">QA case unavailable</h1>
        <p>This case study is unavailable in the public portfolio.</p>
      </section>
    );
  const context = [item.platformName, item.platformType, item.featureArea]
    .filter(Boolean)
    .join(" · ");
  const assessments = [
    item.severity && `${item.severity.basis} severity: ${item.severity.label}`,
    item.priority && `${item.priority.basis} priority: ${item.priority.label}`,
  ].filter((value): value is string => Boolean(value));
  const related = visible.filter(
    (other) => other.id !== item.id && item.related?.includes(other.id),
  );
  return (
    <article className="container project-page portfolio-page">
      <DetailBack base="/qa" preview={preview}>
        QA Portfolio
      </DetailBack>
      <PortfolioIntro title={item.title} preview={preview}>
        {item.summary}
      </PortfolioIntro>
      <div className="project-labels">
        <Tag>{item.category}</Tag>
        {item.disclosure === "illustrative" && (
          <Status>Illustrative scenario</Status>
        )}
      </div>
      <DetailSection title="Application context" value={context} />
      <DetailSection title="Issue description" value={item.issue} />
      {(item.expected || item.actual) && (
        <section className="case-section" aria-labelledby="qa-behaviour">
          <h2 id="qa-behaviour">Expected versus actual behaviour</h2>
          {preview && (
            <p className="portfolio-preview">
              Development fixture · illustrative scenario
            </p>
          )}
          <div className="behaviour-grid">
            {item.expected && (
              <div>
                <h3>Expected behaviour</h3>
                <p>{item.expected}</p>
              </div>
            )}
            {item.actual && (
              <div>
                <h3>Actual behaviour</h3>
                <p>{item.actual}</p>
              </div>
            )}
          </div>
        </section>
      )}
      <DetailSection title="User impact" value={item.impact} />
      <DetailSection title="Assessment" value={assessments} />
      <DetailSection title="My contribution" value={item.contribution} />
      <ProjectGallery
        images={approvedMedia(item.images)}
        heading="Approved visual evidence"
      />
      <DetailSection
        title="Recommended improvement"
        value={item.recommendation}
      />
      <DetailSection
        title="Verified resolution"
        value={item.resolution?.verified ? item.resolution.summary : undefined}
      />
      <DetailSection
        title="Retest evidence"
        value={item.retest?.verified ? item.retest.summary : undefined}
      />
      {!!related.length && (
        <section className="case-section">
          <h2>Related QA cases</h2>
          <div className="featured-grid">
            {related.map((other) => (
              <QaCard key={other.id} item={other} preview={preview} />
            ))}
          </div>
        </section>
      )}
      <PortfolioContact title="Need help evaluating an application?" />
    </article>
  );
}
