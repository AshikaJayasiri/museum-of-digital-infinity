
"use client";

import { useState } from "react";
import Link from "next/link";
import { exhibitions, categories } from "../../data/exhibitions";
import "./exhibitions.css";

export default function ExhibitionsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredExhibitions =
    activeCategory === "All"
      ? exhibitions
      : exhibitions.filter((project) =>
          project.categories.includes(activeCategory)
        );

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
        </nav>
      </header>

      {/* GALLERY INTRODUCTION */}

      <section className="gallery-intro">
        <p className="gallery-eyebrow">
          THE MUSEUM OF DIGITAL INFINITY
        </p>

        <h1>Explore the Exhibitions</h1>

        <p>One Soul. Different Identities.</p>

        <p className="gallery-eyebrow">
          {String(exhibitions.length).padStart(2, "0")}
          {" EXHIBITIONS · INFINITE POSSIBILITIES"}
        </p>
      </section>

      {/* CATEGORY FILTERS */}

      <div className="gallery-filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-button ${
              activeCategory === category ? "active" : ""
            }`}
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* EXHIBITION COLLECTION */}

      <section className="exhibition-list">
        {filteredExhibitions.map((project) => (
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

              <img
                src={project.cover}
                alt={project.title}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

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
                      {category}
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
