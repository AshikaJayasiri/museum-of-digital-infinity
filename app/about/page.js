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
          <Link href="/">Museum</Link>
          <Link href="/exhibitions">Exhibitions</Link>
          <Link href="/creative-studio">Creative Studio</Link>
          <a href="mailto:ashikanuwanthi.jayasiri@gmail.com">Contact</a>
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
          <p className="about-eyebrow">
            THE CREATOR BEHIND THE MUSEUM
          </p>

          <h1>Ashika N. Jayasiri</h1>
          <h2>AI Creative Technologist</h2>

          <p className="about-location">
            Based in Dubai, United Arab Emirates
          </p>

          <p>
            I bring creativity, technology and human
            imagination together to create meaningful
            digital experiences.
          </p>

          <p>
            My work explores artificial intelligence,
            cinematic storytelling, brand identity,
            web design and digital marketing.
          </p>

          <p>
            With a background in sales and a passion
            for continuous learning, I am developing
            digital solutions that connect businesses,
            technology and people.
          </p>

          <div className="about-actions">
            <Link href="/recruiters">Recruiter Quick Overview</Link>
            <Link href="/exhibitions">
              Explore My Work
            </Link>
            <a
              href="https://github.com/AshikaJayasiri"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Profile ↗
            </a>
          </div>
        </div>
      </section>

      <section className="about-section">
        <p className="about-eyebrow">MULTIDISCIPLINARY CREATIVITY</p>
        <h2>Core Expertise</h2>

        <div className="about-expertise">
          {expertise.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <p className="about-eyebrow">MY CREATIVE TOOLKIT</p>
        <h2>Tools & Technologies</h2>

        <div className="about-tools">
          {tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </section>

      <section className="about-section about-philosophy">
        <p className="about-eyebrow">MY CREATIVE PHILOSOPHY</p>
        <div className="about-infinity">∞</div>
        <h2>One Soul. Different Identities.</h2>
        <p>
          Every project represents a different expression
          of creativity. The museum brings these identities
          together through one continuous journey of
          exploration, learning and innovation.
        </p>
      </section>

      <section className="about-section about-connect">
        <p className="about-eyebrow">THE NEXT CHAPTER</p>
        <h2>Let's Create Something Extraordinary.</h2>
        <p>
          Open to creative career opportunities,
          professional collaborations and meaningful
          digital projects.
        </p>
        <div className="about-actions">
          <a href="mailto:ashikanuwanthi.jayasiri@gmail.com">Let's Connect ↗</a>
          <Link href="/exhibitions">Explore Exhibitions</Link>
        </div>
      </section>

      <footer className="about-footer">
        <p>THE MUSEUM OF DIGITAL INFINITY</p>
        <small>Beyond Time. Beyond Limits.</small>
      </footer>
    </main>
  );
}
