"use client";

import { useRef } from "react";

export default function CampaignVideo({ title, file, onPlay }) {
  const preview = useRef(null);
  const dialog = useRef(null);
  const fullVideo = useRef(null);

  const source = `/advertisements/${encodeURIComponent(file)}`;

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
        <video
          ref={preview}
          src={`${source}#t=0.001`}
          controls
          playsInline
          preload="metadata"
          aria-label={title}
          onPlay={onPlay}
        />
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
          <h2>{title}</h2>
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
