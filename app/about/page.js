import Link from "next/link";
import "./about.css";

export const metadata = {
  title: "About Ashika N. Jayasiri | Museum of Digital Infinity",
  description: "Meet the creator behind the Museum of Digital Infinity.",
};

const expertise = [
  {
    number: "01",
    title: "AI Creative Production",
    description: "Cinematic storytelling, AI-generated visuals, video production and creative advertising.",
  },
  {
    number: "02",
    title: "UI/UX & Web Development",
    description: "Responsive websites, intuitive interfaces and immersive digital experiences.",
  },
  {
    number: "03",
    title: "Digital Marketing",
    description: "Content strategy, social media campaigns and customer-focused communication.",
  },
  {
    number: "04",
    title: "Marketing Automation",
    description: "Exploring intelligent workflows, lead management and connected digital solutions.",
  },
  {
    number: "05",
    title: "Brand Development",
    description: "Visual identity, creative direction and meaningful brand storytelling.",
  },
  {
    number: "06",
    title: "AI & Prompt Engineering",
    description: "Structured prompting, creative AI workflows and digital tool development.",
  },
];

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
          <Link href="/#contact">Contact</Link>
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
          {[
            "ChatGPT", "Google Flow", "Canva",
            "CapCut", "ElevenLabs", "HTML",
            "CSS", "JavaScript", "React",
            "Next.js", "GitHub", "VS Code",
            "Vercel"
          ].map((tool) => (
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
          <Link href="/#contact">Let's Connect ↗</Link>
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
