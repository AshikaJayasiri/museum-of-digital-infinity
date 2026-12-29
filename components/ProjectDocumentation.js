
import {T as MuseumText} from "../app/LanguageSwitch";
import "./ProjectDocumentation.css";

const documents = {
  "glamour-dubai": [
    [
      "Project Plan",
      "Project Plan.webp"
    ],
    [
      "Project Roadmap",
      "Road Map.webp"
    ]
  ],
  "joyful-cottage": [
    [
      "Professional Case Study",
      "case-study.pdf"
    ]
  ],
  "nefertiti-royale": [
    [
      "Professional Case Study",
      "Nefertiti Royale — Professional Case Study.pdf"
    ],
    [
      "Project Plan",
      "Project Plan.jpeg"
    ],
    [
      "Project Roadmap",
      "Project Road map.webp"
    ]
  ]
};

export default function ProjectDocumentation({ slug }) {
  return (
    <section className="royal-documentation">
      <p className="royal-eyebrow"><MuseumText>{"THE CREATIVE JOURNEY"}</MuseumText></p>
      <h2><MuseumText>{"Project Documentation"}</MuseumText></h2>
      <div className="royal-document-grid">
        {documents[slug].map(([title, file]) => {
          const src = `/exhibitions/${slug}/${encodeURIComponent(file)}`;
          const pdf = file.toLowerCase().endsWith(".pdf");
          return (
            <article className="royal-document-card" key={file}>
              <h3><MuseumText>{title}</MuseumText></h3>
              {!pdf && (
                <a href={src} target="_blank" rel="noopener noreferrer">
                  <img src={src} alt={title} loading="lazy" />
                </a>
              )}
              <div className="royal-document-links">
                <a href={src} target="_blank" rel="noopener noreferrer">
                  <MuseumText>{pdf ? "View Case Study ↗" : "View Full Resolution ↗"}</MuseumText>
                </a>
                {pdf && <a href={src} download><MuseumText>{"Download PDF ↓"}</MuseumText></a>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

