import { DirectContact } from "./DirectContact";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import { ArrowUpRight, GitFork, Menu, Palette } from "lucide-react";
import { profile } from "@/profile";
import { Home } from "./Home";
import { ProjectCatalogue, ProjectDetail } from "./ProjectPages";
import { ResumePage, ServicesPage } from "./ProfessionalPages";
import { ContactPage } from "./ContactPage";
import { About } from "./About";
import {
  CreativeDetail,
  CreativePortfolio,
  QaDetail,
  QaPortfolio,
} from "./PortfolioPages";
import { readPreference, resolveTheme, themeKey } from "./theme";
import { Button, Dialog } from "./ui";
import { releaseMetadata } from "./releaseMetadata";

const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Creative Portfolio", "/creative"],
  ["QA Portfolio", "/qa"],
  ["Services", "/services"],
  ["Résumé", "/resume"],
  ["Contact", "/contact"],
] as const;

const Showcase = import.meta.env.DEV
  ? lazy(() =>
      import("./Showcase").then(({ Showcase }) => ({ default: Showcase })),
    )
  : null;

const PortfolioFixtures = import.meta.env.DEV
  ? lazy(() =>
      import("./development/PortfolioFixtures").then(
        ({ PortfolioFixtures }) => ({ default: PortfolioFixtures }),
      ),
    )
  : null;

function PortfolioRoute({
  section,
  detail = false,
}: {
  section: "creative" | "qa";
  detail?: boolean;
}) {
  const { search } = useLocation();
  if (
    PortfolioFixtures &&
    new URLSearchParams(search).get("preview") === "fixtures"
  ) {
    return (
      <Suspense fallback={<p role="status">Loading development preview</p>}>
        <PortfolioFixtures section={section} detail={detail} />
      </Suspense>
    );
  }
  if (section === "creative")
    return detail ? <CreativeDetail /> : <CreativePortfolio />;
  return detail ? <QaDetail /> : <QaPortfolio />;
}
function ThemeControl() {
  const [preference, setPreference] = useState(() => {
    try {
      return readPreference(localStorage.getItem(themeKey));
    } catch {
      return "system" as const;
    }
  });
  useEffect(() => {
    const query = matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
      document.documentElement.dataset.theme = resolveTheme(
        preference,
        query.matches,
      );
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [preference]);
  return (
    <label className="theme-control">
      <Palette size={17} aria-hidden="true" />
      <select
        aria-label="Color theme"
        value={preference}
        onChange={(event) => {
          const next = readPreference(event.currentTarget.value);
          setPreference(next);
          try {
            localStorage.setItem(themeKey, next);
          } catch {
            /* The current selection still works. */
          }
        }}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  return navigation.map(([label, path]) => (
    <NavLink key={path} to={path} end={path === "/"} onClick={onNavigate}>
      {label}
    </NavLink>
  ));
}

export function App() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const content = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (import.meta.env.PROD) {
      const metadata = releaseMetadata(pathname);
      document.title = metadata.title;
      const settings = [
        ['meta[name="description"]', metadata.description],
        ['meta[property="og:title"]', metadata.title],
        ['meta[property="og:description"]', metadata.description],
        [
          'meta[name="robots"]',
          metadata.indexable ? "index,follow" : "noindex,follow",
        ],
      ] as const;
      for (const [selector, value] of settings)
        document.querySelector(selector)?.setAttribute("content", value);
      const configured =
        import.meta.env.VITE_SITE_URL ||
        document.querySelector<HTMLMetaElement>('meta[property="og:image"]')
          ?.content;
      if (configured) {
        const canonical =
          document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
          document.createElement("link");
        const shareUrl =
          document.querySelector<HTMLMetaElement>('meta[property="og:url"]') ??
          document.createElement("meta");
        if (metadata.indexable) {
          const url = new URL(metadata.path, new URL(configured).origin).href;
          canonical.rel = "canonical";
          canonical.href = url;
          shareUrl.setAttribute("property", "og:url");
          shareUrl.content = url;
          document.head.append(canonical, shareUrl);
        } else {
          canonical.remove();
          shareUrl.remove();
        }
      }
    } else if (!/^\/(?:projects|creative|qa)(?:\/|$)/.test(pathname)) {
      const title =
        navigation.find(([, path]) => pathname === path)?.[0] ??
        (pathname === "/design-system" && Showcase
          ? "Design system"
          : "Page unavailable");
      document.title = `${title} | ${profile.name}`;
    }
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      content.current?.focus();
    }
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      target?.focus();
      target?.scrollIntoView();
    }
  }, [pathname, hash]);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 70rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-row">
          <Link
            className="brand"
            to="/"
            aria-label={profile.initials + " " + profile.name + " home"}
          >
            <span aria-hidden="true">{profile.initials}</span>
            <strong>{profile.name}</strong>
          </Link>
          <nav className="desktop-nav" aria-label="Primary">
            <Navigation />
          </nav>
          <div className="header-actions">
            <ThemeControl />
            <Button
              className="secondary icon menu-button"
              aria-label="Open navigation"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} />
            </Button>
          </div>
        </div>
      </header>
      <Dialog
        title="Navigation"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      >
        <nav className="mobile-nav" aria-label="Mobile">
          <Navigation
            onNavigate={() => {
              setMenuOpen(false);
              requestAnimationFrame(() => content.current?.focus());
            }}
          />
        </nav>
      </Dialog>
      <main ref={content} id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<ProjectCatalogue />} />
          <Route
            path="/creative"
            element={<PortfolioRoute section="creative" />}
          />
          <Route
            path="/creative/:slug"
            element={<PortfolioRoute section="creative" detail />}
          />
          <Route path="/qa" element={<PortfolioRoute section="qa" />} />
          <Route
            path="/qa/:slug"
            element={<PortfolioRoute section="qa" detail />}
          />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          {Showcase && (
            <Route
              path="/design-system"
              element={
                <Suspense fallback={<p role="status">Loading preview</p>}>
                  <Showcase />
                </Suspense>
              }
            />
          )}
          <Route
            path="*"
            element={
              <section className="container placeholder">
                <h1>Page unavailable</h1>
                <p>The portfolio has no page at this address.</p>
                <Link to="/">Return home</Link>
              </section>
            }
          />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container footer-row">
          <span>
            {profile.name}{" "}
            <span className="footer-location">· {profile.location}</span>
          </span>
          <div className="footer-links">
            <Link to="/contact">Contact</Link>
            <DirectContact compact />
            {profile.socials.map(({ label, href }) => (
              <a href={href} key={href}>
                <GitFork size={18} aria-hidden="true" /> {label}{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
