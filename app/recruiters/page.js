
import {T as MuseumText} from "../LanguageSwitch";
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
          <Link href="/"><MuseumText>{"Museum"}</MuseumText></Link>
          <Link href="/about"><MuseumText>{"About"}</MuseumText></Link>
          <Link href="/exhibitions"><MuseumText>{"Exhibitions"}</MuseumText></Link>
          <Link href="/motion-gallery"><MuseumText>{"Motion Gallery"}</MuseumText></Link>
          <Link href="/digital-marketing"><MuseumText>{"Digital Marketing"}</MuseumText></Link>
          <Link href="/creative-studio"><MuseumText>{"Creative Studio"}</MuseumText></Link>
        </nav>
      </header>
      <section className="about-identity">
        <p className="about-eyebrow"><MuseumText>{"RECRUITER QUICK OVERVIEW"}</MuseumText></p>
        <h1><MuseumText>{"Ashika N. Jayasiri"}</MuseumText></h1>
        <h2><MuseumText>{"AI Creative Technologist"}</MuseumText></h2>
        <p className="about-location"><MuseumText>{"Dubai, United Arab Emirates"}</MuseumText></p>
        <p><MuseumText>{"My work brings together AI-assisted film production, brand identity, responsive web development and creative digital marketing strategies."}</MuseumText></p>
        <div className="about-actions">
          <a href="mailto:ashikanuwanthi.jayasiri@gmail.com"><MuseumText>{"Contact Me ↗"}</MuseumText></a>
          <a href="https://www.linkedin.com/in/ashika-jayasiri/" target="_blank" rel="noopener noreferrer"><MuseumText>{"LinkedIn ↗"}</MuseumText></a>
          <a href="https://github.com/AshikaJayasiri" target="_blank" rel="noopener noreferrer"><MuseumText>{"GitHub ↗"}</MuseumText></a>
          <a href="https://wa.me/971585691178" target="_blank" rel="noopener noreferrer"><MuseumText>{"WhatsApp · +971 58 569 1178 ↗"}</MuseumText></a>
          <a href="tel:+971501966441"><MuseumText>{"Call · +971 50 196 6441"}</MuseumText></a>
          <Link href="/exhibitions"><MuseumText>{"Explore Exhibitions →"}</MuseumText></Link>
          <Link href="/motion-gallery"><MuseumText>{"Watch Motion Gallery →"}</MuseumText></Link>
          <Link href="/digital-marketing"><MuseumText>{"Explore Marketing Campaigns →"}</MuseumText></Link>
        </div>
      </section>
      <section className="about-section">
        <h2><MuseumText>{"Selected Projects"}</MuseumText></h2>
        <div className="about-expertise">
          {selected.map(({ slug, label, summary }) => {
            const project = exhibitions.find(item => item.slug === slug);
            return (
              <article key={slug}>
                <span><MuseumText>{project.id}</MuseumText> · <MuseumText>{label}</MuseumText></span>
                <h3><Link href={`/exhibitions/${slug}`}><MuseumText>{project.title}</MuseumText> ↗</Link></h3>
                <p><MuseumText>{summary}</MuseumText></p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="about-section">
        <h2><MuseumText>{"Digital Marketing & Social Media Campaigns"}</MuseumText></h2>
          <p><MuseumText>{"Five independent concept campaigns exploring luxury real estate, fragrance, watches, photography and personal branding through AI-assisted creative production, social media copywriting, audience positioning and proposed content calendars."}</MuseumText></p>
          <div className="about-actions">
            <Link href="/digital-marketing"><MuseumText>{"View Campaign Collection →"}</MuseumText></Link>
          </div>
          <h2><MuseumText>{"Core Expertise"}</MuseumText></h2>
        <p><MuseumText>{expertise.map(item => item.title === "Marketing Automation"
          ? "Marketing Automation (exploring)" : item.title).join(" · ")}</MuseumText></p>
        <h2><MuseumText>{"Tools & Technologies"}</MuseumText></h2>
        <div className="about-tools">
          {tools.map(tool => <span key={tool}><MuseumText>{tool}</MuseumText></span>)}
        </div>
      </section>
    </main>
  );
}

