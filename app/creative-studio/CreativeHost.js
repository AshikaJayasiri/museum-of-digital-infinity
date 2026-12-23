"use client";

import { useEffect, useRef } from "react";
import css from "./studio.module.css";

export default function CreativeHost() {
  const fallback = useRef(null);
  const overlay = useRef(null);

  useEffect(() => {
    const canvas = overlay.current;
    const studio = canvas.closest("[data-paused]");
    const eligible = matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let session;
    function sync() {
      session?.abort();
      if (!eligible.matches || studio.dataset.paused === "true") return;
      session = new AbortController();
      const {signal} = session;
      import("./animate").then(({startRig}) => {
        if (!signal.aborted) return startRig(canvas, fallback.current, signal);
      }).catch(error => {
        if (!signal.aborted) {
          session.abort();
          console.warn("Studio host is using the static artwork.", error);
        }
      });
    }
    const observer = new MutationObserver(sync);
    observer.observe(studio, {attributeFilter:["data-paused"]});
    eligible.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      eligible.removeEventListener("change", sync);
      session?.abort();
    };
  }, []);

  return (
    <div className={css.host}>
      <div className={css.art}>
        <img ref={fallback} src="/creative-studio/creative-studio-avatar.webp" width="1672" height="941"
        fetchPriority="high" alt="Ashika at her MacBook beside a warm desk lamp, flowers and a gold hourglass." />
        <canvas ref={overlay} width="1672" height="941" className={css.rig} hidden aria-hidden="true" />
      </div>
    </div>
  );
}
