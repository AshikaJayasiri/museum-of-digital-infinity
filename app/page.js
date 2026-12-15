
"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [mode, setMode] = useState("auto");
  const [isNight, setIsNight] = useState(true);
  const [initialized, setInitialized] = useState(false);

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
          <a href="#yesterday">Yesterday</a>
          <a href="#today">Today</a>
          <a href="#tomorrow">Tomorrow</a>
        </nav>

        <div className="theme-switcher"
             aria-label="Museum appearance">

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

      <section className="hero cinematic-hero">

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

        <div className="cinematic-overlay" />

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

          <a href="#timeline" className="enter-button">
            Enter the Museum →
          </a>

        </div>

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
