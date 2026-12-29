"use client";
import {T as MuseumText} from "../app/LanguageSwitch";


import { useRef, useState } from "react";
import CampaignVideo from "./CampaignVideo";
import { motionProjects } from "../data/motionProjects";

const categories = Object.keys(motionProjects);

export default function MotionGallery() {
  const [filter, setFilter] = useState(null);
  const playing = useRef(null);

  function playOne(event) {
    if (playing.current !== event.currentTarget) playing.current?.pause();
    playing.current = event.currentTarget;
  }

  return (
    <>
      <div className="gallery-filters" role="group" aria-label="Filter motion projects">
        {[null, ...categories].map(category => (
          <button
            key={category ?? "all"}
            type="button"
            className={filter === category ? "filter-button active" : "filter-button"}
            aria-pressed={filter === category}
            onClick={() => {
              if (category === filter) return;
              playing.current?.pause();
              setFilter(category);
            }}
          >
            <MuseumText>{category ?? "All Works"}</MuseumText>
          </button>
        ))}
      </div>
      <section className="motion-grid" aria-label={filter ?? "All Works"}>
        {(filter ? [filter] : categories).flatMap(category =>
          motionProjects[category].map(({ title, file, tagline, description }) => (
            <article key={file}>
              <CampaignVideo
                title={title}
                file={file}
                onPlay={playOne}
              />
              <p><MuseumText>{category}</MuseumText></p>
              <h2><MuseumText>{title}</MuseumText></h2>
              <p style={{
                color: "#c5a059",
                fontStyle: "italic",
                lineHeight: 1.5,
                marginBottom: "10px"
              }}><MuseumText>{tagline}</MuseumText></p>
              <p className="project-description"><MuseumText>{description}</MuseumText></p>
            </article>
          ))
        )}
      </section>
    </>
  );
}

