"use client";
import {T as MuseumText} from "../app/LanguageSwitch";


import { useRef } from "react";

export default function CampaignVideo({ title, file, onPlay }) {
  const dialog = useRef(null);
  const fullVideo = useRef(null);

  const source = `/advertisements/${encodeURIComponent(file)}`;
  const poster = `/advertisements/posters/${encodeURIComponent(file.replace(/\.mp4$/i, ".webp"))}`;

  function openVideo() {
    document.querySelectorAll("video").forEach(video => video.pause());
    dialog.current.showModal();
    fullVideo.current.src = source;
    fullVideo.current.play().catch(() => {});
  }

  function closeVideo() {
    fullVideo.current.pause();
    fullVideo.current.removeAttribute("src");
    fullVideo.current.load();
  }

  return (
    <>
      <div className="campaign-video-visual">
        <button
          type="button"
          className="campaign-poster-button"
          aria-label={`Play ${title}`}
          onClick={openVideo}
        >
          <img
            src={poster}
            alt={title}
            loading="lazy"
            decoding="async"
          />
          <span className="campaign-poster-play" aria-hidden="true">
            ▶
          </span>
        </button>
        <button
          type="button"
          className="exhibition-enter campaign-video-enter"
          aria-label={`Open ${title}`}
          onClick={openVideo}
        >
          ↗
        </button>
      </div>

      <dialog
        ref={dialog}
        className="campaign-video-dialog"
        aria-label={title}
        onClose={closeVideo}
        onClick={event => {
          if (event.target === dialog.current) {
            dialog.current.close();
          }
        }}
      >
        <div className="campaign-dialog-content">
          <button
            type="button"
            className="campaign-video-close"
            aria-label="Close video"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
          <h2><MuseumText>{title}</MuseumText></h2>
          <video
            ref={fullVideo}
            controls
            playsInline
            preload="none"
            aria-label={title}
          />
        </div>
      </dialog>
    </>
  );
}

