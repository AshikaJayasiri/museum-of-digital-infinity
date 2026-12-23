"use client";

import { useRef, useState } from "react";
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
            {category ?? "All Works"}
          </button>
        ))}
      </div>
      <section className="motion-grid" aria-label={filter ?? "All Works"}>
        {(filter ? [filter] : categories).flatMap(category =>
          motionProjects[category].map(({ title, file, description }) => (
            <article key={file}>
              <video
                src={`/advertisements/${encodeURIComponent(file)}#t=0.001`}
                controls
                playsInline
                preload="metadata"
                aria-label={title}
                onPlay={playOne}
              />
              <p>{category}</p>
              <h2>{title}</h2>
              <p className="project-description">{description}</p>
            </article>
          ))
        )}
      </section>
    </>
  );
}
