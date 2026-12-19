"use client";

import { useState, useRef } from "react";
import { ceylonChapters } from "../data/ceylonChapters";
import "./NefertitiExperience.css";
import "./CeylonExperience.css";

const basePath = "/exhibitions/blue-sapphire";

const scenes = [
  {
    title: "The Sapphire Entrance",
    subtitle: "Enter a World of Extraordinary Heritage",
    image: `${basePath}/scenes/entrance.webp`,
    video: `${basePath}/videos/entrance.mp4`
  },
  {
    title: "The Sapphire Grand Hall",
    subtitle: "Seven Chapters. Seven Experiences. One Heritage.",
    image: `${basePath}/scenes/grand-hall.webp`,
    video: `${basePath}/videos/grand-hall-welcome.mp4`
  }
];

export default function CeylonExperience({ onSelectChapter }) {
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
    ? ceylonChapters[selectedChapter]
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
    <section className={`royal-experience ceylon-theme ${
      selectedChapter !== null ? "chapter-open" : ""
    }`}>

      <div className="royal-heading">
        <p className="royal-eyebrow">
          THE MUSEUM OF DIGITAL INFINITY
        </p>

        <h1>CEYLON — The Crown of Blue</h1>

        <p className="royal-tagline">
          The Sri Lankan Gem Heritage
        </p>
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
            onEnded={() => goToScene(1)}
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
            {soundEnabled ? "Sound On" : "Enable Sound"}
          </button>
        )}

        {scene.video && playbackBlocked && !failedVideo && (
          <button
            type="button"
            className="royal-play-button"
            onClick={playVideo}
          >
            ▶ Play Scene
          </button>
        )}

        <div className="royal-screen-overlay">
          <span>
            SCENE {String(activeScene + 1).padStart(2, "0")}
            {" / "}
            {String(scenes.length).padStart(2, "0")}
          </span>

          <h2>{scene.title}</h2>
          <p>{scene.subtitle}</p>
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
        >
          ← Previous
        </button>

        <button
          type="button"
          onClick={() => goToScene(activeScene)}
        >
          ↻ Replay
        </button>

        {!isLastScene && (
          <>
            <button onClick={() => goToScene(1)}>
              Skip Intro
            </button>

            <button onClick={() => goToScene(1)}>
              Continue →
            </button>
          </>
        )}

        {isLastScene && (
          <button onClick={() => goToScene(0)}>
            Restart Journey
          </button>
        )}
      </div>

      {isLastScene && (
        <section className="royal-exhibits">

          <p className="royal-eyebrow">
            ONE SOUL. DIFFERENT IDENTITIES.
          </p>

          <h2>Explore the Sapphire Exhibits</h2>

          <p>
            Select a chapter to discover the creative journey.
          </p>

          <div className="royal-exhibit-grid">
            {ceylonChapters.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="royal-exhibit-card"
                onClick={() => selectChapter(index)}
              >
                <span>{item.id}</span>
                <h3>{item.title}</h3>
                <small>Explore Chapter →</small>
              </button>
            ))}
          </div>

          {chapter && (
            <div className="royal-chapter-preview">

              <nav className="chapter-navigation">
                <button onClick={backToExhibits}>
                  ← Back to Exhibits
                </button>

                <button
                  disabled={selectedChapter === 0}
                  onClick={() =>
                    selectChapter(selectedChapter - 1)
                  }
                >
                  ← Previous
                </button>

                <button
                  disabled={
                    selectedChapter === ceylonChapters.length - 1
                  }
                  onClick={() =>
                    selectChapter(selectedChapter + 1)
                  }
                >
                  Next Chapter →
                </button>
              </nav>

              <h3>{chapter.title}</h3>

              <p className="chapter-subtitle">
                {chapter.subtitle}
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
                <h4>Project Overview</h4>
                <p>{chapter.description}</p>

                {chapter.id === "01" && (
                  <section className="ceylon-origin-heritage">

                    <h4>The Island of Gemstones</h4>
                    <p>
                      <em>Rathna-Dweepa — A Legacy Written in Stone</em>
                    </p>

                    <h4>The Geological Origins</h4>
                    <p>
                      Situated in the Indian Ocean, south of India,
                      Sri Lanka possesses an extraordinary geological
                      heritage. Nearly 90% of the island is underlain
                      by ancient Precambrian crystalline rocks,
                      including the Highland, Vijayan and Wanni
                      geological complexes.
                    </p>

                    <h4>From Ancient Rock to Precious Gem</h4>
                    <p>
                      Natural weathering and erosion release gemstones
                      from their original host rocks. Streams transport
                      these minerals into valleys, where they accumulate
                      in alluvial gravel deposits.
                    </p>
                    <p>
                      Gemstones are also associated with certain
                      crystalline rocks and pegmatites, revealing
                      the geological diversity behind the island's
                      mineral wealth.
                    </p>

                    <h4>Rathna-Dweepa — The Island of Gemstones</h4>
                    <p>
                      Historically known as Rathna-Dweepa, meaning
                      the Island of Gemstones, Sri Lanka has been
                      celebrated for its precious stones for centuries.
                      Ancient maritime records, including the
                      first-century Periplus of the Erythraean Sea,
                      provide context for the island's early trading
                      heritage.
                    </p>

                    <h4>A Remarkable Mineral Heritage</h4>
                    <p>
                      According to the National Gem and Jewellery
                      Authority, approximately 75 gemstone varieties
                      have been found or mined in Sri Lanka.
                      The island's mineral heritage extends far
                      beyond its celebrated blue sapphires.
                    </p>

                    <h4>Principal Gemstone Groups</h4>

                    <div className="chapter-skills">
                      {[
                        "Corundum",
                        "Beryl",
                        "Chrysoberyl",
                        "Zircon",
                        "Spinel",
                        "Quartz",
                        "Garnet",
                        "Topaz",
                        "Tourmaline",
                        "Feldspar"
                      ].map(gem => (
                        <span key={gem}>{gem}</span>
                      ))}
                    </div>

                    <p>
                      <em>
                        A heritage shaped by nature, preserved
                        through generations, and celebrated
                        across the world.
                      </em>
                    </p>


                    <section className="royal-design-gallery ceylon-origin-boards">

                      <h4>Geological Heritage of Sri Lanka</h4>

                      {[{"title": "Sri Lanka — Island of Gems", "image": "/exhibitions/blue-sapphire/origin/Sri-Lanka-Island-of-Gems.webp"}, {"title": "Sri Lanka's Gem-Bearing Geology", "image": "/exhibitions/blue-sapphire/origin/Sri%20Lanka%20Gem-Bearing%20Geology.webp"}, {"title": "Sri Lankan Gem Pit Cross-Section", "image": "/exhibitions/blue-sapphire/origin/Sri%20Lankan%20Gem%20Pit%20Cross-Section.webp"}].map(board => (
                        <figure className="royal-design-frame" key={board.image}>

                          <figcaption>{board.title}</figcaption>

                          <a
                            href={board.image}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <img
                              src={board.image}
                              alt={board.title}
                              loading="lazy"
                            />
                          </a>

                          <p>Click to view full-resolution image.</p>

                        </figure>
                      ))}

                    </section>

                    <figure className="royal-design-frame">
                      <figcaption>
                        Research &amp; Source Acknowledgement
                      </figcaption>

                      <p>
                        Historical and geological information
                        adapted from Gemstones Found in Sri Lanka,
                        published by the National Gem and Jewellery
                        Authority (NGJA), Sri Lanka.
                      </p>

                      <a
                        href="https://share.google/FLKY4FpIdnVCOXI90"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#D4B77C" }}
                      >
                        Read the Original Source — NGJA ↗
                      </a>
                    </figure>

                  </section>
                )}



                {chapter.id === "04" && (
                  <section className="royal-design-gallery">
                    <h4>Royal Gemstone Heritage Collection</h4>

                    {ceylonLegacyBoards.map((board) => (
                      <figure
                        className="royal-design-frame"
                        key={board.image}
                      >
                        <figcaption>{board.title}</figcaption>

                        <a
                          href={encodeURI(board.image)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src={encodeURI(board.image)}
                            alt={board.title}
                            loading="lazy"
                          />
                        </a>

                        <p>Click to view full-resolution information board.</p>

                        {board.title === "The Black Prince's Ruby" && (
                          <p>
                            Comparative heritage exhibit.
                            Ceylon origin is not confirmed.
                          </p>
                        )}
                      </figure>
                    ))}

                    <p className="ceylon-disclaimer">
                      AI-enhanced visual interpretations for educational
                      and creative portfolio purposes. Historical
                      attributions and reported valuations require
                      independent verification.
                    </p>
                  </section>
                )}

                {chapter.gallery && (
                  <section className="royal-design-gallery">
                    <figure className="royal-design-frame">
                      <figcaption>
                        {chapter.gallery.title}
                      </figcaption>

                      <a
                        href={chapter.gallery.image}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src={chapter.gallery.image}
                          alt={chapter.gallery.title}
                          loading="lazy"
                        />
                      </a>

                      <small>
                        Click to explore full-resolution image
                      </small>

                      <p>{chapter.gallery.description}</p>
                    </figure>
                  </section>
                )}


                {selectedChapter === 2 && (
                  <section className="royal-design-gallery ceylon-treasury-collection">

                    <h4>Gemstones of Sri Lanka</h4>

                    {["Corundum", "Beryl", "Chrysoberyl", "Spinel-Family", "Spinel-Colour-Varieties", "Garnet", "Tourmaline", "Topaz", "Zircon", "Quartz"].map(name => (
                      <figure
                        className="royal-design-frame"
                        key={name}
                      >
                        <figcaption>
                          {name.replaceAll("-", " ")}
                        </figcaption>

                        <a
                          href={`/exhibitions/blue-sapphire/treasury/${name}.webp`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src={`/exhibitions/blue-sapphire/treasury/${name}.webp`}
                            alt={name.replaceAll("-", " ")}
                            loading="lazy"
                          />
                        </a>

                        <p>Click to view full-resolution image.</p>
                      </figure>
                    ))}

                  </section>
                )}


                {selectedChapter === 1 && (
                  <section className="royal-design-gallery ceylon-mine-photographs">

                    <h4>Gem Mining in Sri Lanka</h4>

                    {[1, 2, 3].map(number => (
                      <figure className="royal-design-frame" key={number}>



                        <a
                          href={`/exhibitions/blue-sapphire/Mine/Mine%20${number}.webp`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src={`/exhibitions/blue-sapphire/Mine/Mine%20${number}.webp`}
                            alt={`Sri Lankan gem mining image ${number}`}
                            loading="lazy"
                          />
                        </a>

                        <p>Click to view full-resolution image.</p>

                      </figure>
                    ))}

                  </section>
                )}


                {selectedChapter === 4 && (
                  <section className="royal-design-gallery ceylon-lapidary-gallery">

                    <h4>The Art of Gem Cutting &amp; Polishing</h4>

                    <p>
                      Lapidary craftsmanship transforms rough gemstones
                      through careful cutting, shaping, faceting and
                      polishing. These processes reveal the natural
                      beauty, colour and brilliance of each gemstone.
                    </p>

                    {[1, 2, 3, 4, 5, 6, 7].map(number => (
                      <figure className="royal-design-frame" key={number}>



                        <a
                          href={`/exhibitions/blue-sapphire/art-of-creation/lapidary%20${number}.webp`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src={`/exhibitions/blue-sapphire/art-of-creation/lapidary%20${number}.webp`}
                            alt={`Lapidary craftsmanship board ${number}`}
                            loading="lazy"
                          />
                        </a>

                        <p>Click to view full-resolution image.</p>

                      </figure>
                    ))}

                  </section>
                )}


                {selectedChapter === 5 && (
                  <section className="royal-design-gallery ceylon-product-design">

                    <h4>Product Design &amp; Development</h4>

                    <p>
                      An AI-assisted luxury jewellery concept inspired
                      by the beauty of Ceylon blue sapphires.
                      The creative development explores product
                      identity, visual consistency, gemstone colour,
                      material appearance and luxury presentation
                      for cinematic advertising.
                    </p>

                    {[{"title": "Royal Blue Sapphire — Master Collection", "image": "/exhibitions/blue-sapphire/creative-studio/products/JEWELLERY_01_MASTER_COLLECTION.webp"}, {"title": "Sapphire Necklace — Product Design", "image": "/exhibitions/blue-sapphire/creative-studio/products/NECKLACE_01_MASTER.webp"}, {"title": "Sapphire Earrings — Product Design", "image": "/exhibitions/blue-sapphire/creative-studio/products/EARRINGS_01_MASTER.webp"}, {"title": "Royal Blue Sapphire — Luxury Product Presentation", "image": "/exhibitions/blue-sapphire/creative-studio/products/Royal%20Blue%20Sapphire%20Jewelry%20on%20Velvet.webp"}].map(board => (
                      <figure className="royal-design-frame" key={board.image}>

                        <figcaption>{board.title}</figcaption>

                        <a
                          href={board.image}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src={board.image}
                            alt={board.title}
                            loading="lazy"
                          />
                        </a>

                        <p>Click to view full-resolution image.</p>

                      </figure>
                    ))}

                  </section>
                )}


                {selectedChapter === 5 && (
                  <section className="royal-design-gallery ceylon-character-development">

                    <h4>Character &amp; Creature Development</h4>

                    <p>
                      Three distinctive characters form the visual
                      foundation of the cinematic campaign: an elegant
                      female model, a sapphire-blue python and an
                      ivory-white python. AI-assisted master character
                      sheets establish their visual identities and
                      support consistency throughout the production.
                    </p>

                    {[{"title": "Female Model — Master Character Sheet", "image": "/exhibitions/blue-sapphire/creative-studio/characters/Master%20character%20sheet%20in%20silver-blue%20gown.webp"}, {"title": "Blue Python — Master Character Sheet", "image": "/exhibitions/blue-sapphire/creative-studio/characters/Blue%20Python%20Master%20Character%20Sheet.webp"}, {"title": "Ivory White Python — Master Character Sheet", "image": "/exhibitions/blue-sapphire/creative-studio/characters/Ivory%20White%20Python%20Character%20Sheet.webp"}].map(board => (
                      <figure className="royal-design-frame" key={board.image}>

                        <figcaption>{board.title}</figcaption>

                        <a
                          href={board.image}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src={board.image}
                            alt={board.title}
                            loading="lazy"
                          />
                        </a>

                        <p>Click to view full-resolution image.</p>

                      </figure>
                    ))}

                  </section>
                )}

                <h4>Skills Demonstrated</h4>

                <div className="chapter-skills">
                  {chapter.skills.map(skill => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                {chapter.video && (
                  <section className="royal-design-gallery">
                    <figure className="royal-design-frame">
                      <figcaption>
                        CEYLON — The Crown of Blue
                      </figcaption>

                      <video
                        key={chapter.video}
                        className="chapter-visual"
                        src={chapter.video}
                        controls
                        playsInline
                        preload="metadata"
                      />

                      <small>
                        Luxury Advertising · AI Cinematography
                      </small>
                    </figure>
                  </section>
                )}

                <p className="ceylon-disclaimer">
                  AI-assisted conceptual exhibition.
                  Museum environments and displays are
                  digital interpretations.
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      <footer className="royal-footer">
        <p>ASHIKA · DIGITAL SOUL</p>
        <p>Beyond Time. Beyond Limits.</p>
      </footer>
    </section>
  );
}

const ceylonLegacyBoards = [
  {
    "title": "Princess Eugenie's Ring",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Princess Eugenie's Padparadscha sapphire ring.webp"
  },
  {
    "title": "Princess Diana's Sapphire & Pearl Choker",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Princess Diana’s Sapphire Pearl Choker.webp"
  },
  {
    "title": "Queen Elizabeth II's Sri Lankan Brooch",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Queen Elizabeth II’s Ceylon Sapphire Brooch.webp"
  },
  {
    "title": "Prince Albert's Sapphire Brooch",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Ceylon Sapphire Heritage Board.webp"
  },
  {
    "title": "The Blue Belle of Asia",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/The Blue Belle of Asia Sapphire.webp"
  },
  {
    "title": "Logan Sapphire",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Logan Sapphire_ Royal Blue Archive.webp"
  },
  {
    "title": "Star of India",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Star of India sapphire display board.webp"
  },
  {
    "title": "Star of Bombay",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Star of Bombay Ceylon Sapphire Archive.webp"
  },
  {
    "title": "Star of Adam",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Star of Adam Sapphire Archive Board.webp"
  },
  {
    "title": "Blue Giant of the Orient",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Blue Giant of the Orient.webp"
  },
  {
    "title": "St Edward's Sapphire",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Ceylon Sapphire Historical Evidence Board.webp"
  },
  {
    "title": "The Black Prince's Ruby",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Ceylon Heritage_ The Black Prince’s Ruby.webp"
  },
  {
    "title": "Princess Diana's Sapphire Engagement Ring",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Royal Ceylon Sapphire Engagement Ring.webp"
  },
  {
    "title": "Elizabeth Taylor's Blue Trombino Ring",
    "image": "/exhibitions/blue-sapphire/global-legacy/jewellery/Elizabeth Taylor_ Blue Trombino Ring History.webp"
  }
];
