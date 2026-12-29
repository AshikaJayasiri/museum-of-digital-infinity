
import {T as MuseumText} from "../LanguageSwitch";
import { expertise, tools } from "../../data/profile";
import Link from "next/link";
import "./about.css";

export const metadata = {
  title: "About Ashika N. Jayasiri | Museum of Digital Infinity",
  description: "Meet the creator behind the Museum of Digital Infinity.",
};

export default function AboutPage() {
  return (
    <main className="about-museum">
      <header className="about-header">
        <Link href="/">
          <img
            src="/images/museum-logo.png"
            alt="Museum of Digital Infinity"
          />
        </Link>
        <nav aria-label="About page navigation">
          <Link href="/"><MuseumText>{"Museum"}</MuseumText></Link>
          <Link href="/exhibitions"><MuseumText>{"Exhibitions"}</MuseumText></Link>
          <Link href="/creative-studio"><MuseumText>{"Creative Studio"}</MuseumText></Link>
          <a href="mailto:ashikanuwanthi.jayasiri@gmail.com"><MuseumText>{"Contact"}</MuseumText></a>
        </nav>
      </header>

      <section className="about-hero">
        <div className="about-portrait">
          <img
            src="/profile/ashika-jayasiri.jpg"
            alt="Ashika N. Jayasiri"
          />
        </div>

        <div className="about-identity">
          <p className="about-eyebrow"><MuseumText>{"THE CREATOR BEHIND THE MUSEUM"}</MuseumText></p>

          <h1><MuseumText>{"Ashika N. Jayasiri"}</MuseumText></h1>
          <h2><MuseumText>{"AI Creative Technologist"}</MuseumText></h2>

          <p className="about-location"><MuseumText>{"Based in Dubai, United Arab Emirates"}</MuseumText></p>

          <p><MuseumText>{"I bring creativity, technology and human imagination together to create meaningful digital experiences."}</MuseumText></p>

          <p><MuseumText>{"My work explores artificial intelligence, cinematic storytelling, brand identity, web design and digital marketing."}</MuseumText></p>

          <p><MuseumText>{"With a background in sales and a passion for continuous learning, I am developing digital solutions that connect businesses, technology and people."}</MuseumText></p>

          <div className="about-actions">
            <Link href="/recruiters"><MuseumText>{"Recruiter Quick Overview"}</MuseumText></Link>
            <Link href="/exhibitions"><MuseumText>{"Explore My Work"}</MuseumText></Link>
            <a
              href="https://github.com/AshikaJayasiri"
              target="_blank"
              rel="noopener noreferrer"
            ><MuseumText>{"GitHub Profile ↗"}</MuseumText></a>
          </div>
        </div>
      </section>

      <section className="about-section">
        <p className="about-eyebrow"><MuseumText>{"MULTIDISCIPLINARY CREATIVITY"}</MuseumText></p>
        <h2><MuseumText>{"Core Expertise"}</MuseumText></h2>

        <div className="about-expertise">
          {expertise.map((item) => (
            <article key={item.number}>
              <span><MuseumText>{item.number}</MuseumText></span>
              <h3><MuseumText>{item.title}</MuseumText></h3>
              <p><MuseumText>{item.description}</MuseumText></p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <p className="about-eyebrow"><MuseumText>{"MY CREATIVE TOOLKIT"}</MuseumText></p>
        <h2><MuseumText>{"Tools & Technologies"}</MuseumText></h2>

        <div className="about-tools">
          {tools.map((tool) => (
            <span key={tool}><MuseumText>{tool}</MuseumText></span>
          ))}
        </div>
      </section>

      <section className="about-section about-philosophy">
        <p className="about-eyebrow"><MuseumText>{"MY CREATIVE PHILOSOPHY"}</MuseumText></p>
        <div className="about-infinity">∞</div>
        <h2><MuseumText>{"One Soul. Different Identities."}</MuseumText></h2>
        <p><MuseumText>{"Every project represents a different expression of creativity. The museum brings these identities together through one continuous journey of exploration, learning and innovation."}</MuseumText></p>
      </section>

      <section className="about-section about-connect">
        <p className="about-eyebrow"><MuseumText>{"THE NEXT CHAPTER"}</MuseumText></p>
        <h2><MuseumText>{"Let's Create Something Extraordinary."}</MuseumText></h2>
        <p><MuseumText>{"Open to creative career opportunities, professional collaborations and meaningful digital projects."}</MuseumText></p>
        <div className="about-actions">
          <a href="mailto:ashikanuwanthi.jayasiri@gmail.com"><MuseumText>{"Let's Connect ↗"}</MuseumText></a>
          <Link href="/exhibitions"><MuseumText>{"Explore Exhibitions"}</MuseumText></Link>
        </div>
      </section>

      <footer className="about-footer">
        <p><MuseumText>{"THE MUSEUM OF DIGITAL INFINITY"}</MuseumText></p>
        <small><MuseumText>{"Beyond Time. Beyond Limits."}</MuseumText></small>
      </footer>
    </main>
  );
}

