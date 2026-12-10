import { useEffect, useId, useRef } from "react";
import type { ComponentProps, ReactNode } from "react";
import { X } from "lucide-react";

export function Button({ className = "", ...props }: ComponentProps<"button">) {
  return <button type="button" className={`button ${className}`} {...props} />;
}

export function SectionHeading({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="section-heading">
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  );
}

export function Dialog({
  title,
  open,
  onClose,
  onKeyDown,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  onKeyDown?: ComponentProps<"dialog">["onKeyDown"];
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onClose={onClose}
      onKeyDown={onKeyDown}
    >
      <header className="dialog-heading">
        <h2 id={id}>{title}</h2>
        <Button
          aria-label={`Close ${title.toLowerCase()}`}
          className="icon secondary"
          onClick={onClose}
        >
          <X size={18} />
        </Button>
      </header>
      {children}
    </dialog>
  );
}

export function Status({ children }: { children: ReactNode }) {
  return <span className="status">{children}</span>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>;
}

export function Card({ className = "", ...props }: ComponentProps<"article">) {
  return <article className={"card " + className} {...props} />;
}

export function TimelineItem({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Card className="timeline">
      <h3>{title}</h3>
      <p>{children}</p>
    </Card>
  );
}

export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Card>
      <h3>{title}</h3>
      <p>{children}</p>
    </Card>
  );
}

export function LoadingState({ children }: { children: ReactNode }) {
  return (
    <Card>
      <p role="status">
        <span className="spinner" aria-hidden="true" /> {children}
      </p>
    </Card>
  );
}
