
"use client";
import {T as MuseumText} from "../app/LanguageSwitch";


import ProjectDocumentation from "./ProjectDocumentation";

import { useState, useRef } from "react";
import { nefertitiChapters } from "../data/nefertitiChapters";
import "./NefertitiExperience.css";

const basePath = "/exhibitions/nefertiti-royale";

const scenes = [
  {
    title: "The Royal Entrance",
    subtitle: "Enter a World of Timeless Luxury",
    image: `${basePath}/scenes/royal-entrance.png`,
    video: `${basePath}/videos/royal-entrance.mp4`,
  },
  {
    title: "The Royal Grand Hall",
    subtitle: "Discover the Art of Royal Creation",
    image: `${basePath}/scenes/royal-grand-hall.png`,
    video: `${basePath}/videos/royal-grand-hall.mp4`,
  },
  {
    title: "The Royal Welcome",
    subtitle: "Meet Your Digital Soul",
    image: `${basePath}/scenes/royal-welcome.png`,
    video: `${basePath}/videos/royal-welcome.mp4`,
  },
  {
    title: "The Digital Exhibits",
    subtitle: "Eight Chapters. Eight Experiences. A Royal Journey.",
    image: `${basePath}/scenes/digital-exhibits.png`,
    video: `${basePath}/videos/digital-exhibits.mp4`,
  },
];

const chapters = [
  "Royal Welcome Hall",
  "Royal Perfume Gallery",
  "Research & Creative Direction",
  "The Queen",
  "Supporting Characters",
  "Cinematic Production",
  "Website Development",
  "The Final Creation",
];

export default function NefertitiExperience({ onSelectChapter }) {
  const [activeScene, setActiveScene] = useState(0);
  const [failedVideos, setFailedVideos] = useState({});
  const [replayKey, setReplayKey] = useState(0);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [playbackBlocked, setPlaybackBlocked] = useState(false);

  const videoRef = useRef(null);

  const scene = scenes[activeScene];
  const isLastScene = activeScene === scenes.length - 1;

  function toggleSound() {
    const nextSound = !soundEnabled;
    setSoundEnabled(nextSound);

    if (videoRef.current) {
      videoRef.current.muted = !nextSound;
      videoRef.current.volume = 1;

      if (nextSound) {
        videoRef.current.play().then(() => {
          setPlaybackBlocked(false);
        }).catch(() => {
          setPlaybackBlocked(true);
        });
      }
    }
  }

  function playVideo() {
    if (videoRef.current) {
      videoRef.current.play().then(() => {
        setPlaybackBlocked(false);
      }).catch(() => {
        setPlaybackBlocked(true);
      });
    }
  }

  function goToScene(index) {
    const nextIndex = Math.max(
      0,
      Math.min(index, scenes.length - 1)
    );

    setActiveScene(nextIndex);
    setSelectedChapter(null);
    setPlaybackBlocked(false);
    setReplayKey((key) => key + 1);

    setFailedVideos((previous) => ({
      ...previous,
      [nextIndex]: false,
    }));
  }

  function replayScene() {
    setPlaybackBlocked(false);

    setFailedVideos((previous) => ({
      ...previous,
      [activeScene]: false,
    }));

    setReplayKey((key) => key + 1);
  }

  function selectChapter(index) {
    videoRef.current?.pause();
    videoRef.current?.pause();
    setSelectedChapter(index);
    onSelectChapter?.(index);
    window.scrollTo(0, 0);
    window.scrollTo(0, 0);
  }

  return (
    <section className={`royal-experience ${selectedChapter !== null ? "chapter-open" : ""}`}>

      <div className="royal-heading">
        <p className="royal-eyebrow"><MuseumText>{"THE MUSEUM OF DIGITAL INFINITY"}</MuseumText></p>

        <h1><MuseumText>{"Nefertiti Royale"}</MuseumText></h1>

        <p className="royal-tagline"><MuseumText>{"The Art of Royal Luxury"}</MuseumText></p>
      </div>

      <div className="royal-screen">

        <img
          key={scene.image}
          src={scene.image}
          alt={scene.title}
          className="royal-scene-image"
        />

        {!failedVideos[activeScene] && (
          <video
            ref={videoRef}
            key={`${activeScene}-${replayKey}`}
            className="royal-scene-video"
            src={scene.video}
            poster={scene.image}
            autoPlay
            muted={!soundEnabled}
            playsInline
            preload="auto"
            onLoadedData={(event) => {
              event.currentTarget.play().catch(() => {
                setPlaybackBlocked(true);
              });
            }}
            onPlay={() => setPlaybackBlocked(false)}
            onError={() =>
              setFailedVideos((previous) => ({
                ...previous,
                [activeScene]: true,
              }))
            }
          />
        )}

        <button
          type="button"
          className="royal-sound-button"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          disabled={!!failedVideos[activeScene]}
        >
          <MuseumText>{soundEnabled ? "🔊 Sound On" : "🔇 Enable Sound"}</MuseumText>
        </button>

        {playbackBlocked && !failedVideos[activeScene] && (
          <button
            type="button"
            className="royal-play-button"
            onClick={playVideo}
          ><MuseumText>{"▶ Play Scene"}</MuseumText></button>
        )}

        <div className="royal-screen-overlay">
          <span><MuseumText>{"SCENE "}</MuseumText><MuseumText>{String(activeScene + 1).padStart(2, "0")}</MuseumText>
            {" / 04"}
          </span>

          <h2><MuseumText>{scene.title}</MuseumText></h2>
          <p><MuseumText>{scene.subtitle}</MuseumText></p>
        </div>

      </div>

      <div className="royal-progress">
        {scenes.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className={
              index === activeScene
                ? "royal-progress-step active"
                : "royal-progress-step"
            }
            aria-label={item.title}
            aria-current={
              index === activeScene ? "step" : undefined
            }
            onClick={() => goToScene(index)}
          />
        ))}
      </div>

      <div className="royal-controls">

        <button
          type="button"
          disabled={activeScene === 0}
          onClick={() => goToScene(activeScene - 1)}
        ><MuseumText>{"← Previous"}</MuseumText></button>

        <button
          type="button"
          onClick={replayScene}
        ><MuseumText>{"↻ Replay"}</MuseumText></button>

        {!isLastScene && (
          <>
            <button
              type="button"
              onClick={() => goToScene(scenes.length - 1)}
            ><MuseumText>{"Skip Intro"}</MuseumText></button>

            <button
              type="button"
              onClick={() => goToScene(activeScene + 1)}
            ><MuseumText>{"Continue →"}</MuseumText></button>
          </>
        )}

        {isLastScene && (
          <button
            type="button"
            onClick={() => goToScene(0)}
          ><MuseumText>{"Restart Journey"}</MuseumText></button>
        )}

      </div>

      {isLastScene && (
        <section className="royal-exhibits">

          <p className="royal-eyebrow"><MuseumText>{"ONE SOUL. DIFFERENT IDENTITIES."}</MuseumText></p>

          <h2><MuseumText>{"Explore the Royal Exhibits"}</MuseumText></h2>

          <p><MuseumText>{"Select a chapter to discover the creative journey."}</MuseumText></p>

          <div className="royal-exhibit-grid">
            {chapters.map((chapter, index) => (
              <button
                key={chapter}
                type="button"
                className={
                  selectedChapter === index
                    ? "royal-exhibit-card active"
                    : "royal-exhibit-card"
                }
                onClick={() => selectChapter(index)}
              >
                <span>
                  <MuseumText>{String(index + 1).padStart(2, "0")}</MuseumText>
                </span>

                <h3><MuseumText>{chapter}</MuseumText></h3>

                <small><MuseumText>{"Explore Chapter →"}</MuseumText></small>
              </button>
            ))}
          </div>

          {selectedChapter !== null && (
            <div className="royal-chapter-preview">
      <nav className="chapter-navigation">
        <button onClick={() => {
          setSelectedChapter(null);
          window.scrollTo(0, 0);
        }}><MuseumText>{"← Back to Exhibits"}</MuseumText></button>
        <button
          disabled={selectedChapter === 0}
          onClick={() => selectChapter(selectedChapter - 1)}
        ><MuseumText>{"← Previous"}</MuseumText></button>
        <button
          disabled={selectedChapter === chapters.length - 1}
          onClick={() => selectChapter(selectedChapter + 1)}
        ><MuseumText>{"Next Chapter →"}</MuseumText></button>
      </nav>
      <nav className="chapter-navigation">
        <button onClick={() => {
          setSelectedChapter(null);
          window.scrollTo(0, 0);
        }}><MuseumText>{"← Back to Exhibits"}</MuseumText></button>
        <button
          disabled={selectedChapter === 0}
          onClick={() => selectChapter(selectedChapter - 1)}
        ><MuseumText>{"← Previous"}</MuseumText></button>
        <button
          disabled={selectedChapter === chapters.length - 1}
          onClick={() => selectChapter(selectedChapter + 1)}
        ><MuseumText>{"Next Chapter →"}</MuseumText></button>
      </nav>
              
{[0, 2, 7].includes(selectedChapter) && (
  <img
    src="/exhibitions/nefertiti-royale/nefertiti-logo.png"
    alt="Nefertiti Royale Brand Logo"
    style={{
      display: "block",
      width: "min(220px, 60%)",
      height: "auto",
      objectFit: "contain",
      margin: "30px auto"
    }}
  />
)}

<h3><MuseumText>{chapters[selectedChapter]}</MuseumText></h3>
              
              <p className="chapter-subtitle">
                <MuseumText>{nefertitiChapters[selectedChapter].subtitle}</MuseumText>
              </p>

              <img
                className="chapter-visual"
                src={nefertitiChapters[selectedChapter].image}
                alt={chapters[selectedChapter]}
                loading="lazy"
              />

              <div className="chapter-content">

                <h4><MuseumText>{"Project Overview"}</MuseumText></h4>
                <p>
                  <MuseumText>{nefertitiChapters[selectedChapter].description}</MuseumText>
                </p>

                <h4><MuseumText>{"Creative Objective"}</MuseumText></h4>
                <p>
                  <MuseumText>{nefertitiChapters[selectedChapter].objective}</MuseumText>
                </p>

                {nefertitiChapters[selectedChapter].collection && (
                  <>
                    <h4><MuseumText>{"The Fragrance Collection"}</MuseumText></h4>
                    <div className="chapter-skills">
                      {nefertitiChapters[selectedChapter].collection.map(
                        (product) => (
                          <span key={product}><MuseumText>{product}</MuseumText></span>
                        )
                      )}
                    </div>
                  </>
                )}

                
{nefertitiChapters[selectedChapter].designSheets?.length > 0 && (
  <section className="royal-design-gallery">

    <h4>
      <MuseumText>{selectedChapter === 2
        ? "Architectural Research & Design"
        : "Royal Product Design"}</MuseumText>
    </h4>
    <p className="royal-design-caption"><MuseumText>{"Concept Development & Design References"}</MuseumText></p>

    {nefertitiChapters[selectedChapter].designSheets.map((sheet) => (
      <figure className="royal-design-frame" key={sheet.image}>

        <svg
          className="royal-lotus"
          viewBox="0 0 100 45"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M50 38 Q28 20 50 3 Q72 20 50 38Z"/>
          <path d="M50 38 Q20 35 18 12 Q43 12 50 38Z"/>
          <path d="M50 38 Q80 35 82 12 Q57 12 50 38Z"/>
          <path d="M50 38 Q15 43 5 25 Q29 19 50 38Z"/>
          <path d="M50 38 Q85 43 95 25 Q71 19 50 38Z"/>
          <path d="M25 42 H75"/>
        </svg>

        <figcaption><MuseumText>{sheet.title}</MuseumText></figcaption>

        <a href={sheet.image}
           target="_blank"
           rel="noopener noreferrer">
          <img
            src={sheet.image}
            alt={sheet.title}
            loading="lazy"
          />
        </a>

        <small><MuseumText>{"Click to explore full-resolution image"}</MuseumText></small>

      </figure>
    ))}

  </section>
)}

<h4><MuseumText>{"Skills Demonstrated"}</MuseumText></h4>

                <div className="chapter-skills">
                  {nefertitiChapters[selectedChapter].skills.map(
                    (skill) => (
                      <span key={skill}><MuseumText>{skill}</MuseumText></span>
                    )
                  )}
                </div>

                {nefertitiChapters[selectedChapter].video && (
                  <video
                    key={nefertitiChapters[selectedChapter].video}
                    className="chapter-visual"
                    src={nefertitiChapters[selectedChapter].video}
                    controls
                    playsInline
                  />
                )}

                
{selectedChapter === 5 && (
  <section className="royal-design-gallery">
    <figure className="royal-design-frame">
      <figcaption><MuseumText>{"FILM 02 — Nefertiti Royale Brand Film"}</MuseumText></figcaption>

      <video
        className="chapter-visual"
        src="/exhibitions/nefertiti-royale/videos/hero-optimized.mp4"
        controls
        playsInline
        preload="metadata"
        style={{ width: "100%", height: "auto" }}
      />

      <small><MuseumText>{"Luxury Advertising · AI Cinematography · Brand Storytelling"}</MuseumText></small>
    </figure>
  </section>
)}

{nefertitiChapters[selectedChapter].liveUrl && (
                  <a
                    className="chapter-live-link"
                    href={nefertitiChapters[selectedChapter].liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  ><MuseumText>{"Explore Live Website"}</MuseumText></a>
                )}

              </div>

            </div>
          )}

        </section>
      )}

      {isLastScene && <ProjectDocumentation slug="nefertiti-royale" />}

      <footer className="royal-footer">
        <p><MuseumText>{"ASHIKA · DIGITAL SOUL"}</MuseumText></p>
        <p><MuseumText>{"Beyond Time. Beyond Limits."}</MuseumText></p>
      </footer>

    </section>
  );
}

