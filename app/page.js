
"use client";
import {T as MuseumText} from "./LanguageSwitch";


import WelcomeEntrance from "./WelcomeEntrance";
import CinematicShowcase from "./CinematicShowcase";

import { useEffect, useRef, useState } from "react";

function IntroductionFilm({ filmRef, onComplete }) {
  const dialog = useRef(null);
  const video = useRef(null);

  useEffect(() => {
    filmRef.current = () => {
      if (!dialog.current || !video.current) {
        onComplete();
        return;
      }

      if (!dialog.current.open) {
        dialog.current.showModal();
      }

      video.current.play().catch(() => {
        // Native controls allow manual playback if required.
      });
    };

    return () => {
      filmRef.current = null;
    };
  }, [filmRef, onComplete]);

  function finishFilm() {
    video.current?.pause();

    if (dialog.current?.open) {
      dialog.current.close();
    }

    onComplete();
  }

  return (
    <dialog
      ref={dialog}
      className="intro-journey-dialog"
      aria-label="Museum Introduction Film"
      onCancel={(event) => {
        event.preventDefault();
        finishFilm();
      }}
    >
      <div className="intro-journey-actions">
        <button type="button" onClick={finishFilm} aria-label="Close introduction and enter museum" title="Continue to Museum">
          ×
        </button>
      </div>

      <figure>
        <video
          ref={video}
          src="/videos/museum-introduction.mp4"
          controls
          playsInline
          preload="none"
          onEnded={finishFilm}
        />
        <figcaption><MuseumText>{"AI Digital Host · Ashika Jayasiri"}</MuseumText></figcaption>
      </figure>
    </dialog>
  );
}

export default function Home() {
  // Keep server output neutral until the visitor's clock is available.
  const [appearance, setAppearance] = useState(null);
  const [entranceStage, setEntranceStage] = useState("exterior");
  const [welcomeComplete, setWelcomeComplete] = useState(false);
  const filmRef = useRef(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("view") === "museum") {
      setWelcomeComplete(true);
    }
  }, []);


  useEffect(() => {
    let timer;

    function syncAppearance() {
      clearTimeout(timer);
      const now = new Date();
      const hour = now.getHours();
      setAppearance(hour >= 6 && hour < 18 ? "day" : "night");

      // Align to local minute boundaries and pick up device clock changes.
      const delay = 60000 - now.getSeconds() * 1000 - now.getMilliseconds();
      timer = setTimeout(syncAppearance, delay);
    }

    syncAppearance();
    document.addEventListener("visibilitychange", syncAppearance);
    window.addEventListener("pageshow", syncAppearance);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", syncAppearance);
      window.removeEventListener("pageshow", syncAppearance);
    };
  }, []);

  // Prepare only the relevant entrance during the journey.
  useEffect(() => {
    if (!welcomeComplete || !appearance ||
        entranceStage !== "approaching") return;

    const image = new Image();
    image.src = `/images/museum-entrance-${appearance}.webp`;
  }, [welcomeComplete, appearance, entranceStage]);

  // Cinematic entrance transition
  useEffect(() => {
    if (entranceStage !== "approaching") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = setTimeout(() => {
      setEntranceStage("entrance");
    }, reducedMotion ? 0 : 2400);

    return () => clearTimeout(timer);
  }, [entranceStage]);

  function enterMuseum() {
    if (entranceStage !== "exterior") return;
    setEntranceStage("approaching");
  }

  function returnOutside() {
    setEntranceStage("exterior");
  }

  function completeWelcome() {
    setWelcomeComplete(true);
    window.scrollTo(0, 0);
  }

  if (!welcomeComplete) {
    return (
      <WelcomeEntrance
        onEnter={() => {
          if (filmRef.current) {
            filmRef.current();
          } else {
            completeWelcome();
          }
        }}

      >
        <IntroductionFilm
          filmRef={filmRef}
          onComplete={completeWelcome}
        />
      </WelcomeEntrance>
    );
  }

  return (
    <main className={appearance ? `museum ${appearance}-mode` : "museum"}>

      <header className="museum-header">

        <a href="/" className="brand">
          <img
            src="/images/museum-logo.png"
            alt="The Museum of Digital Infinity"
            className="museum-logo"
          />
        </a>

        <nav>
          <a href="/exhibitions?era=yesterday"><MuseumText>{"Yesterday"}</MuseumText></a>
          <a href="/exhibitions?era=today"><MuseumText>{"Today"}</MuseumText></a>
          <a href="/exhibitions?era=tomorrow"><MuseumText>{"Tomorrow"}</MuseumText></a>
          <a href="/motion-gallery"><MuseumText>{"Motion Gallery"}</MuseumText></a>
          <a href="/digital-marketing"><MuseumText>{"Digital Marketing"}</MuseumText></a>
          <a href="/creative-studio"><MuseumText>{"Creative Studio"}</MuseumText></a>
          <a href="/about"><MuseumText>{"About"}</MuseumText></a>
          <a href="/recruiters"><MuseumText>{"Recruiters"}</MuseumText></a>
        </nav>

        <span className="museum-auto" title="Exterior follows your local time">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor">
            <circle cx="8" cy="8" r="6.5" />
            <path d="M8 4v4l3 1.5" strokeLinecap="round" />
          </svg><MuseumText>{"AUTO"}</MuseumText></span>

      </header>

      <section
        className={`hero cinematic-hero stage-${entranceStage}`}
      >

        <div
          className={`museum-background day-background ${
            appearance === "day" ? "visible" : ""
          }`}
        />

        <div
          className={`museum-background night-background ${
            appearance === "night" ? "visible" : ""
          }`}
        />

        <div
          className={`museum-background entrance-day ${
            entranceStage === "entrance" && appearance === "day"
              ? "visible"
              : ""
          }`}
        />

        <div
          className={`museum-background entrance-night ${
            entranceStage === "entrance" && appearance === "night"
              ? "visible"
              : ""
          }`}
        />

        <div className="cinematic-overlay" />

        {entranceStage === "exterior" && (
          <div className="hero-content">

            <p className="eyebrow"><MuseumText>{"ASHIKA N. JAYASIRI PRESENTS"}</MuseumText></p>

            <h1><MuseumText>{"THE MUSEUM OF"}</MuseumText><span><MuseumText>{"DIGITAL INFINITY"}</MuseumText></span>
            </h1>

            <h2><MuseumText>{"Beyond Time. Beyond Limits."}</MuseumText></h2>

            <p className="philosophy"><MuseumText>{"One Soul. Different Identities."}</MuseumText></p>

            <div className="exterior-actions">
              <button
                className="enter-button"
                onClick={enterMuseum}
              ><MuseumText>{"Let's Explore the Museum →"}</MuseumText></button>

            </div>

          </div>
        )}

        {entranceStage === "approaching" && (
          <div className="journey-message" role="status"><MuseumText>{"Beyond Time. Beyond Limits."}</MuseumText></div>
        )}

        {entranceStage === "entrance" && (
          <CinematicShowcase />
        )}

        <div className="experience-label">
          <MuseumText>{appearance && `${appearance.toUpperCase()} EXPERIENCE`}</MuseumText>
        </div>

      </section>

      <section id="timeline" className="timeline">

        <a id="yesterday" className="chapter" href="/exhibitions?era=yesterday" style={{ display: "block", textDecoration: "none", color: "inherit", cursor: "pointer" }}>
          <span>01</span>
          <h2><MuseumText>{"Yesterday"}</MuseumText></h2>
          <h3><MuseumText>{"The Origins"}</MuseumText></h3>
          <p><MuseumText>{"Every creation begins with curiosity. Discover the beginning of my creative journey."}</MuseumText></p>
        </a>

        <a id="today" className="chapter" href="/exhibitions?era=today" style={{ display: "block", textDecoration: "none", color: "inherit", cursor: "pointer" }}>
          <span>02</span>
          <h2><MuseumText>{"Today"}</MuseumText></h2>
          <h3><MuseumText>{"The Evolution"}</MuseumText></h3>
          <p><MuseumText>{"Explore my digital experiences, AI creations, cinematic storytelling and creative innovations."}</MuseumText></p>
        </a>

        <a id="tomorrow" className="chapter" href="/exhibitions?era=tomorrow" style={{ display: "block", textDecoration: "none", color: "inherit", cursor: "pointer" }}>
          <span>03</span>
          <h2><MuseumText>{"Tomorrow"}</MuseumText></h2>
          <h3><MuseumText>{"The Unwritten Future"}</MuseumText></h3>
          <p><MuseumText>{"A universe of possibilities waiting to be imagined, designed and brought to life."}</MuseumText></p>
        </a>

      </section>

      <footer>
        <p><MuseumText>{"Created by Ashika N. Jayasiri"}</MuseumText></p>
        <p><MuseumText>{"One Soul. Infinite Possibilities."}</MuseumText></p>
        <a href="/exit" className="museum-exit-button"><MuseumText>{"Exit Museum →"}</MuseumText></a>
      </footer>

    </main>
  );
}

