"use client";
import {T as MuseumText} from "../app/LanguageSwitch";


import ProjectDocumentation from "./ProjectDocumentation";

import WebsiteExperience from "./WebsiteExperience";
import { joyfulCottageChapters as chapters } from "../data/joyfulCottageChapters";
import "./JoyfulCottageExperience.css";

const assets = "/exhibitions/joyful-cottage";
const scenes = [
  { title: "Joyful Cottage", subtitle: "Enter the exhibition", image: "facade.webp" },
  { title: "Reception", subtitle: "A cake studio and a baking academy under one roof", image: "interior.webp" },
  { title: "Curator Welcome Film", image: "curator.webp", video: "Welcome to Joyfull cottage.mp4", controls: true },
  { title: "Grand Cake Gallery", subtitle: "Continue to the Digital Exhibition Hall", image: "grand-hall.webp" },
  { title: "Digital Exhibition Hall", image: "The Art of Cake Exhibition.webp" },
];

// Panel bounds as percentages of the uncropped hall image, left to right.
const panels = [
  [3.7, 19, 12.5, 51], [18.5, 27, 10.5, 40], [31.3, 18, 37.5, 53],
  [71.2, 27, 10.5, 40], [84, 19, 13, 51],
];

function HallPanels({ onSelect }) {
  return (
    <nav className="cake-panels" aria-label="Digital exhibition panels">
      <span aria-hidden="true">03</span>
      {chapters.map(({ id, title }, index) => {
        const [left, top, width, height] = panels[index];
        return (
          <button key={id} aria-label={`${id} — ${title}`}
            style={{ left: left + "%", top: top + "%", width: width + "%", height: height + "%" }}
            onClick={() => onSelect(index)} />
        );
      })}
    </nav>
  );
}

const studies = [
  ["1 Sunlit Rustic Cake Decorating Kitchen.webp", "Sunlight across the decorating table"],
  ["2 Joyful Family Baking Together.webp", "A family baking together"],
  ["3Warm Kitchen Baking Moment.webp", "A child watching a baker at the oven"],
  ["4 Piping a Rosette Border on Cake.webp", "Piping a buttercream rosette border"],
  ["5 Warm Bakery Scene with Floral Cake Topper.webp", "Adding flowers to a tiered cake"],
  ["6 Romantic Candlelit Wedding Cake.webp", "A wedding cake in candlelight"],
];

const plans = [
  ["Website Proposal.webp", "Original cake and course website proposal"],
  ["Website buildup RoadMap.webp", "Proposed website structure and development roadmap"],
];

function MediaGallery({ items, folder = "sence/", storyboard = false }) {
  return (
    <div className="cottage-gallery">
      {items.map(([file, label], index) => {
        const src = `${assets}/${folder}${file}`;
        return (
          <a key={file} href={src} target="_blank" rel="noopener noreferrer">
            <img src={src} alt="" />
            {storyboard && <strong>0<MuseumText>{index + 1}</MuseumText> · </strong>}
            <MuseumText>{label}</MuseumText> ↗
          </a>
        );
      })}
    </div>
  );
}

function ChapterMedia({ chapter }) {
  if (chapter.screenshots) {
    return (
      <section className="cottage-media">
        <MediaGallery items={chapter.screenshots} folder="" />
        <h3><MuseumText>{"Early planning documents"}</MuseumText></h3>
        <p><MuseumText>{"The review build uses editable WhatsApp enquiries. Payments, uploads and an admin dashboard were proposed only."}</MuseumText></p>
        <MediaGallery items={plans} />
      </section>
    );
  }

  if (!chapter.video) return null;
  return (
    <section className="cottage-media">
      <p><MuseumText>{"The film and six stills are AI-generated conceptual visualizations. They do not depict Chathuri’s actual cakes or clients."}</MuseumText></p>
      <video controls playsInline preload="metadata" aria-label="Joyful Cottage concept film"
        poster={`${assets}/sence/${studies[0][0]}`} src={`${assets}/${chapter.video}`} />
      <h3><MuseumText>{"Film storyboard"}</MuseumText></h3>
      <MediaGallery items={studies} storyboard />
    </section>
  );
}

export default function JoyfulCottageExperience({ project }) {
  return (
    <WebsiteExperience
      project={project} theme="cottage-theme" assets={assets} scenes={scenes}
      chapters={chapters} exhibitsTitle="Explore Joyful Cottage"
      HallPanels={HallPanels} ChapterMedia={ChapterMedia}
      details={<p className="cottage-status"><MuseumText>{project.discipline}</MuseumText> · <MuseumText>{project.status}</MuseumText></p>}
      credits={<>
          <p className="cottage-details"><MuseumText>{project.description}</MuseumText></p>
          <ProjectDocumentation slug="joyful-cottage" />
        </>}
    />
  );
}

