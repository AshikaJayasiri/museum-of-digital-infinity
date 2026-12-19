
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { exhibitions } from "../../data/exhibitions";
import "./exhibitions.css";

export default function ExhibitionsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTimeline, setActiveTimeline] = useState("Yesterday");

  useEffect(() => {
    const era = new URLSearchParams(window.location.search).get("era");

    const timelines = {
      yesterday: "Yesterday",
      today: "Today",
      tomorrow: "Tomorrow",
    };

    if (era && Object.hasOwn(timelines, era)) {
      setActiveTimeline(timelines[era]);
      setActiveCategory("All");
    }
  }, []);


  const timelines = ["Yesterday", "Today", "Tomorrow"];

  const galleryCategories = [
    "All",
    "AI Films",
    "Advertising",
    "Brand & Motion",
    "Websites",
    "Apps",
    "AI Tools",
    "SaaS",
    "Automation",
    "Digital Solutions",
  ];

  const completedProjects = [
    "nefertiti-royale",
    "glamour-dubai",
    "blue-sapphire",
    "luxury-resort",
  ];

  const futureProjects = [
    "gastrosphere",
    "estatevision",
    "personalab",
    "commerce-beyond",
    "motionverse",
    "brandflow-ai",
  ];

  const filteredExhibitions = exhibitions.filter((project) => {
    const timeline = completedProjects.includes(project.slug)
      ? "Yesterday"
      : futureProjects.includes(project.slug)
      ? "Tomorrow"
      : "Today";

    const projectCategories = project.categories.map(
      (category) => category === "Branding"
        ? "Brand & Motion"
        : category
    );

    if (project.slug === "memory-loom") {
      projectCategories.push("Apps");
    }

    return timeline === activeTimeline &&
      (activeCategory === "All" ||
        projectCategories.includes(activeCategory));
  });

  return (
    <main className="exhibition-gallery">

      <div
        className="cosmic-background"
        aria-hidden="true"
      />

      {/* NAVIGATION */}

      <header className="gallery-header">
        <Link href="/" className="gallery-logo">
          <img
            src="/images/museum-logo.png"
            alt="Museum of Digital Infinity"
          />
        </Link>

        <nav>
          <Link href="/">Museum</Link>

          <Link href="/#contact">Contact</Link>

          <a
            href="https://github.com/AshikaJayasiri"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a href="/about">About</a>
        </nav>
      </header>

      {/* GALLERY INTRODUCTION */}

      <section className="gallery-intro">
        <h1>Begin Your Journey</h1>
      </section>

      <div className="timeline-navigation"
           aria-label="Exhibition timeline">
        {timelines.map((timeline) => (
          <button
            key={timeline}
            type="button"
            className={`timeline-button ${
              activeTimeline === timeline ? "active" : ""
            }`}
            aria-pressed={activeTimeline === timeline}
            onClick={() => {
              setActiveTimeline(timeline);
              setActiveCategory("All");
            }}
          >
            {timeline}
          </button>
        ))}
      </div>

      {/* CATEGORY FILTERS */}

      <div className="gallery-filters">
        {galleryCategories.map((category) => (
          <button
            key={category === "Branding" ? "Brand & Motion" : category}
            type="button"
            className={`filter-button ${
              activeCategory === category ? "active" : ""
            }`}
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category === "Branding" ? "Brand & Motion" : category}
          </button>
        ))}
      </div>

      {/* EXHIBITION COLLECTION */}

      <section className="exhibition-list">
        {filteredExhibitions.length === 0 && (
          <p className="gallery-empty">
            {activeTimeline === "Tomorrow" && activeCategory === "All"
              ? "Future concepts coming soon."
              : "No exhibitions in this category yet."}
          </p>
        )}
        {[...filteredExhibitions]
          .sort((a, b) => Number(a.id) - Number(b.id))
          .map((project) => (
          <Link
            key={project.slug}
            href={`/exhibitions/${project.slug}`}
            className="exhibition-card"
            style={{
              "--project-accent": project.accent,
              "--project-background": project.background,
            }}
          >
            <div className="exhibition-visual">

              {project.cover ? (
                <img
                src={project.cover}
                alt={project.title}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              ) : (
                <div className="future-concept-cover">
                  <span>∞</span>
                  <h2>{project.title}</h2>
                  <p>FUTURE CONCEPT</p>
                </div>
              )}

              <span className="exhibition-number">
                EXHIBITION {project.id}
              </span>

              <span className="exhibition-enter">
                ↗
              </span>
            </div>

            <div className="exhibition-information">
              <div>
                <h2>{project.title}</h2>

                <p>{project.subtitle}</p>

                <div className="exhibition-tags">
                  {project.categories.map((category) => (
                    <span key={category}>
                      {category === "Branding" ? "Brand & Motion" : category}
                    </span>
                  ))}
                </div>
              </div>

              <span className="exhibition-arrow">
                →
              </span>
            </div>
          </Link>
        ))}

        {activeTimeline === "Yesterday" &&
          (activeCategory === "All" || activeCategory === "Advertising") && (
          <article
            className="christmas-gift-video"
            style={{
              background: "#0b1423",
              border: "1px solid #c5a059",
              padding: "20px",
              borderRadius: "12px",
              color: "#f1eee8",
              overflow: "hidden"
            }}
          >
            <video
              src="/advertisements/Christmas%20gift%20AI%20Animation%20advertisment.mp4"
              controls
              playsInline
              preload="metadata"
              aria-label="Christmas Gift AI Animated Advertisement"
              style={{
                width: "100%",
                maxHeight: "500px",
                background: "#050b18",
                borderRadius: "8px"
              }}
            />
            <h2 style={{
              color: "#c5a059",
              fontFamily: "Georgia, serif",
              marginTop: "20px"
            }}>
              Christmas Gift
            </h2>
            <p>AI Animated Advertisement</p>
            <small>Advertising</small>
          </article>
        )}
      </section>

      {/* THE UNWRITTEN FUTURE */}

      <footer className="gallery-footer">
        <p className="gallery-eyebrow">
          THE UNWRITTEN FUTURE
        </p>

        <h2>Every Ending Is a New Beginning.</h2>

        <p>More exhibitions. Infinite possibilities.</p>

        <h3>Let's Create Something Extraordinary.</h3>

        <p>ASHIKA N. JAYASIRI</p>

        <p>AI Creative Technologist</p>

        <a
          href="https://github.com/AshikaJayasiri"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore My GitHub ↗
        </a>

        <Link href="/">
          ← Back to the Museum
        </Link>

        <small>Beyond Time. Beyond Limits.</small>
      </footer>

    </main>
  );
}
