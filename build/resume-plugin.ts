import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import approvals from "../content/resume-approvals.json" with { type: "json" };
import { approvedResumeAssets } from "./resume-assets.ts";

export function resumeDownloads(directory: string): Plugin {
  const assets = approvedResumeAssets(approvals, (filename) => {
    const path = join(directory, filename);
    return existsSync(path) ? readFileSync(path) : undefined;
  });
  return {
    name: "approved-resume-downloads",
    config: () => ({
      define: {
        __RESUME_DOWNLOADS__: JSON.stringify(
          assets.map(({ download }) => download),
        ),
      },
    }),
    generateBundle() {
      for (const { download, source } of assets) {
        this.emitFile({ type: "asset", fileName: download.href, source });
      }
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const asset = assets.find(
          ({ download }) => request.url?.split("?")[0] === `/${download.href}`,
        );
        if (!asset) return next();
        response.setHeader("Content-Type", asset.mime);
        response.setHeader("Content-Length", asset.source.length);
        response.end(asset.source);
      });
    },
  };
}
