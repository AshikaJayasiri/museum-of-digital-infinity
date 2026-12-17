
"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [mode, setMode] = useState("auto");
  const [isNight, setIsNight] = useState(true);
  const [initialized, setInitialized] = useState(false);
  const [entranceStage, setEntranceStage] = useState("exterior");

  // Restore visitor preference
  useEffect(() => {
    try {
      const savedMode = localStorage.getItem("museum-mode");

      if (["day", "night", "auto"].includes(savedMode)) {
        setMode(savedMode);
      }
    } catch {}

    setInitialized(true);
  }, []);

  // Day and Night System
  useEffect(() => {
    if (!initialized) return;

    function updateAppearance() {
      if (mode === "auto") {
        const hour = new Date().getHours();
        setIsNight(hour < 6 || hour >= 18);
      } else {
        setIsNight(mode === "night");
      }
    }

    updateAppearance();

    try {
      localStorage.setItem("museum-mode", mode);
    } catch {}

    const timer = setInterval(updateAppearance, 60000);

    return () => clearInterval(timer);
  }, [mode, initialized]);

  // Preload entrance images
  useEffect(() => {
    [
      "/images/museum-entrance-day.png",
      "/images/museum-entrance-night.png"
    ].forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, []);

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

  return (
    <main className={`museum ${isNight ? "night-mode" : "day-mode"}`}>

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
          <a href="/about">About</a>
        </nav>

        <div
          className="theme-switcher"
          aria-label="Museum appearance"
        >
          <button
            className={mode === "day" ? "active" : ""}
            aria-pressed={mode === "day"}
            onClick={() => setMode("day")}
          >
            ☀ Day
          </button>

          <button
            className={mode === "auto" ? "active" : ""}
            aria-pressed={mode === "auto"}
            onClick={() => setMode("auto")}
          >
            ◷ Auto
          </button>

          <button
            className={mode === "night" ? "active" : ""}
            aria-pressed={mode === "night"}
            onClick={() => setMode("night")}
          >
            ☾ Night
          </button>
        </div>

      </header>

      <section
        className={`hero cinematic-hero stage-${entranceStage}`}
      >

        <div
          className={`museum-background day-background ${
            !isNight ? "visible" : ""
          }`}
        />

        <div
          className={`museum-background night-background ${
            isNight ? "visible" : ""
          }`}
        />

        <div
          className={`entrance-background entrance-day ${
            entranceStage === "entrance" && !isNight
              ? "entrance-visible"
              : ""
          }`}
        />

        <div
          className={`entrance-background entrance-night ${
            entranceStage === "entrance" && isNight
              ? "entrance-visible"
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

            <button
              className="enter-button"
              onClick={enterMuseum}
            >
              Enter the Museum →
            </button>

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

            <h2>Welcome to Digital Infinity</h2>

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
          {isNight ? "NIGHT EXPERIENCE" : "DAY EXPERIENCE"}
        </div>

      </section>

      <section id="timeline" className="timeline">

        <article id="yesterday" className="chapter">
          <span>01</span>
          <h2>Yesterday</h2>
          <h3>The Origins</h3>
          <p>
            Every creation begins with curiosity.
            Discover the beginning of my creative journey.
          </p>
        </article>

        <article id="today" className="chapter">
          <span>02</span>
          <h2>Today</h2>
          <h3>The Evolution</h3>
          <p>
            Explore my digital experiences, AI creations,
            cinematic storytelling and creative innovations.
          </p>
        </article>

        <article id="tomorrow" className="chapter">
          <span>03</span>
          <h2>Tomorrow</h2>
          <h3>The Unwritten Future</h3>
          <p>
            A universe of possibilities waiting to be imagined,
            designed and brought to life.
          </p>
        </article>

      </section>

      <footer>
        <p>Created by Ashika N. Jayasiri</p>
        <p>One Soul. Infinite Possibilities.</p>
      </footer>

    </main>
  );
}
