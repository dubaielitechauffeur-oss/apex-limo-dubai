"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Play, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseVideoUrl } from "@/lib/video-embed";

interface VideoPlayButtonProps {
  /** Admin-entered link (YouTube, Vimeo or direct MP4). Invalid/empty -> renders nothing. */
  videoUrl?: string | null;
  /** Used in the accessible name, e.g. the vehicle name. */
  title: string;
  /** Positioning classes for the overlay on the image, e.g. "absolute bottom-4 end-4". */
  className?: string;
}

/**
 * "Watch video" pill that sits on top of an image. Tapping it opens the video
 * in a full-screen popup (portalled to <body> so card overflow/transform
 * never clips it); Esc, the X button or a tap outside closes it.
 */
export default function VideoPlayButton({ videoUrl, title, className = "absolute bottom-4 end-4" }: VideoPlayButtonProps) {
  const t = useTranslations("common.video");
  const source = parseVideoUrl(videoUrl);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!source) return null;

  // Stop pointer events so tapping the button never starts a carousel swipe
  // or follows a card link underneath it.
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onPointerDown={stop}
        onPointerUp={stop}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        aria-label={t("watchAriaLabel", { name: title })}
        className={`${className} z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 py-1.5 pe-4 ps-1.5 text-xs font-semibold text-ivory backdrop-blur-sm transition-colors duration-200 hover:bg-gold hover:text-obsidian`}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-obsidian">
          <Play className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden="true" />
        </span>
        {t("watch")}
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={t("dialogAriaLabel", { name: title })}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
              onClick={close}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label={t("close")}
                className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-ivory hover:bg-gold hover:text-obsidian"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-black" onClick={(e) => e.stopPropagation()}>
                {source.kind === "embed" ? (
                  <iframe
                    src={source.src}
                    title={title}
                    className="h-full w-full"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <video src={source.src} className="h-full w-full" controls autoPlay playsInline preload="metadata" />
                )}
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
