"use client";
import {T as MuseumText} from "./LanguageSwitch";


import { useEffect, useState } from "react";
import { entranceGallery } from "../data/entranceGallery";
import styles from "./cinematic-showcase.module.css";

export default function CinematicShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const total = entranceGallery.length;

  useEffect(() => {
    const query = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const sync = () => setReduced(query.matches);
    sync();

    query.addEventListener("change", sync);

    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;

    const timer = setInterval(() => {
      if (!document.hidden) {
        setActive(i => (i + 1) % total);
      }
    }, 6000);

    return () => clearInterval(timer);
  }, [paused, reduced, total]);

  return (
    <section
      className={styles.cinema}
      aria-label="Museum Cinematic Exhibition Showcase"
      data-paused={paused}
    >
      {entranceGallery.map((item, index) => (
        <div
          key={item.href}
          className={`${styles.slide} ${
            index === active ? styles.visible : ""
          }`}
          aria-hidden={index !== active}
        >
          <div
            className={styles.backdrop}
            style={{
              backgroundImage: `url("${item.image}")`
            }}
          />

          <img
            className={styles.artwork}
            src={item.image}
            alt={item.title}
            decoding="async"
          />

          <div className={styles.shade} />

          <div className={styles.identity}>
            <p><MuseumText>{item.category}</MuseumText></p>
            <h2><MuseumText>{item.title}</MuseumText></h2>
          </div>
        </div>
      ))}

      <div className={styles.brand}><MuseumText>{"THE MUSEUM OF DIGITAL INFINITY"}</MuseumText></div>

      <div className={styles.progress}>
        {entranceGallery.map((item, index) => (
          <span
            key={item.href}
            className={
              index === active ? styles.selected : ""
            }
          />
        ))}
      </div>

      {!reduced && (
        <button
          className={styles.motion}
          onClick={() => setPaused(p => !p)}
          aria-label={
            paused ? "Resume slideshow" : "Pause slideshow"
          }
        >
          <MuseumText>{paused ? "▶" : "Ⅱ"}</MuseumText>
        </button>
      )}
    </section>
  );
}

