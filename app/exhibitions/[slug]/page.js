
"use client";

import { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { exhibitionTimeline, overviewOnly, timelines } from "../../../data/exhibitionAccess";
import { exhibitions } from "../../../data/exhibitions";
import NefertitiExperience from "../../../components/NefertitiExperience";
import CeylonExperience from "../../../components/CeylonExperience";
import GlamourExperience from "../../../components/GlamourExperience";
import ProBrandzExperience, { ProBrandzCredits } from "../../../components/ProBrandzExperience";
import JoyfulCottageExperience from "../../../components/JoyfulCottageExperience";
import { joyfulCottageChapters } from "../../../data/joyfulCottageChapters";
import { proBrandzChapters } from "../../../data/proBrandzChapters";
import ExhibitionNavigation from "../../../components/ExhibitionNavigation";
import "../exhibitions.css";

const exhibitionChapters = {
  "probrandz-photography": proBrandzChapters.map(({ title }) => title),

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

  "joyful-cottage": joyfulCottageChapters.map(({ title }) => title),

  "glamour-dubai": [
    "The Glamour Experience",
    "Brand & Visual Design",
    "QR Code Digital Solution",
    "Web Development & Admin Interface",
    "The Final Digital Experience"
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

export default function ExhibitionPage({ params, searchParams }) {
  const { slug } = use(params);

  const { era } = use(searchParams);
  const origin = timelines.find(item => item.toLowerCase() === era);
  const timeline = origin ?? exhibitionTimeline(slug);

  return <ExhibitionContent key={slug} slug={slug} era={timeline.toLowerCase()} />;
}

function ExhibitionContent({ slug, era }) {
  const restriction = overviewOnly[slug];
  const [activeChapter, setActiveChapter] = useState(0);
  const [viewMode, setViewMode] = useState(restriction ? "overview" : "immersive");

  const project = exhibitions.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const isCottage = slug === "joyful-cottage";
  const isNefertiti = slug === "nefertiti-royale";
  const isCeylon = slug === "blue-sapphire";
  const isGlamour = slug === "glamour-dubai";

  const isProBrandz = slug === "probrandz-photography";
  const hasCustomExperience = isNefertiti || isCeylon || isGlamour || isProBrandz || isCottage;

  const chapters = exhibitionChapters[slug] || [
    "Introduction",
    "Creative Process",
    "Final Creation",
  ];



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
          <Link href={`/exhibitions?era=${era}`}>
            ← All Exhibitions
          </Link>

          <Link href="/">Museum</Link>
        </nav>
      </header>

      {/* EXHIBITION INTRODUCTION */}

      <section className="hall-intro">
        <p className="gallery-eyebrow">
          EXHIBITION {project.id}{isCottage && " · TODAY"}
          {isProBrandz && ` · ${project.status} · Development Preview`}
        </p>

        {!(hasCustomExperience && viewMode === "immersive") && (
          <>
            <h1>{project.title}</h1>

            <p className="hall-subtitle">
              {project.subtitle}
            </p>
          </>
        )}

        {isCottage && viewMode === "overview" && (
          <div className="cottage-details">
            <p>{project.discipline} · {project.status}</p>
            <p>{project.description}</p>
          </div>
        )}

        {restriction ? (
          <p className="gallery-eyebrow">{restriction}</p>
        ) : (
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
        )}
      </section>

      {/* NEFERTITI ROYALE — CUSTOM EXPERIENCE */}

      {viewMode === "immersive" && isNefertiti && (
        <NefertitiExperience
          onSelectChapter={setActiveChapter}
        />
      )}

      {/* STANDARD EXPERIENCE — OTHER EXHIBITIONS */}

      {viewMode === "immersive" && isCeylon && (
        <CeylonExperience />
      )}

      {viewMode === "immersive" && isGlamour && (
        <GlamourExperience />
      )}

      {viewMode === "immersive" && isProBrandz && (
        <ProBrandzExperience project={project} />
      )}

      {viewMode === "immersive" && isCottage && (
        <JoyfulCottageExperience project={project} />
      )}

      {viewMode === "immersive" && !hasCustomExperience && (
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
            {restriction ? "QUICK PROJECT OVERVIEW" : "PROJECT OVERVIEW"}
          </p>

          {!restriction && <h2>{project.title}</h2>}

          <p>{isCottage
            ? "The site serves customers ordering a celebration cake and students choosing a class. Both paths end in a reviewable WhatsApp draft. The website takes no payments and stores no submissions."
            : project.description}</p>

          <div className="exhibition-tags">
            {project.categories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </div>

          {isCottage && (
            <>
              <h3>Design & Development</h3>
              <p>Responsive layouts in HTML and CSS, JavaScript navigation with shareable page links, and form validation for cake and class enquiries.</p>
              <a className="hall-link" href={`/exhibitions/joyful-cottage/${joyfulCottageChapters[1].screenshots[0][0]}`}
                target="_blank" rel="noopener noreferrer">View V2 homepage screenshot ↗</a>
              <h3>Skills</h3>
              <div className="exhibition-tags">
                {joyfulCottageChapters.flatMap(item => item.skills).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </>
          )}

          {isProBrandz && (
            <>
              <p>Ashika N. Jayasiri designed and developed the ProBrandz Photography website, from the opening slideshow to the portfolio navigation and photographer profile.</p>
              <h3>Creative Objective</h3>
              <p>Introduce Amila Basura through his photographs, help clients explore five specialities and make it easy to enquire about a shoot.</p>
              <h3>Skills</h3>
              <div className="exhibition-tags">
                {[...new Set(proBrandzChapters.flatMap(item => item.skills))].map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
              <a href={proBrandzChapters[0].image} target="_blank" rel="noopener noreferrer" className="hall-link">
                View Homepage Preview ↗
              </a>
            </>
          )}

          {restriction ? (
            <img className="overview-cover" src={project.cover} alt={project.title} />
          ) : (
            <>
              <h3>The Creative Process</h3>

              {chapters.map((chapter, index) => (
                <p key={chapter}>
                  {String(index + 1).padStart(2, "0")}
                  {" — "}
                  {chapter}
                </p>
              ))}
            </>
          )}

          {isProBrandz ? (
            <ProBrandzCredits liveUrl={project.liveUrl} />
          ) : project.liveUrl && (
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

      <ExhibitionNavigation slug={slug} era={era} />
    </main>
  );
}
