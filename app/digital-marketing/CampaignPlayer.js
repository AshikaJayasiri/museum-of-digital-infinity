"use client";
import {T as MuseumText} from "../LanguageSwitch";


import { useRef, useState } from "react";
import styles from "./marketing.module.css";

export default function CampaignPlayer({ src, title, slug }) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);

  async function play() {
    try {
      setError(false);
      await videoRef.current.play();
      setStarted(true);
    } catch {
      setError(true);
    }
  }

  return (
    <div className={styles.player}>
      <video
        ref={videoRef}
        src={src}
        poster={`/campaigns/posters/${slug}.jpg`}
        controls={started}
        playsInline
        preload="none"
        aria-label={`${title} promotional film`}
      />
      {!started && (
        <button
          type="button"
          className={styles.playOverlay}
          onClick={play}
          aria-label={`Play ${title}`}
        >
          <span className={styles.playCircle}>▶</span>
          <span className={styles.playLabel}>
            <MuseumText>{error ? "Retry playback" : "Watch Promotional Film"}</MuseumText>
          </span>
        </button>
      )}
    </div>
  );
}

