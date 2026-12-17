
"use client";

import { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { exhibitions } from "../../../data/exhibitions";
import NefertitiExperience from "../../../components/NefertitiExperience";
import "../exhibitions.css";

const exhibitionChapters = {
  "nefertiti-royale": [
    "Royal Welcome Hall",
    "Royal Perfume Gallery",
    "Research & Creative Direction",
    "The Queen",
    "Supporting Characters",
    "Cinematic Production",
    "Website Development",
    "The Final Creation",
  ],

  "joyful-cottage": [
    "Project Introduction",
    "Brand Identity",
    "Creative Direction",
    "Website Design",
    "Marketing Automation",
    "The Final Experience",
  ],

  "glamour-dubai": [
    "Project Introduction",
    "The Digital Concept",
    "QR Code Development",
    "User Experience",
    "Project Demonstration",
  ],

  "blue-sapphire": [
    "Project Introduction",
    "Jewellery & Product Design",
    "Creative Concept",
    "Character Development",
    "Cinematic Storyboard",
    "Animation & Sound Design",
    "The Final Commercial",
  ],

  "ai-prompt-builder": [
    "Project Introduction",
    "Research & Planning",
    "System Architecture",
    "Prompt Engineering",
    "Interface Development",
    "Project Demonstration",
  ],

  "memory-loom": [
    "Project Introduction",
    "The Vision",
    "Visual Identity",
    "User Experience Design",
    "Product Concept",
    "Future Development",
  ],
};

export default function ExhibitionPage({ params }) {
  const { slug } = use(params);

  return <ExhibitionContent key={slug} slug={slug} />;
}

function ExhibitionContent({ slug }) {
  const [activeChapter, setActiveChapter] = useState(0);
  const [viewMode, setViewMode] = useState("immersive");

  const project = exhibitions.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const isNefertiti = slug === "nefertiti-royale";

  const chapters = exhibitionChapters[slug] || [
    "Introduction",
    "Creative Process",
    "Final Creation",
  ];

  const projectIndex = exhibitions.findIndex(
    (item) => item.slug === slug
  );

  const nextProject =
    exhibitions[(projectIndex + 1) % exhibitions.length];

  return (
    <main
      className="exhibition-gallery individual-exhibition"
      style={{
        "--project-accent": project.accent,
        "--project-background": project.background,
      }}
    >
      <div
        className="cosmic-background"
        aria-hidden="true"
      />

      {/* MUSEUM NAVIGATION */}

      <header className="gallery-header">
        <Link href="/" className="gallery-logo">
          <img
            src="/images/museum-logo.png"
            alt="Museum of Digital Infinity"
          />
        </Link>

        <nav>
          <Link href="/exhibitions">
            ← All Exhibitions
          </Link>

          <Link href="/">Museum</Link>
        </nav>
      </header>

      {/* EXHIBITION INTRODUCTION */}

      <section className="hall-intro">
        <p className="gallery-eyebrow">
          EXHIBITION {project.id}
        </p>

        {!(isNefertiti && viewMode === "immersive") && (
          <>
            <h1>{project.title}</h1>

            <p className="hall-subtitle">
              {project.subtitle}
            </p>
          </>
        )}

        <div className="hall-view-modes">
          <button
            className={
              viewMode === "immersive" ? "selected" : ""
            }
            aria-pressed={viewMode === "immersive"}
            onClick={() => setViewMode("immersive")}
          >
            Immersive Experience
          </button>

          <button
            className={
              viewMode === "overview" ? "selected" : ""
            }
            aria-pressed={viewMode === "overview"}
            onClick={() => setViewMode("overview")}
          >
            Quick Project Overview
          </button>
        </div>
      </section>

      {/* NEFERTITI ROYALE — CUSTOM EXPERIENCE */}

      {viewMode === "immersive" && isNefertiti && (
        <NefertitiExperience
          onSelectChapter={setActiveChapter}
        />
      )}

      {/* STANDARD EXPERIENCE — OTHER EXHIBITIONS */}

      {viewMode === "immersive" && !isNefertiti && (
        <section className="hall-experience">
          <div className="hall-screen">
            <img
              src={project.cover}
              alt={project.title}
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />

            <div className="hall-screen-overlay">
              <p>
                CHAPTER{" "}
                {String(activeChapter + 1).padStart(2, "0")}
              </p>

              <h2>{chapters[activeChapter]}</h2>
            </div>
          </div>

          {/* DIGITAL SOUL GUIDE */}

          <div className="hall-guide">
            <div className="guide-symbol">∞</div>

            <div>
              <p className="guide-label">
                ASHIKA · DIGITAL SOUL
              </p>

              <h3>Your Exhibition Guide</h3>

              <p>
                {activeChapter === 0
                  ? `Welcome to ${project.title}. ${project.description}`
                  : `${chapters[activeChapter]} — exhibition content coming soon.`}
              </p>
            </div>
          </div>

          {/* CHAPTER PROGRESS */}

          <div className="hall-progress">
            <div
              style={{
                width: `${
                  ((activeChapter + 1) / chapters.length) * 100
                }%`,
              }}
            />
          </div>

          {/* CHAPTER NAVIGATION */}

          <div className="hall-controls">
            <button
              disabled={activeChapter === 0}
              onClick={() =>
                setActiveChapter((current) => current - 1)
              }
            >
              ← Previous
            </button>

            <span>
              {activeChapter + 1} / {chapters.length}
            </span>

            <button
              onClick={() =>
                setActiveChapter((current) =>
                  current === chapters.length - 1
                    ? 0
                    : current + 1
                )
              }
            >
              {activeChapter === chapters.length - 1
                ? "Replay ↻"
                : "Next →"}
            </button>
          </div>

          {/* CHAPTER LIST */}

          <div className="hall-chapters">
            <p className="gallery-eyebrow">
              THE CREATIVE JOURNEY
            </p>

            {chapters.map((chapter, index) => (
              <button
                key={chapter}
                className={
                  activeChapter === index
                    ? "chapter-button selected"
                    : "chapter-button"
                }
                onClick={() => setActiveChapter(index)}
              >
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{chapter}</span>

                <span>
                  {activeChapter === index ? "●" : "→"}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* QUICK PROJECT OVERVIEW */}

      {viewMode === "overview" && (
        <section className="hall-overview">
          <p className="gallery-eyebrow">
            PROJECT OVERVIEW
          </p>

          <h2>{project.title}</h2>

          <p>{project.description}</p>

          <div className="exhibition-tags">
            {project.categories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </div>

          <h3>The Creative Process</h3>

          {chapters.map((chapter, index) => (
            <p key={chapter}>
              {String(index + 1).padStart(2, "0")}
              {" — "}
              {chapter}
            </p>
          ))}

          {project.liveUrl && (
            <a
              className="hall-link"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Live Project ↗
            </a>
          )}
        </section>
      )}

      {/* CONTINUE THE MUSEUM JOURNEY */}

      <footer className="gallery-footer">
        <p>CONTINUE YOUR JOURNEY</p>

        <Link
          className="hall-next-project"
          href={`/exhibitions/${nextProject.slug}`}
        >
          Next Exhibition — {nextProject.title} →
        </Link>

        <Link href="/exhibitions">
          ← Return to All Exhibitions
        </Link>

        <small>One Soul. Different Identities.</small>
      </footer>
    </main>
  );
}
