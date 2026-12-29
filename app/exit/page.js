"use client";
import {T as MuseumText} from "../LanguageSwitch";


import { useState } from "react";
import Link from "next/link";
import styles from "./exit.module.css";

export default function ExitExperience() {
  const [paused, setPaused] = useState(false);

  return (
    <main className={`${styles.exit} ${paused ? styles.paused : ""}`}>
      <header className={styles.header}>
        <Link href="/"><MuseumText>{"THE MUSEUM OF DIGITAL INFINITY"}</MuseumText></Link>
        <nav>
          <Link href="/about"><MuseumText>{"About"}</MuseumText></Link>
          <Link href="/recruiters"><MuseumText>{"Professional Profile"}</MuseumText></Link>
        </nav>
      </header>

      <section className={styles.content}>
        <p className={styles.eyebrow}><MuseumText>{"BEYOND THE JOURNEY"}</MuseumText></p>

        <h1><MuseumText>{"Thank You for Exploring My Museum of Digital Infinity."}</MuseumText></h1>

        <p className={styles.subtitle}><MuseumText>{"Every Ending Is a New Beginning."}</MuseumText></p>

        <p className={styles.invitation}><MuseumText>{"Let's Create Something Extraordinary."}</MuseumText></p>

        <a className={styles.hello} href="mailto:ashikanuwanthi.jayasiri@gmail.com"><MuseumText>{"Say Hello"}</MuseumText></a>

        <div className={styles.signature}>
          <p><MuseumText>{"ASHIKA N. JAYASIRI"}</MuseumText></p>
          <small><MuseumText>{"AI Creative Technologist"}</MuseumText></small>
        </div>

        <a
          className={styles.github}
          href="https://github.com/AshikaJayasiri"
          target="_blank"
          rel="noopener noreferrer"
        ><MuseumText>{"Explore My GitHub ↗"}</MuseumText></a>
      </section>

      <div className={styles.hourglass} aria-hidden="true">
        <img
          src="/images/hourglass/infinity-hourglass.jpg"
          alt=""
        />
        <div className={styles.sand} />
      </div>

      <footer className={styles.footer}>
        <Link href="/"><MuseumText>{"← Back to the Museum"}</MuseumText></Link>
        <p><MuseumText>{"Beyond Time. Beyond Limits."}</MuseumText></p>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        >
          <MuseumText>{paused ? "▶ Resume" : "Ⅱ Pause"}</MuseumText>
        </button>
      </footer>
    </main>
  );
}

