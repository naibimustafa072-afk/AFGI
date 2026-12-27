"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";

function getEmbedUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;

  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase().replace(/^www\./, "");

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtu.be" || host === "youtube-nocookie.com") {
      const videoId = host === "youtu.be"
        ? url.pathname.slice(1)
        : url.pathname === "/watch"
          ? url.searchParams.get("v")
          : url.pathname.split("/").filter(Boolean).pop();
      return videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)
        ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`
        : null;
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const videoId = url.pathname.split("/").filter(Boolean).pop();
      return videoId && /^\d{5,15}$/.test(videoId)
        ? `https://player.vimeo.com/video/${videoId}?autoplay=1`
        : null;
    }
  } catch {
    return null;
  }

  return null;
}

export default function VideoShowcase() {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const embedUrl = getEmbedUrl(process.env.NEXT_PUBLIC_AFGI_VISION_VIDEO_URL);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <>
      <section className="video-showcase section" aria-labelledby="video-showcase-title">
        <div className="container video-showcase-grid">
          <div className="video-showcase-copy">
            <p className="section-label">{t("video_kicker")}</p>
            <h2 id="video-showcase-title">{t("video_title")}</h2>
            <p>{t("video_description")}</p>
            <button className="button button-dark" onClick={() => setOpen(true)} type="button">
              <span className="video-play-small" aria-hidden="true">▶</span>{t("video_watch")}
            </button>
          </div>
          <button
            aria-label={t("video_watch")}
            className="video-poster"
            onClick={() => setOpen(true)}
            type="button"
          >
            <span className="video-poster-orbit" aria-hidden="true" />
            <span className="video-play" aria-hidden="true">▶</span>
            <span className="video-poster-caption">{t("video_caption")}</span>
            <span className="video-poster-year" aria-hidden="true">2040</span>
          </button>
        </div>
      </section>

      <dialog
        aria-labelledby="vision-video-dialog-title"
        className="vision-video-dialog"
        onCancel={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        ref={dialogRef}
      >
        <div className="vision-video-dialog-inner">
          <button aria-label={t("close")} className="portal-dialog-close" onClick={close} type="button">×</button>
          <h2 id="vision-video-dialog-title">{t("video_title")}</h2>
          {open && embedUrl ? (
            <div className="vision-video-frame">
              <iframe
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                src={embedUrl}
                title={t("video_title")}
              />
            </div>
          ) : <p className="app-notice">{t("video_unavailable")}</p>}
          <p className="video-caption">{t("video_caption")}</p>
        </div>
      </dialog>
    </>
  );
}
