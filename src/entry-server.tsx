import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { MotionConfig } from "motion/react";
import { App } from "./App";
export { releaseMetadata, releasePaths } from "./releaseMetadata";

export function render(path: string) {
  return renderToString(
    <MotionConfig reducedMotion="always">
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </MotionConfig>,
  );
}
