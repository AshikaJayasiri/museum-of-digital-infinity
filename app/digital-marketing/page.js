import Link from "next/link";
import { marketingCampaigns } from "../../data/marketingCampaigns";
import styles from "./marketing.module.css";

export const metadata = {
  title: "Digital Marketing & Social Media Campaigns | Museum of Digital Infinity",
  description: "Explore AI-assisted creative campaigns, brand storytelling and proposed social media strategies by Ashika N. Jayasiri."
};

export default function DigitalMarketing() {
  return (
    <main className={styles.museum}>
      <header className={styles.header}>
        <Link href="/?view=museum">
          <img src="/images/museum-logo.png" alt="Museum of Digital Infinity" />
        </Link>
        <nav aria-label="Museum navigation">
          <Link href="/?view=museum">Museum</Link>
          <Link href="/exhibitions">Exhibitions</Link>
          <Link href="/motion-gallery">Motion Gallery</Link>
          <Link href="/creative-studio">Creative Studio</Link>
          <Link href="/recruiters">Recruiters</Link>
        </nav>
      </header>

      <section className={styles.hero}>
        <p className={styles.eyebrow}>THE MUSEUM OF DIGITAL INFINITY</p>
        <h1>Digital Marketing &amp;<br />Social Media Campaigns</h1>
        <p className={styles.subtitle}>
          Combining creativity, artificial intelligence and marketing strategy
          to create engaging digital brand experiences.
        </p>
        <span className={styles.goldLine} />
        <p className={styles.note}>
          Independent creative concepts · AI-assisted production · Proposed marketing strategies
        </p>
      </section>

      <section className={styles.collection}>
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>THE CAMPAIGN COLLECTION</p>
          <h2>Creativity with Purpose</h2>
          <p>Five campaigns. Five creative identities. One vision.</p>
        </div>

        <div className={styles.grid}>
          {marketingCampaigns.map((campaign, index) => (
            <article className={styles.card} key={campaign.slug}>
              <Link href={`/digital-marketing/${campaign.slug}`}
                className={styles.artwork}>
                <img
                  src={campaign.image}
                  alt={`${campaign.title} conceptual campaign artwork`}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <div className={styles.cardContent}>
                <p className={styles.eyebrow}>
                  CAMPAIGN {String(index + 1).padStart(2, "0")}
                </p>
                <span className={styles.industry}>{campaign.industry}</span>
                <h2>{campaign.title}</h2>
                <p className={styles.tagline}>{campaign.tagline}</p>
                <p>{campaign.overview}</p>
                <Link className={styles.button}
                  href={`/digital-marketing/${campaign.slug}`}>
                  Explore Campaign →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.collection} aria-labelledby="research-wing-heading">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>RESEARCH &amp; MARKET INTELLIGENCE</p>
          <h2 id="research-wing-heading">Dubai Market Intelligence Hub</h2>
          <p>Independent AI-assisted market research and digital marketing strategy.</p>
        </div>
        <article className={styles.card}>
          <div className={styles.cardContent}>
            <span className={styles.industry}>Research portfolio</span>
            <h2>Where Data Meets Creativity</h2>
            <p>Explore three industry case studies, interactive charts, research methodology,
              and read-only PDF, Excel and CSV documents. Downloads are optional.</p>
            <a className={styles.button} href="/research/dubai-market-intelligence.html">
              Explore Research Hub →
            </a>
          </div>
        </article>
      </section>

      <footer className={styles.footer}>
        <p>Created by Ashika N. Jayasiri</p>
        <p>Beyond Time. Beyond Limits.</p>
        <Link href="/?view=museum">← Return to Museum</Link>
      </footer>
    </main>
  );
}
