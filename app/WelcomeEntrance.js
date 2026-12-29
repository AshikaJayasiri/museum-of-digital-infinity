"use client";
import {T as MuseumText} from "./LanguageSwitch";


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
        <span><MuseumText>{"ASHIKA N. JAYASIRI"}</MuseumText></span>
        <nav>
          <a href="/about"><MuseumText>{"About"}</MuseumText></a>
          <a href="mailto:ashikanuwanthi.jayasiri@gmail.com"><MuseumText>{"Say Hello"}</MuseumText></a>
          <a href="/digital-marketing"><MuseumText>{"Digital Marketing"}</MuseumText></a>
            <a href="/recruiters"><MuseumText>{"Recruiters"}</MuseumText></a>
        </nav>
      </header>

      <section className={styles.content}>
        <p className={styles.eyebrow}><MuseumText>{"WELCOME TO THE"}</MuseumText></p>

        <h1><MuseumText>{"Museum of"}</MuseumText><br /><MuseumText>{"Digital Infinity"}</MuseumText></h1>

        <p className={styles.tagline}><MuseumText>{"Beyond Time. Beyond Limits."}</MuseumText></p>

        <p className={styles.philosophy}><MuseumText>{"One Soul. Different Identities."}</MuseumText></p>

        <button
          className={styles.enter}
          onClick={onEnter}
        ><MuseumText>{"Enter the Museum →"}</MuseumText></button>

        <div className={styles.film}>
          {children}
        </div>
      </section>

      <footer className={styles.footer}>


        <div className={styles.controls}>
          <a href="/exit"><MuseumText>{"Exit Museum"}</MuseumText></a>
          <button
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            <MuseumText>{paused ? "▶ Resume Motion" : "Ⅱ Pause Motion"}</MuseumText>
          </button>
        </div>
      </footer>

    </main>
  );
}

