"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./exit.module.css";

export default function ExitExperience() {
  const [paused, setPaused] = useState(false);

  return (
    <main className={`${styles.exit} ${paused ? styles.paused : ""}`}>
      <header className={styles.header}>
        <Link href="/">THE MUSEUM OF DIGITAL INFINITY</Link>
        <nav>
          <Link href="/about">About</Link>
          <Link href="/recruiters">Professional Profile</Link>
        </nav>
      </header>

      <section className={styles.content}>
        <p className={styles.eyebrow}>BEYOND THE JOURNEY</p>

        <h1>Thank You for Exploring My Museum of Digital Infinity.</h1>

        <p className={styles.subtitle}>
          Every Ending Is a New Beginning.
        </p>

        <p className={styles.invitation}>
          Let's Create Something Extraordinary.
        </p>

        <a className={styles.hello} href="mailto:ashikanuwanthi.jayasiri@gmail.com">
          Say Hello
        </a>

        <div className={styles.signature}>
          <p>ASHIKA N. JAYASIRI</p>
          <small>AI Creative Technologist</small>
        </div>

        <a
          className={styles.github}
          href="https://github.com/AshikaJayasiri"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore My GitHub ↗
        </a>
      </section>

      <div className={styles.hourglass} aria-hidden="true">
        <img
          src="/images/hourglass/infinity-hourglass.jpg"
          alt=""
        />
        <div className={styles.sand} />
      </div>

      <footer className={styles.footer}>
        <Link href="/">← Back to the Museum</Link>
        <p>Beyond Time. Beyond Limits.</p>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        >
          {paused ? "▶ Resume" : "Ⅱ Pause"}
        </button>
      </footer>
    </main>
  );
}
