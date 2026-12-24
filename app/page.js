
"use client";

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
        <figcaption>
          AI Digital Host · Ashika Jayasiri
        </figcaption>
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
          <a href="/exhibitions?era=yesterday">Yesterday</a>
          <a href="/exhibitions?era=today">Today</a>
          <a href="/exhibitions?era=tomorrow">Tomorrow</a>
          <a href="/motion-gallery">Motion Gallery</a>
          <a href="/digital-marketing">Digital Marketing</a>
          <a href="/creative-studio">Creative Studio</a>
          <a href="/about">About</a>
          <a href="/recruiters">Recruiters</a>
        </nav>

        <span className="museum-auto" title="Exterior follows your local time">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor">
            <circle cx="8" cy="8" r="6.5" />
            <path d="M8 4v4l3 1.5" strokeLinecap="round" />
          </svg>
          AUTO
        </span>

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

            <p className="eyebrow">
              ASHIKA N. JAYASIRI PRESENTS
            </p>

            <h1>
              THE MUSEUM OF
              <span>DIGITAL INFINITY</span>
            </h1>

            <h2>Beyond Time. Beyond Limits.</h2>

            <p className="philosophy">
              One Soul. Different Identities.
            </p>

            <div className="exterior-actions">
              <button
                className="enter-button"
                onClick={enterMuseum}
              >
                Let's Explore the Museum →
              </button>

            </div>

          </div>
        )}

        {entranceStage === "approaching" && (
          <div className="journey-message" role="status">
            Beyond Time. Beyond Limits.
          </div>
        )}

        {entranceStage === "entrance" && (
          <CinematicShowcase />
        )}

        <div className="experience-label">
          {appearance && `${appearance.toUpperCase()} EXPERIENCE`}
        </div>

      </section>

      <section id="timeline" className="timeline">

        <a id="yesterday" className="chapter" href="/exhibitions?era=yesterday" style={{ display: "block", textDecoration: "none", color: "inherit", cursor: "pointer" }}>
          <span>01</span>
          <h2>Yesterday</h2>
          <h3>The Origins</h3>
          <p>
            Every creation begins with curiosity.
            Discover the beginning of my creative journey.
          </p>
        </a>

        <a id="today" className="chapter" href="/exhibitions?era=today" style={{ display: "block", textDecoration: "none", color: "inherit", cursor: "pointer" }}>
          <span>02</span>
          <h2>Today</h2>
          <h3>The Evolution</h3>
          <p>
            Explore my digital experiences, AI creations,
            cinematic storytelling and creative innovations.
          </p>
        </a>

        <a id="tomorrow" className="chapter" href="/exhibitions?era=tomorrow" style={{ display: "block", textDecoration: "none", color: "inherit", cursor: "pointer" }}>
          <span>03</span>
          <h2>Tomorrow</h2>
          <h3>The Unwritten Future</h3>
          <p>
            A universe of possibilities waiting to be imagined,
            designed and brought to life.
          </p>
        </a>

      </section>

      <footer>
        <p>Created by Ashika N. Jayasiri</p>
        <p>One Soul. Infinite Possibilities.</p>
        <a href="/exit" className="museum-exit-button">
          Exit Museum →
        </a>
      </footer>

    </main>
  );
}
