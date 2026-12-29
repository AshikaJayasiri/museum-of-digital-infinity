"use client";
import {T as MuseumText} from "../app/LanguageSwitch";


import WebsiteExperience from "./WebsiteExperience";
import { proBrandzChapters as chapters } from "../data/proBrandzChapters";
import "./ProBrandzExperience.css";

const assets = "/exhibitions/probrandz-photography";
const scenes = [
  { title: "Exhibition Entrance", image: "facade.webp" },
  { title: "Reception", image: "interior.jpeg" },
  { title: "Curator Welcome", image: "curator.webp", video: "welcome.mp4", controls: true },
  { title: "Grand Exhibition Hall", image: "grand-hall.webp" },
];


export function ProBrandzCredits({ liveUrl }) {
  return (
    <div className="pb-credits">
      <p><strong><MuseumText>{"Website Design & Development:"}</MuseumText></strong><MuseumText>{" Ashika N. Jayasiri"}</MuseumText></p>
      <p><strong><MuseumText>{"Photography:"}</MuseumText></strong><MuseumText>{" Amila Basura / ProBrandz Photography"}</MuseumText></p>
      <p><MuseumText>{"The Studio is in the development preview only. The QR code and link open the published website."}</MuseumText></p>
      <a className="pb-website" href={liveUrl} target="_blank" rel="noopener noreferrer">
        <img src={`${assets}/website-qr.svg`} width="148" height="148" alt="Scan to visit ProBrandz Photography" />
        <span className="hall-link"><MuseumText>{"Published Website ↗"}</MuseumText></span>
      </a>
    </div>
  );
}

function ProBrandzChapterMedia({ chapter }) {
  if (!chapter.pdf) return null;
  return (
    <div className="pb-document-actions">
      <a href={chapter.pdf} target="_blank" rel="noopener noreferrer"><MuseumText>{"View Case Study PDF ↗"}</MuseumText></a>
      <a href={chapter.pdf} download="ProBrandz-Case-Study.pdf"><MuseumText>{"Download PDF ↓"}</MuseumText></a>
    </div>
  );
}

export default function ProBrandzExperience({ project }) {
  return (
    <WebsiteExperience
      project={project} assets={assets} scenes={scenes} chapters={chapters}
      theme="probrandz-theme" exhibitsTitle="Explore the ProBrandz Exhibits"
      ChapterMedia={ProBrandzChapterMedia}
      credits={<ProBrandzCredits liveUrl={project.liveUrl} />}
    />
  );
}

