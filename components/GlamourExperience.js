"use client";
import {T as MuseumText} from "../app/LanguageSwitch";


import ProjectDocumentation from "./ProjectDocumentation";

import { useState, useRef } from "react";
import { glamourChapters } from "../data/glamourChapters";
import "./NefertitiExperience.css";
import "./GlamourExperience.css";

const basePath = "/exhibitions/glamour-dubai";

const liveUrl = "https://glamour-salon-liart.vercel.app/";

const scenes = [
  {
    title: "Glamour Salon Dubai",
    subtitle: "Your Beauty is Your Signature.",
    image: `${basePath}/scenes/facade.webp`
  },
  {
    title: "Welcome to Glamour",
    subtitle: "Discover the Art of Beauty.",
    image: `${basePath}/scenes/interior.webp`,
    video: `${basePath}/videos/welcome.mp4`
  },
  {
    title: "The Digital Exhibition Hall",
    subtitle: "Five Chapters. One Digital Experience.",
    image: `${basePath}/scenes/grand-hall.webp`
  }
];

export default function GlamourExperience({ onSelectChapter }) {
  const [activeScene, setActiveScene] = useState(0);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [playbackBlocked, setPlaybackBlocked] = useState(false);
  const [failedVideo, setFailedVideo] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const videoRef = useRef(null);
  const scene = scenes[activeScene];
  const isLastScene = activeScene === scenes.length - 1;

  const chapter = selectedChapter !== null
    ? glamourChapters[selectedChapter]
    : null;

  function goToScene(index) {
    videoRef.current?.pause();
    setActiveScene(Math.max(0, Math.min(index, scenes.length - 1)));
    setSelectedChapter(null);
    setPlaybackBlocked(false);
    setFailedVideo(false);
    setReplayKey(key => key + 1);
  }

  function playVideo() {
    videoRef.current?.play()
      .then(() => setPlaybackBlocked(false))
      .catch(() => setPlaybackBlocked(true));
  }

  function toggleSound() {
    const nextSound = !soundEnabled;
    setSoundEnabled(nextSound);

    if (videoRef.current) {
      videoRef.current.muted = !nextSound;
      videoRef.current.volume = 1;
      playVideo();
    }
  }

  function selectChapter(index) {
    videoRef.current?.pause();
    setSelectedChapter(index);
    onSelectChapter?.(index);
    window.scrollTo(0, 0);
  }

  function backToExhibits() {
    setSelectedChapter(null);
    window.scrollTo(0, 0);
  }

  return (
    <section className={`royal-experience glamour-theme ${
      selectedChapter !== null ? "chapter-open" : ""
    }`}>

      <div className="royal-heading">
        <p className="royal-eyebrow"><MuseumText>{"THE MUSEUM OF DIGITAL INFINITY"}</MuseumText></p>

        <h1><MuseumText>{"Glamour Salon Dubai"}</MuseumText></h1>

        <p className="royal-tagline"><MuseumText>{"Connecting Beauty with Technology"}</MuseumText></p>
      </div>

      <div className="royal-screen">
        <img
          key={scene.image}
          src={scene.image}
          alt={scene.title}
          className="royal-scene-image"
        />

        {scene.video && !failedVideo && (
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
            onLoadedData={event => {
              event.currentTarget.play().catch(() => {
                setPlaybackBlocked(true);
              });
            }}
            onPlay={() => setPlaybackBlocked(false)}
            onEnded={() => goToScene(activeScene + 1)}
            onError={() => setFailedVideo(true)}
          />
        )}

        {scene.video && !failedVideo && (
          <button
            type="button"
            className="royal-sound-button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
          >
            <MuseumText>{soundEnabled ? "Sound On" : "Enable Sound"}</MuseumText>
          </button>
        )}

        {scene.video && playbackBlocked && !failedVideo && (
          <button
            type="button"
            className="royal-play-button"
            onClick={playVideo}
          ><MuseumText>{"▶ Play Scene"}</MuseumText></button>
        )}

        {isLastScene && (
          <div className="glamour-hall-plane">
            <a
              className="glamour-robot-qr"
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Explore Glamour Salon website"
            >
              <img
                src={`${basePath}/scenes/qr-code.webp`}
                alt="Scan to Explore"
              />
            </a>
          </div>
        )}

        <div className="royal-screen-overlay">
          <span><MuseumText>{"SCENE "}</MuseumText><MuseumText>{String(activeScene + 1).padStart(2, "0")}</MuseumText>
            {" / "}
            <MuseumText>{String(scenes.length).padStart(2, "0")}</MuseumText>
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
          onClick={() => goToScene(activeScene)}
        ><MuseumText>{"↻ Replay"}</MuseumText></button>

        {!isLastScene && (
          <>
            <button onClick={() => goToScene(scenes.length - 1)}><MuseumText>{"Skip Intro"}</MuseumText></button>

            <button onClick={() => goToScene(activeScene + 1)}><MuseumText>{"Continue →"}</MuseumText></button>
          </>
        )}

        {isLastScene && (
          <button onClick={() => goToScene(0)}><MuseumText>{"Restart Journey"}</MuseumText></button>
        )}
      </div>

      {isLastScene && (
        <section className="royal-exhibits">

          <p className="royal-eyebrow"><MuseumText>{"ONE SOUL. DIFFERENT IDENTITIES."}</MuseumText></p>

          <h2><MuseumText>{"Explore the Glamour Exhibits"}</MuseumText></h2>

          <p><MuseumText>{"Select a chapter to discover the creative journey."}</MuseumText></p>

          <div className="royal-exhibit-grid">
            {glamourChapters.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="royal-exhibit-card"
                onClick={() => selectChapter(index)}
              >
                <span><MuseumText>{item.id}</MuseumText></span>
                <h3><MuseumText>{item.title}</MuseumText></h3>
                <small><MuseumText>{"Explore Chapter →"}</MuseumText></small>
              </button>
            ))}
          </div>

          {chapter && (
            <div className="royal-chapter-preview">

              <nav className="chapter-navigation">
                <button onClick={backToExhibits}><MuseumText>{"← Back to Exhibits"}</MuseumText></button>

                <button
                  disabled={selectedChapter === 0}
                  onClick={() =>
                    selectChapter(selectedChapter - 1)
                  }
                ><MuseumText>{"← Previous"}</MuseumText></button>

                <button
                  disabled={
                    selectedChapter === glamourChapters.length - 1
                  }
                  onClick={() =>
                    selectChapter(selectedChapter + 1)
                  }
                ><MuseumText>{"Next Chapter →"}</MuseumText></button>
              </nav>

              <h3><MuseumText>{chapter.title}</MuseumText></h3>

              <p className="chapter-subtitle">
                <MuseumText>{chapter.subtitle}</MuseumText>
              </p>

              {chapter.image && (
                <img
                  className="chapter-visual"
                  src={chapter.image}
                  alt={chapter.title}
                  loading="lazy"
                />
              )}

              <div className="chapter-content">
                <h4><MuseumText>{"Project Overview"}</MuseumText></h4>
                <p><MuseumText>{chapter.description}</MuseumText></p>


                <h4><MuseumText>{"Creative Objective"}</MuseumText></h4>
                <p><MuseumText>{chapter.objective}</MuseumText></p>

                {chapter.gallery?.map((image) => (
                  <figure className="royal-design-frame" key={image}>
                    <a href={image} target="_blank"
                       rel="noopener noreferrer">
                      <img
                        className="chapter-visual"
                        src={image}
                        alt={chapter.title}
                        loading="lazy"
                      />
                    </a>
                  </figure>
                ))}

                {chapter.qr && (
                  <div className="glamour-qr-station">
                    <h3><MuseumText>{"Scan to Explore"}</MuseumText></h3>
                    <img
                      src={`${basePath}/scenes/qr-code.webp`}
                      alt="Glamour Salon QR code"
                    />
                    <p><MuseumText>{"Connecting the physical and digital."}</MuseumText></p>
                    <a className="glamour-live-link"
                       href={liveUrl}
                       target="_blank"
                       rel="noopener noreferrer"><MuseumText>{"Visit Live Website"}</MuseumText></a>
                  </div>
                )}

                {chapter.liveUrl && (
                  <a className="glamour-live-link"
                     href={liveUrl}
                     target="_blank"
                     rel="noopener noreferrer"><MuseumText>{"Experience Live Website"}</MuseumText></a>
                )}

                <h4><MuseumText>{"Skills Demonstrated"}</MuseumText></h4>
                <div className="chapter-skills">
                  {chapter.skills.map(skill => (
                    <span key={skill}><MuseumText>{skill}</MuseumText></span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {!chapter && (
            <div className="glamour-qr-station">
              <h3><MuseumText>{"Scan to Explore"}</MuseumText></h3>
              <a href={liveUrl} target="_blank"
                 rel="noopener noreferrer">
                <img
                  src={`${basePath}/scenes/qr-code.webp`}
                  alt="Glamour Salon QR code"
                />
              </a>
              <p><MuseumText>{"Connecting the physical and digital."}</MuseumText></p>
              <a className="glamour-live-link"
                 href={liveUrl}
                 target="_blank"
                 rel="noopener noreferrer"><MuseumText>{"Visit Live Website"}</MuseumText></a>
            </div>
          )}
        </section>
      )}

      {isLastScene && <ProjectDocumentation slug="glamour-dubai" />}

      <footer className="royal-footer">
        <p><MuseumText>{"ONE SOUL. DIFFERENT IDENTITIES."}</MuseumText></p>
        <p><MuseumText>{"Beyond Time. Beyond Limits."}</MuseumText></p>
      </footer>
    </section>
  );
}

