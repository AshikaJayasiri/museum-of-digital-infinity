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
      <p className="royal-eyebrow">THE CREATIVE JOURNEY</p>
      <h2>Project Documentation</h2>
      <div className="royal-document-grid">
        {documents[slug].map(([title, file]) => {
          const src = `/exhibitions/${slug}/${encodeURIComponent(file)}`;
          const pdf = file.toLowerCase().endsWith(".pdf");
          return (
            <article className="royal-document-card" key={file}>
              <h3>{title}</h3>
              {!pdf && (
                <a href={src} target="_blank" rel="noopener noreferrer">
                  <img src={src} alt={title} loading="lazy" />
                </a>
              )}
              <div className="royal-document-links">
                <a href={src} target="_blank" rel="noopener noreferrer">
                  {pdf ? "View Case Study ↗" : "View Full Resolution ↗"}
                </a>
                {pdf && <a href={src} download>Download PDF ↓</a>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
