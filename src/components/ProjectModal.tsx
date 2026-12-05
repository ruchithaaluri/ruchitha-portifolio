import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ShowcaseItem } from "@/data/portfolio";

interface ProjectModalProps {
  item: ShowcaseItem | null;
  onClose: () => void;
}

export function ProjectModal({ item, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-border bg-surface p-6 sm:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="pr-12 text-xs font-medium tracking-[0.2em] text-primary uppercase">
          {item.category} · {item.context} · {item.year}
        </p>

        <h3
          id="project-modal-title"
          className="mt-4 pr-10 text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl"
        >
          {item.title}
        </h3>

        <p className="mt-3 max-w-2xl text-base text-muted-foreground">{item.subtitle}</p>

        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border pt-8 md:grid-cols-12">
          <div className="space-y-6 md:col-span-8">
            <div>
              <h4 className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                Overview
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-foreground/90">{item.overview}</p>
            </div>

            <div>
              <h4 className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                Key Engineering Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                Technologies
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-border bg-background px-3 py-1 text-xs text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 md:col-span-4">
            {item.metrics.map((metric) => (
              <div key={metric.label} className="border border-border bg-background p-4">
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{metric.label}</p>
              </div>
            ))}

            {item.githubUrl && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                View on GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground"
              >
                Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}