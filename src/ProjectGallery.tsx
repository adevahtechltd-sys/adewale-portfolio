import { useId, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import type { ProjectImage } from "./projects";
import { Button, Dialog } from "./ui";

export function ProjectGallery({
  images,
  heading = "Project screenshots",
}: {
  images: readonly ProjectImage[];
  heading?: string;
}) {
  const headingId = useId();
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? undefined : images[active];
  function step(offset: number) {
    setActive((index) =>
      index === null ? null : (index + offset + images.length) % images.length,
    );
  }
  if (!images.length) return null;

  return (
    <section className="case-section" aria-labelledby={headingId}>
      <h2 id={headingId}>{heading}</h2>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <figure key={image.src}>
            <Button
              className="gallery-thumb"
              aria-label={`Enlarge ${image.alt}`}
              onClick={() => setActive(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
              />
              <Maximize2 size={18} aria-hidden="true" />
            </Button>
            {(image.viewport || image.caption) && (
              <figcaption>
                {[image.viewport, image.caption].filter(Boolean).join(" · ")}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      <Dialog
        title="Screenshot preview"
        open={current !== undefined}
        onClose={() => setActive(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {current && (
          <div className="gallery-viewer">
            <figure>
              <img
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
              />
              {(current.viewport || current.caption) && (
                <figcaption>
                  {[current.viewport, current.caption]
                    .filter(Boolean)
                    .join(" · ")}
                </figcaption>
              )}
            </figure>
            {images.length > 1 && (
              <div className="gallery-actions">
                <Button
                  className="secondary icon"
                  aria-label="Previous screenshot"
                  onClick={() => step(-1)}
                >
                  <ArrowLeft size={18} aria-hidden="true" />
                </Button>
                <p aria-live="polite">
                  Image {(active ?? 0) + 1} of {images.length}
                </p>
                <Button
                  className="secondary icon"
                  aria-label="Next screenshot"
                  onClick={() => step(1)}
                >
                  <ArrowRight size={18} aria-hidden="true" />
                </Button>
              </div>
            )}
          </div>
        )}
      </Dialog>
    </section>
  );
}
