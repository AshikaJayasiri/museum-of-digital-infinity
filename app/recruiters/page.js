import Link from "next/link";
import { expertise, tools } from "../../data/profile";
import { exhibitions } from "../../data/exhibitions";
import "../about/about.css";
import "./recruiters.css";

export const metadata = {
  title: "Recruiter Quick Overview | Ashika N. Jayasiri",
};

const selected = [
  {
    slug: "probrandz-photography",
    label: "Client Review",
    summary: "The development preview adds The Studio alongside five photography specialities. The published site does not yet include The Studio.",
  },
  {
    slug: "nefertiti-royale",
    label: "Independent portfolio project",
    summary: "An Egyptian-inspired fragrance experience combining AI-assisted cinematography, brand storytelling and an online storefront.",
  },
  {
    slug: "joyful-cottage",
    label: "Client review",
    summary: "Designed and developed a responsive website for cake orders and baking classes, with form validation and WhatsApp enquiry drafts.",
  },
];

export default function RecruiterOverview() {
  return (
    <main className="about-museum recruiter-page">
      <header className="about-header">
        <Link href="/">
          <img src="/images/museum-logo.png" alt="Museum of Digital Infinity" />
        </Link>
        <nav aria-label="Portfolio">
          <Link href="/">Museum</Link>
          <Link href="/about">About</Link>
          <Link href="/exhibitions">Exhibitions</Link>
          <Link href="/motion-gallery">Motion Gallery</Link>
          <Link href="/digital-marketing">Digital Marketing</Link>
          <Link href="/creative-studio">Creative Studio</Link>
        </nav>
      </header>
      <section className="about-identity">
        <p className="about-eyebrow">RECRUITER QUICK OVERVIEW</p>
        <h1>Ashika N. Jayasiri</h1>
        <h2>AI Creative Technologist</h2>
        <p className="about-location">Dubai, United Arab Emirates</p>
        <p>My work brings together AI-assisted film production, brand identity, responsive web development and creative digital marketing strategies.</p>
        <div className="about-actions">
          <a href="mailto:ashikanuwanthi.jayasiri@gmail.com">Contact Me ↗</a>
          <a href="https://www.linkedin.com/in/ashika-jayasiri/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/AshikaJayasiri" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="https://wa.me/971585691178" target="_blank" rel="noopener noreferrer">WhatsApp · +971 58 569 1178 ↗</a>
          <a href="tel:+971501966441">Call · +971 50 196 6441</a>
          <Link href="/exhibitions">Explore Exhibitions →</Link>
          <Link href="/motion-gallery">Watch Motion Gallery →</Link>
          <Link href="/digital-marketing">Explore Marketing Campaigns →</Link>
        </div>
      </section>
      <section className="about-section">
        <h2>Selected Projects</h2>
        <div className="about-expertise">
          {selected.map(({ slug, label, summary }) => {
            const project = exhibitions.find(item => item.slug === slug);
            return (
              <article key={slug}>
                <span>{project.id} · {label}</span>
                <h3><Link href={`/exhibitions/${slug}`}>{project.title} ↗</Link></h3>
                <p>{summary}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="about-section">
        <h2>Digital Marketing &amp; Social Media Campaigns</h2>
          <p>
            Five independent concept campaigns exploring luxury real estate,
            fragrance, watches, photography and personal branding through
            AI-assisted creative production, social media copywriting,
            audience positioning and proposed content calendars.
          </p>
          <div className="about-actions">
            <Link href="/digital-marketing">View Campaign Collection →</Link>
          </div>
          <h2>Core Expertise</h2>
        <p>{expertise.map(item => item.title === "Marketing Automation"
          ? "Marketing Automation (exploring)" : item.title).join(" · ")}</p>
        <h2>Tools &amp; Technologies</h2>
        <div className="about-tools">
          {tools.map(tool => <span key={tool}>{tool}</span>)}
        </div>
      </section>
    </main>
  );
}
