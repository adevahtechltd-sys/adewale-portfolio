import process from "node:process";
import { URL } from "node:url";
import console from "node:console";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

process.env.NODE_ENV = "production";
const { createServer, loadEnv } = await import("vite");
const configuredOrigin =
  process.env.VITE_SITE_URL ||
  loadEnv("production", process.cwd()).VITE_SITE_URL;
const origin = new URL(configuredOrigin || "https://adewalesunday.netlify.app")
  .origin;
const server = await createServer({
  mode: "production",
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null, hmr: false },
  define: { "import.meta.env.DEV": "false", "import.meta.env.PROD": "true" },
});

const escape = (value) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );

try {
  const { render, releaseMetadata, releasePaths } = await server.ssrLoadModule(
    "/src/entry-server.tsx",
  );
  const template = await readFile("dist/index.html", "utf8");
  const portrait = origin + "/images/profile/portrait-desktop.webp";
  for (const path of [...releasePaths, "/404"]) {
    const page = releaseMetadata(path);
    const canonical = origin + path;
    const metadata = [
      "<title>" + escape(page.title) + "</title>",
      '<meta name="description" content="' + escape(page.description) + '">',
      '<meta name="robots" content="' +
        (page.indexable ? "index,follow" : "noindex,follow") +
        '">',
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="Adewale Sunday">',
      '<meta property="og:title" content="' + escape(page.title) + '">',
      '<meta property="og:description" content="' +
        escape(page.description) +
        '">',
      '<meta property="og:image" content="' + escape(portrait) + '">',
      '<meta property="og:image:alt" content="Professional portrait of Adewale Sunday">',
      '<meta name="twitter:card" content="summary">',
      ...(page.indexable
        ? [
            '<link rel="canonical" href="' + escape(canonical) + '">',
            '<meta property="og:url" content="' + escape(canonical) + '">',
          ]
        : []),
      ...(path === "/"
        ? [
            '<script type="application/ld+json">' +
              JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Adewale Sunday",
                jobTitle: "Digital Product Developer & Creative Technologist",
                url: canonical,
                image: portrait,
                sameAs: ["https://github.com/adevahtechltd-sys"],
              }).replace(/</g, "\\u003c") +
              "</script>",
          ]
        : []),
    ].join("\n");
    // Keep the source shell simple. Route metadata is inserted only once.
    const cleanTemplate = template
      .replace(/<meta\s+name="description"[^>]*>/, "")
      .replace(/<meta\s+property="og:(?:type|title|description)"[^>]*>/g, "");
    const output = cleanTemplate
      .replace(/<title>.*?<\/title>/s, () => metadata)
      .replace(
        '<div id="root"></div>',
        () => '<div id="root">' + render(path) + "</div>",
      );
    const file =
      path === "/404"
        ? "dist/404.html"
        : join("dist", path.slice(1), "index.html");
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, output);
    if (path !== "/" && path !== "/404") {
      await writeFile(join("dist", path.slice(1) + ".html"), output);
    }
  }
  const rewrites = releasePaths
    .filter((path) => path !== "/")
    .map((path) => path + " " + path + "/index.html 200");
  await writeFile(
    "dist/_redirects",
    [...rewrites, "/* /404.html 404"].join("\n") + "\n",
  );
  const urls = releasePaths.map(
    (path) => "<url><loc>" + escape(origin + path) + "</loc></url>",
  );
  await writeFile(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.join("\n") +
      "\n</urlset>\n",
  );
  await writeFile(
    "dist/robots.txt",
    "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
  );
  console.log(
    "Prerendered " + releasePaths.length + " indexable routes and a 404 page.",
  );
} finally {
  await server.close();
}
