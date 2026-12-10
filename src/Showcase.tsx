import { useState } from "react";
import { ProjectGallery } from "./ProjectGallery";
import { ArrowUpRight } from "lucide-react";
import {
  Button,
  Card,
  Dialog,
  EmptyState,
  LoadingState,
  SectionHeading,
  Status,
  Tag,
  TimelineItem,
} from "./ui";

export function Showcase() {
  const [dialogOpen, setDialogOpen] = useState(false);
  if (
    new URLSearchParams(window.location.search).get("gallery") === "fixture"
  ) {
    const pixel =
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a0RkAAAAASUVORK5CYII=";
    return (
      <div className="container showcase">
        <h1>Gallery test fixture</h1>
        <ProjectGallery
          images={[
            {
              src: pixel + "#desktop",
              alt: "Desktop test image",
              viewport: "Desktop",
              width: 1,
              height: 1,
            },
            {
              src: pixel + "#mobile",
              alt: "Mobile test image",
              viewport: "Mobile",
              width: 1,
              height: 1,
            },
          ]}
        />
      </div>
    );
  }
  return (
    <div className="container showcase">
      <p className="eyebrow">
        <span /> Development preview
      </p>
      <h1>Design system</h1>
      <section>
        <SectionHeading title="Colour and spacing">
          Theme tokens and the 4 px spacing scale.
        </SectionHeading>
        <div className="swatches">
          {["canvas", "surface", "text", "muted", "accent", "sky"].map(
            (token) => (
              <div key={token}>
                <div
                  className="swatch"
                  style={{ background: `var(--${token})` }}
                />
                <span>{token}</span>
              </div>
            ),
          )}
        </div>
        <div className="spacing">
          {[4, 8, 16, 24, 32, 48].map((size) => (
            <div key={size}>
              <span style={{ width: size }} />
              {size} px
            </div>
          ))}
        </div>
      </section>
      <section>
        <SectionHeading title="Typography">
          Space Grotesk headings with Inter body text.
        </SectionHeading>
        <p className="display-sample">Digital product development</p>
        <h3>Project heading</h3>
        <p>Readable, practical interfaces for complex tasks.</p>
      </section>
      <section>
        <SectionHeading title="Controls" />
        <div className="control-row">
          <Button className="primary" onClick={() => setDialogOpen(true)}>
            Open preview
          </Button>
          <Button className="secondary" onClick={() => setDialogOpen(true)}>
            Secondary action
          </Button>
          <Button
            className="secondary icon"
            aria-label="Open preview dialog"
            onClick={() => setDialogOpen(true)}
          >
            <ArrowUpRight size={18} />
          </Button>
          <Button className="secondary" disabled>
            Unavailable
          </Button>
        </div>
        <label className="field">
          Project search
          <input type="search" placeholder="Search by title" />
        </label>
      </section>
      <section>
        <SectionHeading title="Portfolio components" />
        <div className="component-grid">
          <Card>
            <Status>In Development</Status>
            <h3>WordWalk</h3>
            <Tag>Project card preview</Tag>
          </Card>
          <Card>
            <h3>Software testing &amp; QA</h3>
            <p>Service card preview</p>
          </Card>
          <TimelineItem title="Coding &amp; AI Instructor">
            Honeyland Schools · September 2024 – August 2025
          </TimelineItem>
          <EmptyState title="No matching projects">
            Clear the filters to see more projects.
          </EmptyState>
          <LoadingState>Loading projects</LoadingState>{" "}
        </div>
      </section>
      <Dialog
        title="Component preview"
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
      >
        <p>Dialogs support keyboard navigation and Escape to close.</p>
      </Dialog>
    </div>
  );
}
