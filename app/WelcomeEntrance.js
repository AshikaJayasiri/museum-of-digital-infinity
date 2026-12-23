"use client";

import { useState } from "react";
import CreativeHost from "./creative-studio/CreativeHost";
import styles from "./welcome-entrance.module.css";

export default function WelcomeEntrance({ onEnter, children }) {
  const [paused, setPaused] = useState(false);

  return (
    <main className={styles.entrance} data-paused={paused}>

      <div className={styles.artwork}>
        <CreativeHost />
      </div>

      <div className={styles.shade} aria-hidden="true" />

      <header className={styles.header}>
        <span>ASHIKA N. JAYASIRI</span>
        <nav>
          <a href="/about">About</a>
          <a href="mailto:ashikanuwanthi.jayasiri@gmail.com">Say Hello</a>
          <a href="/recruiters">Recruiters</a>
        </nav>
      </header>

      <section className={styles.content}>
        <p className={styles.eyebrow}>WELCOME TO THE</p>

        <h1>Museum of<br />Digital Infinity</h1>

        <p className={styles.tagline}>
          Beyond Time. Beyond Limits.
        </p>

        <p className={styles.philosophy}>
          One Soul. Different Identities.
        </p>

        <button
          className={styles.enter}
          onClick={onEnter}
        >
          Enter the Museum →
        </button>

        <div className={styles.film}>
          {children}
        </div>
      </section>

      <footer className={styles.footer}>
        <button onClick={onEnter}>
          Skip Introduction →
        </button>

        <div className={styles.controls}>
          <a href="/exit">Exit Museum</a>
          <button
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            {paused ? "▶ Resume Motion" : "Ⅱ Pause Motion"}
          </button>
        </div>
      </footer>

    </main>
  );
}
