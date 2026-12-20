"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { proBrandzChapters as chapters } from "../data/proBrandzChapters";
import "./NefertitiExperience.css";
import "./ProBrandzExperience.css";

const assets = "/exhibitions/probrandz-photography";
const scenes = [
  { title: "Exhibition Entrance", image: "facade.webp" },
  { title: "Reception", image: "interior.jpeg" },
  { title: "Curator Welcome", image: "curator.webp", video: "welcome.mp4" },
  { title: "Grand Exhibition Hall", image: "grand-hall.webp" },
];
const hall = scenes.length - 1;

function WelcomeVideo({ scene, onEnded }) {
  const video = useRef(null);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);

  function play() {
    video.current.play().catch(error => {
      if (error.name === "NotAllowedError") setBlocked(true);
      else if (error.name !== "AbortError") setFailed(true);
    });
  }

  // The curator still remains underneath if the video cannot load.
  if (failed) return null;
  return (
    <>
      <video
        ref={video}
        className="royal-scene-video"
        src={`${assets}/${scene.video}`}
        poster={`${assets}/${scene.image}`}
        aria-label="The curator gestures towards the exhibition hall"
        autoPlay muted playsInline preload="auto"
        onLoadedData={play}
        onPlay={() => setBlocked(false)}
        onError={() => setFailed(true)}
        onEnded={onEnded}
      />
      {blocked && (
        <button className="royal-play-button" onClick={play}>▶ Play Scene</button>
      )}
    </>
  );
}

export function ProBrandzCredits({ liveUrl }) {
  return (
    <div className="pb-credits">
      <p><strong>Website Design &amp; Development:</strong> Ashika N. Jayasiri</p>
      <p><strong>Photography:</strong> Amila Basura / ProBrandz Photography</p>
      <a className="pb-website" href={liveUrl} target="_blank" rel="noopener noreferrer">
        <img src={`${assets}/website-qr.svg`} width="148" height="148" alt="Scan to visit ProBrandz Photography" />
        <span className="hall-link">Live Website ↗</span>
      </a>
    </div>
  );
}

export default function ProBrandzExperience({ project }) {
  const [scene, setScene] = useState(0);
  const [selected, setSelected] = useState(null);
  const [replay, setReplay] = useState(0);
  const returning = useRef(false);
  const stage = useRef(null);
  const chapter = chapters[selected];
  const current = scenes[scene];

  useLayoutEffect(() => {
    if (!replay) return;
    const target = stage.current.querySelector(chapter ? ".royal-chapter-preview" :
      returning.current ? ".royal-exhibits" : ".pb-stage");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }, [chapter, scene, replay]);

  function navigate(nextScene, index = null, back = false) {
    returning.current = back;
    setScene(nextScene);
    setSelected(index);
    setReplay(value => value + 1);
  }

  return (
    <section ref={stage} className={`royal-experience probrandz-theme${chapter ? " chapter-open" : ""}`}>
      <header className="royal-heading">
        <p className="royal-eyebrow">THE MUSEUM OF DIGITAL INFINITY</p>
        <h1>{project.title}</h1>
        <p className="royal-tagline">{project.subtitle}</p>
      </header>

      <div tabIndex={-1} className="pb-stage">
        <div className="royal-screen" key={replay}>
          <img className="royal-scene-image" src={`${assets}/${current.image}`} alt={current.title} />
          {current.video && <WelcomeVideo scene={current} onEnded={() => navigate(hall)} />}
          <div className="royal-screen-overlay">
            <span>SCENE 0{scene + 1} / 0{scenes.length}</span>
            <h2>{current.title}</h2>
          </div>
        </div>
        <div className="royal-progress">
          {scenes.map(({ title }, index) => (
            <button key={title} aria-label={title} aria-current={scene === index ? "step" : undefined}
              className={`royal-progress-step${scene === index ? " active" : ""}`}
              onClick={() => navigate(index)} />
          ))}
        </div>
        <div className="royal-controls">
          <button disabled={!scene} onClick={() => navigate(scene - 1)}>← Previous</button>
          <button onClick={() => navigate(scene)}>↻ Replay</button>
          {scene === hall ? (
            <button onClick={() => navigate(0)}>Restart Journey</button>
          ) : (
            <>
              <button onClick={() => navigate(hall)}>Skip Intro</button>
              <button onClick={() => navigate(scene + 1)}>Continue →</button>
            </>
          )}
        </div>
      </div>
      {scene === hall && (
        <section tabIndex={-1} className="royal-exhibits">
          <p className="royal-eyebrow">ONE SOUL. DIFFERENT IDENTITIES.</p>
          <h2>Explore the ProBrandz Exhibits</h2>
          <div className="royal-exhibit-grid">
            {chapters.map((item, index) => (
              <button key={item.id} className="royal-exhibit-card" onClick={() => navigate(hall, index)}>
                <span>{item.id}</span>
                <h3>{item.title}</h3>
                <small>Explore Chapter →</small>
              </button>
            ))}
          </div>
          {!chapter && <ProBrandzCredits liveUrl={project.liveUrl} />}
          {chapter && (
            <article tabIndex={-1} key={chapter.id} className="royal-chapter-preview">
              <nav className="chapter-navigation" aria-label="Chapter navigation">
                <button onClick={() => navigate(hall, null, true)}>← Back to Exhibits</button>
                <button disabled={selected === 0} onClick={() => navigate(hall, selected - 1)}>← Previous</button>
                <button disabled={selected === chapters.length - 1} onClick={() => navigate(hall, selected + 1)}>Next Chapter →</button>
              </nav>
              <h2>{chapter.title}</h2>
              <p className="chapter-subtitle">{chapter.subtitle}</p>
              <a href={chapter.image} target="_blank" rel="noopener noreferrer">
                <img className={chapter.isLogo ? "chapter-visual pb-logo" : "chapter-visual"} src={chapter.image} alt={chapter.alt} />
                View Full Resolution ↗
              </a>
              <div className="chapter-content">
                <h4>Project Overview</h4>
                <p>{chapter.description}</p>
                <h4>Creative Objective</h4>
                <p>{chapter.objective}</p>
                <h4>Skills</h4>
                <div className="chapter-skills">
                  {chapter.skills.map(skill => <span key={skill}>{skill}</span>)}
                </div>
              </div>
              {selected === chapters.length - 1 && <ProBrandzCredits liveUrl={project.liveUrl} />}
            </article>
          )}
        </section>
      )}
      <footer className="royal-footer">
        <p>ONE SOUL. DIFFERENT IDENTITIES.</p>
        <p>Beyond Time. Beyond Limits.</p>
      </footer>
    </section>
  );
}
