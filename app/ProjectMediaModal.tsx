"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import LectraPipeline from "./LectraPipeline";

export type ProjectMedia =
  | { kind: "diagram" }
  | { kind: "video"; src: string; poster: string; alt: string }
  | { kind: "image"; src: string; width: number; height: number; alt: string };

interface Props {
  media: ProjectMedia;
  caption?: string;
  name: string;
}

const ExpandIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 14 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden="true"
  >
    <path
      d="M9 1H13V5M5 13H1V9M13 1L8 6M1 13L6 8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PlayIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8 5v14l11-7z" />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    aria-hidden="true"
  >
    <path d="M4 4L16 16M16 4L4 16" strokeLinecap="round" />
  </svg>
);

export default function ProjectMediaModal({ media, caption, name }: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const scrollY = window.scrollY;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      window.scrollTo(0, scrollY);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={`project-thumb project-thumb--${media.kind}`}
        onClick={() => setOpen(true)}
        aria-label={`Enlarge ${name} preview`}
      >
        <span className="project-thumb-media">
          {media.kind === "diagram" && (
            <span className="project-thumb-diagram">
              <LectraPipeline />
            </span>
          )}
          {media.kind === "video" && (
            <>
              <Image
                src={media.poster}
                alt={media.alt}
                width={560}
                height={350}
                className="project-thumb-img"
              />
              <span className="project-thumb-play">
                <PlayIcon />
              </span>
            </>
          )}
          {media.kind === "image" && (
            <Image
              src={media.src}
              alt={media.alt}
              width={560}
              height={350}
              className="project-thumb-img"
            />
          )}
          <span className="project-thumb-expand" aria-hidden="true">
            <ExpandIcon />
          </span>
        </span>
        <span className="project-thumb-meta">
          {caption && <span className="project-thumb-caption">{caption}</span>}
          <span className="project-thumb-hint">
            Click to enlarge <ExpandIcon />
          </span>
        </span>
      </button>

      {open && mounted && createPortal(
        <div
          className="lightbox-overlay"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${name} preview`}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setOpen(false)}
            aria-label="Close preview"
          >
            <CloseIcon />
          </button>
          <div
            className={`lightbox-content lightbox-content--${media.kind}`}
            onClick={(e) => e.stopPropagation()}
          >
            {media.kind === "diagram" && (
              <div className="lightbox-diagram">
                <LectraPipeline />
              </div>
            )}
            {media.kind === "video" && (
              <video
                src={media.src}
                poster={media.poster}
                autoPlay
                loop
                controls
                playsInline
                className="lightbox-video"
              />
            )}
            {media.kind === "image" && (
              <Image
                src={media.src}
                alt={media.alt}
                width={media.width}
                height={media.height}
                className="lightbox-image"
                priority
              />
            )}
            {caption && (
              <p className="lightbox-caption">{caption}</p>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
