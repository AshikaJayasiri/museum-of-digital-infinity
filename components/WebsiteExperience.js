"use client";
import {T as MuseumText} from "../app/LanguageSwitch";


import { useLayoutEffect, useRef, useState } from "react";
import "./NefertitiExperience.css";

function WelcomeVideo({ assets, scene, onEnded }) {
  const video = useRef(null);
  const [audible, setAudible] = useState(false);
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
        poster={scene.image ? `${assets}/${scene.image}` : undefined}
        aria-label="The curator gestures towards the exhibition hall"
        autoPlay muted playsInline preload="auto" controls={scene.controls}
        onVolumeChange={({ currentTarget }) => setAudible(!currentTarget.muted && currentTarget.volume > 0)}
        onLoadedData={play}
        onPlay={() => setBlocked(false)}
        onError={() => setFailed(true)}
        onEnded={onEnded}
      />
      {scene.controls && (
        <button className="royal-sound-button" aria-pressed={audible} onClick={() => {
          if (!video.current.volume) video.current.volume = 1;
          video.current.muted = audible;
        }}>
          <MuseumText>{audible ? "Mute" : "Enable Sound"}</MuseumText>
        </button>
      )}
      {blocked && (
        <button className="royal-play-button" onClick={play}><MuseumText>{"▶ Play Scene"}</MuseumText></button>
      )}
    </>
  );
}

export default function WebsiteExperience({
  project, assets, scenes, chapters, theme, exhibitsTitle, credits, details, HallPanels, ChapterMedia,
}) {
  const hall = scenes.length - 1;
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
      returning.current && !HallPanels ? ".royal-exhibits" : ".pb-stage");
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
    <section ref={stage} className={`royal-experience ${theme}${chapter ? " chapter-open" : ""}`}>
      <header className="royal-heading">
        <p className="royal-eyebrow"><MuseumText>{"THE MUSEUM OF DIGITAL INFINITY"}</MuseumText></p>
        <h1><MuseumText>{project.title}</MuseumText></h1>
        <p className="royal-tagline"><MuseumText>{project.subtitle}</MuseumText></p>
        <MuseumText>{details}</MuseumText>
      </header>

      <div tabIndex={-1} className="pb-stage">
        <div className="royal-screen" key={replay}>
          <img className="royal-scene-image" src={`${assets}/${current.image}`} alt={current.title} />
          {current.video && <WelcomeVideo assets={assets} scene={current} onEnded={() => navigate(scene + 1)} />}
          {scene === hall && HallPanels && <HallPanels onSelect={index => navigate(hall, index)} />}
          <div className="royal-screen-overlay" aria-live="polite">
            <span><MuseumText>{"SCENE 0"}</MuseumText><MuseumText>{scene + 1}</MuseumText> / 0<MuseumText>{scenes.length}</MuseumText></span>
            <h2><MuseumText>{current.title}</MuseumText></h2>
            {current.subtitle && <p><MuseumText>{current.subtitle}</MuseumText></p>}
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
          <button disabled={!scene} onClick={() => navigate(scene - 1)}><MuseumText>{"← Previous"}</MuseumText></button>
          <button onClick={() => navigate(scene)}><MuseumText>{"↻ Replay"}</MuseumText></button>
          {scene === hall ? (
            <button onClick={() => navigate(0)}><MuseumText>{"Restart Journey"}</MuseumText></button>
          ) : (
            <>
              <button onClick={() => navigate(hall)}><MuseumText>{"Skip Intro"}</MuseumText></button>
              <button onClick={() => navigate(scene + 1)}><MuseumText>{"Continue →"}</MuseumText></button>
            </>
          )}
        </div>
      </div>
      {scene === hall && (
        <section tabIndex={-1} className="royal-exhibits">
          <p className="royal-eyebrow"><MuseumText>{"ONE SOUL. DIFFERENT IDENTITIES."}</MuseumText></p>
          <h2><MuseumText>{exhibitsTitle}</MuseumText></h2>
          <div className="royal-exhibit-grid">
            {chapters.map((item, index) => (
              <button key={item.id} className="royal-exhibit-card" onClick={() => navigate(hall, index)}>
                <span><MuseumText>{item.id}</MuseumText></span>
                <h3><MuseumText>{item.title}</MuseumText></h3>
                <small><MuseumText>{"Explore Chapter →"}</MuseumText></small>
              </button>
            ))}
          </div>
          <MuseumText>{!chapter && credits}</MuseumText>
          {chapter && (
            <article tabIndex={-1} key={chapter.id} className="royal-chapter-preview">
              <nav className="chapter-navigation" aria-label="Chapter navigation">
                <button onClick={() => navigate(hall, null, true)}><MuseumText>{"← Back to Exhibits"}</MuseumText></button>
                <button disabled={selected === 0} onClick={() => navigate(hall, selected - 1)}><MuseumText>{"← Previous"}</MuseumText></button>
                <button disabled={selected === chapters.length - 1} onClick={() => navigate(hall, selected + 1)}><MuseumText>{"Next Chapter →"}</MuseumText></button>
              </nav>
              <h2><MuseumText>{chapter.title}</MuseumText></h2>
              <p className="chapter-subtitle"><MuseumText>{chapter.subtitle}</MuseumText></p>
              {chapter.image && (
                <a href={chapter.image} target="_blank" rel="noopener noreferrer">
                  <img className={chapter.isLogo ? "chapter-visual pb-logo" : "chapter-visual"} src={chapter.image} alt={chapter.alt} /><MuseumText>{"View Full Resolution ↗"}</MuseumText></a>
              )}
              {ChapterMedia && <ChapterMedia chapter={chapter} />}
              <div className="chapter-content">
                <h4><MuseumText>{"Project Overview"}</MuseumText></h4>
                <p><MuseumText>{chapter.description}</MuseumText></p>
                <h4><MuseumText>{"Creative Objective"}</MuseumText></h4>
                <p><MuseumText>{chapter.objective}</MuseumText></p>
                <h4><MuseumText>{"Skills"}</MuseumText></h4>
                <div className="chapter-skills">
                  {chapter.skills.map(skill => <span key={skill}><MuseumText>{skill}</MuseumText></span>)}
                </div>
              </div>
              <MuseumText>{selected === chapters.length - 1 && credits}</MuseumText>
            </article>
          )}
        </section>
      )}
      <footer className="royal-footer">
        <p><MuseumText>{"ONE SOUL. DIFFERENT IDENTITIES."}</MuseumText></p>
        <p><MuseumText>{"Beyond Time. Beyond Limits."}</MuseumText></p>
      </footer>
    </section>
  );
}

