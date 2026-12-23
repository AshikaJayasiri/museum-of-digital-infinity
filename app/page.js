
"use client";

import WelcomeEntrance from "./WelcomeEntrance";

import { useEffect, useRef, useState } from "react";

function IntroductionFilm() {
  const dialog = useRef(null);
  const video = useRef(null);

  function openFilm() {
    dialog.current.showModal();
    video.current.play().catch(() => {
      // Native controls remain available if the browser requires another tap.
    });
  }

  function stopFilm() {
    video.current.pause();
    video.current.currentTime = 0;
  }

  return (
    <>
      <button className="film-trigger" aria-haspopup="dialog" onClick={openFilm}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" />
          <path d="M10 7.5v9l7-4.5z" fill="currentColor" />
        </svg>
        Watch Introduction Film
      </button>
      <dialog
        ref={dialog}
        className="film-dialog"
        aria-label="Museum Introduction Film"
        onClose={stopFilm}
      >
        <button
          className="film-close"
          aria-label="Close introduction film"
          onClick={() => dialog.current.close()}
        >
          <span aria-hidden="true">×</span>
        </button>
        <figure>
          <video
            ref={video}
            src="/videos/museum-introduction.mp4"
            controls
            playsInline
            preload="none"
          />
          <figcaption>AI Digital Host · Ashika Jayasiri</figcaption>
        </figure>
      </dialog>
    </>
  );
}

export default function Home() {
  // Keep server output neutral until the visitor's clock is available.
  const [appearance, setAppearance] = useState(null);
  const [entranceStage, setEntranceStage] = useState("exterior");
  const [welcomeComplete, setWelcomeComplete] = useState(false);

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

  if (!welcomeComplete) {
    return (
      <WelcomeEntrance onEnter={() => {
        setWelcomeComplete(true);
        window.scrollTo(0, 0);
      }}>
        <IntroductionFilm />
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
                Enter the Museum →
              </button>
              <IntroductionFilm />
            </div>

          </div>
        )}

        {entranceStage === "approaching" && (
          <div className="journey-message" role="status">
            Beyond Time. Beyond Limits.
          </div>
        )}

        {entranceStage === "entrance" && (
          <div className="entrance-content">

            <p className="entrance-eyebrow">
              YOUR JOURNEY BEGINS
            </p>

            <h2>Welcome to the Museum of Digital Infinity</h2>

            <div className="entrance-actions">

              <a href="/exhibitions" className="enter-button">
                Explore the Museum →
              </a>

              <button
                className="return-button"
                onClick={returnOutside}
              >
                ← Return Outside
              </button>

            </div>

          </div>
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
