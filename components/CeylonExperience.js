"use client";
import {T as MuseumText} from "../app/LanguageSwitch";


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
        <p className="royal-eyebrow"><MuseumText>{"THE MUSEUM OF DIGITAL INFINITY"}</MuseumText></p>

        <h1><MuseumText>{"CEYLON — The Crown of Blue"}</MuseumText></h1>

        <p className="royal-tagline"><MuseumText>{"The Sri Lankan Gem Heritage"}</MuseumText></p>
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
            <button onClick={() => goToScene(1)}><MuseumText>{"Skip Intro"}</MuseumText></button>

            <button onClick={() => goToScene(1)}><MuseumText>{"Continue →"}</MuseumText></button>
          </>
        )}

        {isLastScene && (
          <button onClick={() => goToScene(0)}><MuseumText>{"Restart Journey"}</MuseumText></button>
        )}
      </div>

      {isLastScene && (
        <section className="royal-exhibits">

          <p className="royal-eyebrow"><MuseumText>{"ONE SOUL. DIFFERENT IDENTITIES."}</MuseumText></p>

          <h2><MuseumText>{"Explore the Sapphire Exhibits"}</MuseumText></h2>

          <p><MuseumText>{"Select a chapter to discover the creative journey."}</MuseumText></p>

          <div className="royal-exhibit-grid">
            {ceylonChapters.map((item, index) => (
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
                    selectedChapter === ceylonChapters.length - 1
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

                {chapter.id === "01" && (
                  <section className="ceylon-origin-heritage">

                    <h4><MuseumText>{"The Island of Gemstones"}</MuseumText></h4>
                    <p>
                      <em><MuseumText>{"Rathna-Dweepa — A Legacy Written in Stone"}</MuseumText></em>
                    </p>

                    <h4><MuseumText>{"The Geological Origins"}</MuseumText></h4>
                    <p><MuseumText>{"Situated in the Indian Ocean, south of India, Sri Lanka possesses an extraordinary geological heritage. Nearly 90% of the island is underlain by ancient Precambrian crystalline rocks, including the Highland, Vijayan and Wanni geological complexes."}</MuseumText></p>

                    <h4><MuseumText>{"From Ancient Rock to Precious Gem"}</MuseumText></h4>
                    <p><MuseumText>{"Natural weathering and erosion release gemstones from their original host rocks. Streams transport these minerals into valleys, where they accumulate in alluvial gravel deposits."}</MuseumText></p>
                    <p><MuseumText>{"Gemstones are also associated with certain crystalline rocks and pegmatites, revealing the geological diversity behind the island's mineral wealth."}</MuseumText></p>

                    <h4><MuseumText>{"Rathna-Dweepa — The Island of Gemstones"}</MuseumText></h4>
                    <p><MuseumText>{"Historically known as Rathna-Dweepa, meaning the Island of Gemstones, Sri Lanka has been celebrated for its precious stones for centuries. Ancient maritime records, including the first-century Periplus of the Erythraean Sea, provide context for the island's early trading heritage."}</MuseumText></p>

                    <h4><MuseumText>{"A Remarkable Mineral Heritage"}</MuseumText></h4>
                    <p><MuseumText>{"According to the National Gem and Jewellery Authority, approximately 75 gemstone varieties have been found or mined in Sri Lanka. The island's mineral heritage extends far beyond its celebrated blue sapphires."}</MuseumText></p>

                    <h4><MuseumText>{"Principal Gemstone Groups"}</MuseumText></h4>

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
                        <span key={gem}><MuseumText>{gem}</MuseumText></span>
                      ))}
                    </div>

                    <p>
                      <em><MuseumText>{"A heritage shaped by nature, preserved through generations, and celebrated across the world."}</MuseumText></em>
                    </p>


                    <section className="royal-design-gallery ceylon-origin-boards">

                      <h4><MuseumText>{"Geological Heritage of Sri Lanka"}</MuseumText></h4>

                      {[{"title": "Sri Lanka — Island of Gems", "image": "/exhibitions/blue-sapphire/origin/Sri-Lanka-Island-of-Gems.webp"}, {"title": "Sri Lanka's Gem-Bearing Geology", "image": "/exhibitions/blue-sapphire/origin/Sri%20Lanka%20Gem-Bearing%20Geology.webp"}, {"title": "Sri Lankan Gem Pit Cross-Section", "image": "/exhibitions/blue-sapphire/origin/Sri%20Lankan%20Gem%20Pit%20Cross-Section.webp"}].map(board => (
                        <figure className="royal-design-frame" key={board.image}>

                          <figcaption><MuseumText>{board.title}</MuseumText></figcaption>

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

                          <p><MuseumText>{"Click to view full-resolution image."}</MuseumText></p>

                        </figure>
                      ))}

                    </section>

                    <figure className="royal-design-frame">
                      <figcaption><MuseumText>{"Research & Source Acknowledgement"}</MuseumText></figcaption>

                      <p><MuseumText>{"Historical and geological information adapted from Gemstones Found in Sri Lanka, published by the National Gem and Jewellery Authority (NGJA), Sri Lanka."}</MuseumText></p>

                      <a
                        href="https://share.google/FLKY4FpIdnVCOXI90"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#D4B77C" }}
                      ><MuseumText>{"Read the Original Source — NGJA ↗"}</MuseumText></a>
                    </figure>

                  </section>
                )}



                {chapter.id === "04" && (
                  <section className="royal-design-gallery">
                    <h4><MuseumText>{"Royal Gemstone Heritage Collection"}</MuseumText></h4>

                    {ceylonLegacyBoards.map((board) => (
                      <figure
                        className="royal-design-frame"
                        key={board.image}
                      >
                        <figcaption><MuseumText>{board.title}</MuseumText></figcaption>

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

                        <p><MuseumText>{"Click to view full-resolution information board."}</MuseumText></p>

                        {board.title === "The Black Prince's Ruby" && (
                          <p><MuseumText>{"Comparative heritage exhibit. Ceylon origin is not confirmed."}</MuseumText></p>
                        )}
                      </figure>
                    ))}

                    <p className="ceylon-disclaimer"><MuseumText>{"AI-enhanced visual interpretations for educational and creative portfolio purposes. Historical attributions and reported valuations require independent verification."}</MuseumText></p>
                  </section>
                )}

                {chapter.gallery && (
                  <section className="royal-design-gallery">
                    <figure className="royal-design-frame">
                      <figcaption>
                        <MuseumText>{chapter.gallery.title}</MuseumText>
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

                      <small><MuseumText>{"Click to explore full-resolution image"}</MuseumText></small>

                      <p><MuseumText>{chapter.gallery.description}</MuseumText></p>
                    </figure>
                  </section>
                )}


                {selectedChapter === 2 && (
                  <section className="royal-design-gallery ceylon-treasury-collection">

                    <h4><MuseumText>{"Gemstones of Sri Lanka"}</MuseumText></h4>

                    {["Corundum", "Beryl", "Chrysoberyl", "Spinel-Family", "Spinel-Colour-Varieties", "Garnet", "Tourmaline", "Topaz", "Zircon", "Quartz"].map(name => (
                      <figure
                        className="royal-design-frame"
                        key={name}
                      >
                        <figcaption>
                          <MuseumText>{name.replaceAll("-", " ")}</MuseumText>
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

                        <p><MuseumText>{"Click to view full-resolution image."}</MuseumText></p>
                      </figure>
                    ))}

                  </section>
                )}


                {selectedChapter === 1 && (
                  <section className="royal-design-gallery ceylon-mine-photographs">

                    <h4><MuseumText>{"Gem Mining in Sri Lanka"}</MuseumText></h4>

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

                        <p><MuseumText>{"Click to view full-resolution image."}</MuseumText></p>

                      </figure>
                    ))}

                  </section>
                )}


                {selectedChapter === 4 && (
                  <section className="royal-design-gallery ceylon-lapidary-gallery">

                    <h4><MuseumText>{"The Art of Gem Cutting & Polishing"}</MuseumText></h4>

                    <p><MuseumText>{"Lapidary craftsmanship transforms rough gemstones through careful cutting, shaping, faceting and polishing. These processes reveal the natural beauty, colour and brilliance of each gemstone."}</MuseumText></p>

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

                        <p><MuseumText>{"Click to view full-resolution image."}</MuseumText></p>

                      </figure>
                    ))}

                  </section>
                )}


                {selectedChapter === 5 && (
                  <section className="royal-design-gallery ceylon-product-design">

                    <h4><MuseumText>{"Product Design & Development"}</MuseumText></h4>

                    <p><MuseumText>{"An AI-assisted luxury jewellery concept inspired by the beauty of Ceylon blue sapphires. The creative development explores product identity, visual consistency, gemstone colour, material appearance and luxury presentation for cinematic advertising."}</MuseumText></p>

                    {[{"title": "Royal Blue Sapphire — Master Collection", "image": "/exhibitions/blue-sapphire/creative-studio/products/JEWELLERY_01_MASTER_COLLECTION.webp"}, {"title": "Sapphire Necklace — Product Design", "image": "/exhibitions/blue-sapphire/creative-studio/products/NECKLACE_01_MASTER.webp"}, {"title": "Sapphire Earrings — Product Design", "image": "/exhibitions/blue-sapphire/creative-studio/products/EARRINGS_01_MASTER.webp"}, {"title": "Royal Blue Sapphire — Luxury Product Presentation", "image": "/exhibitions/blue-sapphire/creative-studio/products/Royal%20Blue%20Sapphire%20Jewelry%20on%20Velvet.webp"}].map(board => (
                      <figure className="royal-design-frame" key={board.image}>

                        <figcaption><MuseumText>{board.title}</MuseumText></figcaption>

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

                        <p><MuseumText>{"Click to view full-resolution image."}</MuseumText></p>

                      </figure>
                    ))}

                  </section>
                )}


                {selectedChapter === 5 && (
                  <section className="royal-design-gallery ceylon-character-development">

                    <h4><MuseumText>{"Character & Creature Development"}</MuseumText></h4>

                    <p><MuseumText>{"Three distinctive characters form the visual foundation of the cinematic campaign: an elegant female model, a sapphire-blue python and an ivory-white python. AI-assisted master character sheets establish their visual identities and support consistency throughout the production."}</MuseumText></p>

                    {[{"title": "Female Model — Master Character Sheet", "image": "/exhibitions/blue-sapphire/creative-studio/characters/Master%20character%20sheet%20in%20silver-blue%20gown.webp"}, {"title": "Blue Python — Master Character Sheet", "image": "/exhibitions/blue-sapphire/creative-studio/characters/Blue%20Python%20Master%20Character%20Sheet.webp"}, {"title": "Ivory White Python — Master Character Sheet", "image": "/exhibitions/blue-sapphire/creative-studio/characters/Ivory%20White%20Python%20Character%20Sheet.webp"}].map(board => (
                      <figure className="royal-design-frame" key={board.image}>

                        <figcaption><MuseumText>{board.title}</MuseumText></figcaption>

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

                        <p><MuseumText>{"Click to view full-resolution image."}</MuseumText></p>

                      </figure>
                    ))}

                  </section>
                )}

                <h4><MuseumText>{"Skills Demonstrated"}</MuseumText></h4>

                <div className="chapter-skills">
                  {chapter.skills.map(skill => (
                    <span key={skill}><MuseumText>{skill}</MuseumText></span>
                  ))}
                </div>

                {chapter.video && (
                  <section className="royal-design-gallery">
                    <figure className="royal-design-frame">
                      <figcaption><MuseumText>{"CEYLON — The Crown of Blue"}</MuseumText></figcaption>

                      <video
                        key={chapter.video}
                        className="chapter-visual"
                        src={chapter.video}
                        controls
                        playsInline
                        preload="metadata"
                      />

                      <small><MuseumText>{"Luxury Advertising · AI Cinematography"}</MuseumText></small>
                    </figure>
                  </section>
                )}

                <p className="ceylon-disclaimer"><MuseumText>{"AI-assisted conceptual exhibition. Museum environments and displays are digital interpretations."}</MuseumText></p>
              </div>
            </div>
          )}
        </section>
      )}

      <footer className="royal-footer">
        <p><MuseumText>{"ASHIKA · DIGITAL SOUL"}</MuseumText></p>
        <p><MuseumText>{"Beyond Time. Beyond Limits."}</MuseumText></p>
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

