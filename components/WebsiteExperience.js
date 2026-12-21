"use client";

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
          {audible ? "Mute" : "Enable Sound"}
        </button>
      )}
      {blocked && (
        <button className="royal-play-button" onClick={play}>▶ Play Scene</button>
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
        <p className="royal-eyebrow">THE MUSEUM OF DIGITAL INFINITY</p>
        <h1>{project.title}</h1>
        <p className="royal-tagline">{project.subtitle}</p>
        {details}
      </header>

      <div tabIndex={-1} className="pb-stage">
        <div className="royal-screen" key={replay}>
          <img className="royal-scene-image" src={`${assets}/${current.image}`} alt={current.title} />
          {current.video && <WelcomeVideo assets={assets} scene={current} onEnded={() => navigate(scene + 1)} />}
          {scene === hall && HallPanels && <HallPanels onSelect={index => navigate(hall, index)} />}
          <div className="royal-screen-overlay" aria-live="polite">
            <span>SCENE 0{scene + 1} / 0{scenes.length}</span>
            <h2>{current.title}</h2>
            {current.subtitle && <p>{current.subtitle}</p>}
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
          <h2>{exhibitsTitle}</h2>
          <div className="royal-exhibit-grid">
            {chapters.map((item, index) => (
              <button key={item.id} className="royal-exhibit-card" onClick={() => navigate(hall, index)}>
                <span>{item.id}</span>
                <h3>{item.title}</h3>
                <small>Explore Chapter →</small>
              </button>
            ))}
          </div>
          {!chapter && credits}
          {chapter && (
            <article tabIndex={-1} key={chapter.id} className="royal-chapter-preview">
              <nav className="chapter-navigation" aria-label="Chapter navigation">
                <button onClick={() => navigate(hall, null, true)}>← Back to Exhibits</button>
                <button disabled={selected === 0} onClick={() => navigate(hall, selected - 1)}>← Previous</button>
                <button disabled={selected === chapters.length - 1} onClick={() => navigate(hall, selected + 1)}>Next Chapter →</button>
              </nav>
              <h2>{chapter.title}</h2>
              <p className="chapter-subtitle">{chapter.subtitle}</p>
              {chapter.image && (
                <a href={chapter.image} target="_blank" rel="noopener noreferrer">
                  <img className={chapter.isLogo ? "chapter-visual pb-logo" : "chapter-visual"} src={chapter.image} alt={chapter.alt} />
                  View Full Resolution ↗
                </a>
              )}
              {ChapterMedia && <ChapterMedia chapter={chapter} />}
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
              {selected === chapters.length - 1 && credits}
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
