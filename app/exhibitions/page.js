
"use client";
import {T as MuseumText} from "../LanguageSwitch";


import { useState, useEffect } from "react";
import Link from "next/link";
import { exhibitions } from "../../data/exhibitions";
import { exhibitionTimeline, overviewOnly, timelines } from "../../data/exhibitionAccess";
import { motionProjects } from "../../data/motionProjects";
import CampaignVideo from "../../components/CampaignVideo";
import "./exhibitions.css";

export default function ExhibitionsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTimeline, setActiveTimeline] = useState("Yesterday");

  useEffect(() => {
    const era = new URLSearchParams(window.location.search).get("era");

    const selected = timelines.find(item => item.toLowerCase() === era);
    if (selected) setActiveTimeline(selected);
  }, []);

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

  const filteredExhibitions = exhibitions.filter((project) => {
    const timeline = exhibitionTimeline(project.slug);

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

  const videoCategories = {
    "AI Advertising": ["Advertising", "Brand & Motion"],
    "Cinematic Brand Films": ["Brand & Motion"],
    "Reels": ["Brand & Motion"],
  };

  const yesterdayVideos = activeTimeline === "Yesterday"
    ? Object.entries(motionProjects).flatMap(([category, works]) =>
        activeCategory === "All" ||
        videoCategories[category]?.includes(activeCategory)
          ? works.map(work => ({ ...work, category }))
          : []
      )
    : [];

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
          <Link href="/"><MuseumText>{"Museum"}</MuseumText></Link>

          <a href="mailto:ashikanuwanthi.jayasiri@gmail.com"><MuseumText>{"Contact"}</MuseumText></a>

          <a
            href="https://github.com/AshikaJayasiri"
            target="_blank"
            rel="noopener noreferrer"
          ><MuseumText>{"GitHub"}</MuseumText></a>
          <Link href="/motion-gallery"><MuseumText>{"Motion Gallery"}</MuseumText></Link>
          <Link href="/creative-studio"><MuseumText>{"Creative Studio"}</MuseumText></Link>
          <a href="/about"><MuseumText>{"About"}</MuseumText></a>
        </nav>
      </header>

      {/* GALLERY INTRODUCTION */}

      <section className="gallery-intro">
        <h1><MuseumText>{"Begin Your Journey"}</MuseumText></h1>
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
              window.history.replaceState(null, "", `?era=${timeline.toLowerCase()}`);
              setActiveTimeline(timeline);
              setActiveCategory("All");
            }}
          >
            <MuseumText>{timeline}</MuseumText>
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
            <MuseumText>{category === "Branding" ? "Brand & Motion" : category}</MuseumText>
          </button>
        ))}
      </div>

      {/* EXHIBITION COLLECTION */}

      <section className="exhibition-list">
        {filteredExhibitions.length === 0 && yesterdayVideos.length === 0 && (
          <p className="gallery-empty">
            <MuseumText>{activeTimeline === "Tomorrow" && activeCategory === "All"
              ? "Future concepts coming soon."
              : "No exhibitions in this category yet."}</MuseumText>
          </p>
        )}
        {[...filteredExhibitions]
          .sort((a, b) => Number(a.id) - Number(b.id))
          .map((project) => (
          <Link
            key={project.slug}
            href={`/exhibitions/${project.slug}?era=${activeTimeline.toLowerCase()}`}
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
                  <h2><MuseumText>{project.title}</MuseumText></h2>
                  <p><MuseumText>{"FUTURE CONCEPT"}</MuseumText></p>
                </div>
              )}

              <span className="exhibition-number"><MuseumText>{"EXHIBITION "}</MuseumText><MuseumText>{project.id}</MuseumText>
              </span>

              <span className="exhibition-enter">
                ↗
              </span>
            </div>

            <div className="exhibition-information">
              <div>
                <h2><MuseumText>{project.title}</MuseumText></h2>

                <p><MuseumText>{project.subtitle}</MuseumText></p>
                {overviewOnly[project.slug] && <p><MuseumText>{overviewOnly[project.slug]}</MuseumText></p>}

                <div className="exhibition-tags">
                  {project.categories.map((category) => (
                    <span key={category}>
                      <MuseumText>{category === "Branding" ? "Brand & Motion" : category}</MuseumText>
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

        {yesterdayVideos.map(({ title, file, tagline, description, category }) => (
          <article
            key={file}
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
            <CampaignVideo
              title={title}
              file={file}
              onPlay={(event) => {
                document.querySelectorAll(".campaign-video-visual video")
                  .forEach(video => {
                    if (video !== event.currentTarget) video.pause();
                  });
              }}
            />
            <h2 style={{
              color: "#c5a059",
              fontFamily: "Georgia, serif",
              marginTop: "20px"
            }}>
              <MuseumText>{title}</MuseumText>
            </h2>
            <p style={{
              color: "#c5a059",
              fontStyle: "italic",
              lineHeight: 1.5,
              margin: "10px 0"
            }}><MuseumText>{tagline}</MuseumText></p>
            <p><MuseumText>{description}</MuseumText></p>
            <small><MuseumText>{category}</MuseumText></small>
          </article>
        ))}

      </section>

      {/* THE UNWRITTEN FUTURE */}


<footer className="gallery-footer">
  <p className="gallery-eyebrow"><MuseumText>{"THE UNWRITTEN FUTURE"}</MuseumText></p>
  <h2><MuseumText>{"Every Ending Is a New Beginning."}</MuseumText></h2>
  <p><MuseumText>{"More exhibitions. Infinite possibilities."}</MuseumText></p>
  <Link href="/"><MuseumText>{"Back to the Museum"}</MuseumText></Link>
  <Link href="/exit" className="museum-exit-button"><MuseumText>{"Exit Museum →"}</MuseumText></Link>
</footer>

    </main>
  );
}

