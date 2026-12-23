"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ScorpioMark } from "@/components/ScorpioMark";

export interface FolderProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  href?: string;
  previewImages: [string, string, string];
  bleedGradient?: string;
  cardBackgrounds?: [string, string, string];
}

export interface InteractiveFolderGridProps {
  id?: string;
  eyebrow?: string;
  eyebrowIcon?: React.ReactNode;
  heading?: string;
  subheading?: string;
  asideHref?: string;
  asideLabel?: string;
  projects: FolderProjectItem[];
  onSelectProject?: (project: FolderProjectItem) => void;
}

const WIDE_OUTLINE_PATH =
  "M0,44 C0,20 20,0 44,0 L340,0 C372,0 386,12 402,32 C418,53 432,65 464,65 L676,65 C700,65 720,85 720,109 L720,396 C720,420 700,440 676,440 L44,440 C20,440 0,420 0,396 Z";

const TALL_OUTLINE_PATH =
  "M0,44 C0,20 20,0 44,0 L380,0 C412,0 426,14 444,36 C462,60 478,80 510,80 L796,80 C820,80 840,100 840,124 L840,616 C840,640 820,660 796,660 L44,660 C20,660 0,640 0,616 Z";

export function InteractiveFolderGrid({
  id = "work",
  eyebrow = "Selected work",
  eyebrowIcon,
  heading = "Real client work.",
  subheading,
  asideHref,
  asideLabel = "Request a similar campaign",
  projects,
  onSelectProject,
}: InteractiveFolderGridProps) {
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const [pressedId, setPressedId] = useState<string | null>(null);

  const handleAction = (
    e: React.MouseEvent | React.KeyboardEvent,
    project: FolderProjectItem
  ) => {
    const isTouchOrNarrow =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(hover: none)").matches ||
        window.innerWidth < 960);

    if (isTouchOrNarrow && openFolderId !== project.id) {
      e.preventDefault();
      setOpenFolderId(project.id);
      return;
    }

    onSelectProject?.(project);
    if (!project.href && !onSelectProject) {
      e.preventDefault();
    }
  };

  return (
    <section
      id={id}
      className="section-shell motion-folder-section"
      aria-labelledby={`${id}-heading`}
    >
      <div className="container-wide">
        <div className="section-header-split">
          <div>
            {eyebrow && (
              <div className="motion-eyebrow-row">
                {eyebrowIcon || (
                  <ScorpioMark size={20} variant="brand" />
                )}
                <span className="motion-eyebrow">{eyebrow}</span>
              </div>
            )}
            <h2
              id={`${id}-heading`}
              className="section-heading motion-folder-section-h2"
            >
              {heading}
            </h2>
          </div>

          {(subheading || asideHref) && (
            <div className="section-header-aside">
              {subheading && <p className="section-lead">{subheading}</p>}
              {asideHref && (
                <a href={asideHref} className="inline-action-link">
                  <span>{asideLabel}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        <ul className="fc-grid">
          {projects.map((project, idx) => {
            const isOpen = openFolderId === project.id;
            const isPressed = pressedId === project.id;
            const bgs = project.cardBackgrounds || [
              "#D5D5D5",
              "#1F2226",
              "#DDE4DF",
            ];

            const innerContent = (
              <div className="fc-plate">
                <span className="fc-back" aria-hidden="true" />
                <span className="fc-shadow" aria-hidden="true" />

                <span
                  className="fc-file fc-file-l"
                  aria-hidden="true"
                  style={{ background: bgs[0] }}
                >
                  <img
                    src={project.previewImages[0]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </span>

                <span
                  className="fc-file fc-file-c"
                  aria-hidden="true"
                  style={{ background: bgs[1] }}
                >
                  <img
                    src={project.previewImages[1]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </span>

                <span
                  className="fc-file fc-file-r"
                  aria-hidden="true"
                  style={{ background: bgs[2] }}
                >
                  <img
                    src={project.previewImages[2]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </span>

                <div className="fc-panel">
                  <svg
                    className="fc-outline fc-outline-wide"
                    viewBox="0 0 720 440"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d={WIDE_OUTLINE_PATH} />
                  </svg>
                  <svg
                    className="fc-outline fc-outline-tall"
                    viewBox="0 0 840 660"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d={TALL_OUTLINE_PATH} />
                  </svg>

                  <div className="fc-info">
                    <h3 className="fc-name">{project.title}</h3>
                    <p className="fc-sub">{project.subtitle}</p>
                  </div>

                  <p className="fc-badge">{project.year}</p>

                  <span className="fc-btn" aria-hidden="true">
                    <ArrowRight size={22} strokeWidth={2} />
                  </span>
                </div>
              </div>
            );

            const commonHandlers = {
              "data-open": isOpen ? "true" : undefined,
              "data-press": isPressed ? "true" : undefined,
              "aria-label": `${project.title} — ${project.subtitle}`,
              onPointerDown: () => setPressedId(project.id),
              onPointerUp: () => setPressedId(null),
              onPointerCancel: () => setPressedId(null),
              onPointerLeave: () => setPressedId(null),
              onBlur: () => {
                setPressedId(null);
                if (isOpen) setOpenFolderId(null);
              },
              onClick: (e: React.MouseEvent | React.KeyboardEvent) =>
                handleAction(e, project),
            };

            return (
              <li
                key={project.id}
                className="fc-item"
                style={{ "--d": `${idx * 60}ms` } as React.CSSProperties}
              >
                {project.href ? (
                  <a
                    href={project.href}
                    className={`fc ${isOpen ? "is-open" : ""}`}
                    {...commonHandlers}
                  >
                    {innerContent}
                  </a>
                ) : (
                  <button
                    type="button"
                    className={`fc fc-button ${isOpen ? "is-open" : ""}`}
                    {...commonHandlers}
                  >
                    {innerContent}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
