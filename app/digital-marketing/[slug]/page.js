import Link from "next/link";
import { notFound } from "next/navigation";
import {
  marketingCampaigns,
  getCampaign,
  getContentCalendar
} from "../../../data/marketingCampaigns";
import {cleanCase,cleanGallery,galleryUrl} from "../../../lib/case-study";
import {readPublished,assetUrl} from "../../../lib/museum-cms";
import styles from "../marketing.module.css";
import CampaignPlayer from "../CampaignPlayer";
import { campaignKPIs } from "../../../data/campaignKPIs";

export function generateStaticParams() {
  return marketingCampaigns.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const campaign = getCampaign(slug);

  if (!campaign) return {};

  return {
    title: `${campaign.title} | Museum of Digital Infinity`,
    description: campaign.overview
  };
}

export default async function CampaignExperience({ params }) {
  const { slug } = await params;
  const original = getCampaign(slug);

  if (!original) notFound();

  const override=(await readPublished("creative")).find(p=>p.legacy_slug===slug);
  const study=cleanCase('creative',override?.case_study);
  const campaign=override?{...original,...study,title:override.title,overview:override.summary,image:assetUrl(override,'cover')||original.image,video:assetUrl(override,'video')||original.video,skills:study.skills?.split('\n').filter(Boolean)||original.skills}:original;
  const calendar=study.calendar||getContentCalendar(campaign);
  const kpis=study.kpis?.map(r=>[r.objective,r.metric])||campaignKPIs[campaign.slug];
  const gallery=cleanGallery(override?.id,override?.gallery);
  const index = marketingCampaigns.findIndex(item => item.slug === slug);
  const next = marketingCampaigns[(index + 1) % marketingCampaigns.length];

  return (
    <main className={styles.museum}>
      <header className={styles.header}>
        <Link href="/?view=museum">
          <img src="/images/museum-logo.png" alt="Museum of Digital Infinity" />
        </Link>
        <nav aria-label="Campaign navigation">
          <Link href="/?view=museum">Museum</Link>
          <Link href="/digital-marketing">All Campaigns</Link>
          <Link href="/motion-gallery">Motion Gallery</Link>
          <Link href="/recruiters">Recruiters</Link>
        </nav>
      </header>

      <section className={styles.hero}>
        <p className={styles.eyebrow}>
          CAMPAIGN {String(index + 1).padStart(2, "0")} · {campaign.industry}
        </p>
        <h1>{campaign.title}</h1>
        <p className={styles.subtitle}>{campaign.tagline}</p>
        <span className={styles.goldLine} />
        <p className={styles.note}>Independent Concept Campaign</p>
        <p className={styles.note}>
          AI-assisted concept artwork. Any contact details,
          website addresses or social media handles shown
          within the artwork are illustrative placeholders
          and are not verified business contacts.
        </p>
      </section>

      <div className={styles.detailContainer}>

        <section className={styles.detailSection}>
          <p className={styles.eyebrow}>01 — CAMPAIGN OVERVIEW</p>
          <h2>The Vision</h2>
          <p>{campaign.overview}</p>

          <div className={styles.strategyGrid}>
            <article className={styles.panel}>
              <h3>Campaign Objective</h3>
              <p>{campaign.objective}</p>
            </article>
            <article className={styles.panel}>
              <h3>Target Audience</h3>
              <p>{campaign.audience}</p>
            </article>
          </div>
        </section>

        <section className={styles.detailSection}>
          <p className={styles.eyebrow}>02 — CREATIVE ASSETS</p>
          <h2>Visual Campaign Experience</h2>

          <div className={styles.mediaGrid}>
            <article className={styles.mediaPanel}>
              <h3>Social Media Artwork</h3>
              <div className={styles.mediaFrame}>
                <img
                  src={campaign.image}
                  alt={`${campaign.title} campaign artwork`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className={styles.note}>
                AI-assisted conceptual artwork · Original proportions preserved
              </p>
            </article>

            <article className={styles.mediaPanel}>
              <h3>Promotional Film</h3>
              <div className={styles.mediaFrame}>
                {campaign.video ? (override?.video_path?<video src={campaign.video} controls playsInline preload="metadata" style={{width:'100%',maxHeight:'75vh'}}/>:
                  <CampaignPlayer
                    src={campaign.video}
                    title={campaign.title}
                    slug={campaign.slug}
                  />
                ) : (
                  <div className={styles.placeholder}>
                    <p>Promotional Film</p>
                    <span>Media selection pending</span>
                  </div>
                )}
              </div>
              <p className={styles.note}>
                {campaign.video
                  ? "AI-assisted cinematic content · Play to watch"
                  : "Film will be added after media verification."}
              </p>
            </article>
          </div>

          <p className={styles.disclosure}>
            Concept artwork may contain illustrative brand or contact details.
            These are sample design elements, not verified business contacts.
            The imagery does not represent confirmed clients or commercial results.
          </p>
        </section>

        {(study.design||gallery.length>0)&&<section className={styles.detailSection}>
          <h2>Product Design &amp; Development</h2>{study.design&&<p style={{whiteSpace:'pre-wrap'}}>{study.design}</p>}
          <div className={styles.mediaGrid}>{gallery.map(g=><figure key={g.path} className={styles.mediaPanel}><img src={galleryUrl(override.id,g.path)} alt={g.caption||g.name} loading="lazy" style={{width:'100%',maxHeight:600,objectFit:'contain'}}/>{g.caption&&<figcaption>{g.caption}</figcaption>}</figure>)}</div>
        </section>}
        <section className={styles.detailSection}>
          <p className={styles.eyebrow}>03 — CREATIVE STRATEGY</p>
          <h2>From Vision to Campaign</h2>
          <p>{campaign.strategy}</p>

          <div className={styles.processGrid}>
            {[
              ["01", "Concept Development", study.concept??"Define the campaign narrative and proposed audience."],
              ["02", "Visual Direction", study.direction??"Establish the mood, composition and brand aesthetic."],
              ["03", "Content Production", study.production??"Create AI-assisted visual assets and cinematic content."],
              ["04", "Platform Strategy", study.platform??"Adapt messaging and formats for social media."]
            ].map(([number, title, description]) => (
              <article className={styles.panel} key={number}>
                <span className={styles.eyebrow}>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        {study.script&&<section className={styles.detailSection}><h2>Original Script / Storyboard</h2><p style={{whiteSpace:'pre-wrap'}}>{study.script}</p></section>}
        {override?.details&&<section className={styles.detailSection}><h2>Project details</h2><p style={{whiteSpace:'pre-wrap'}}>{override.details}</p></section>}
        {override&&['pdf','excel','csv'].some(k=>assetUrl(override,k))&&<section className={styles.detailSection}><h2>Project documents</h2>{['pdf','excel','csv'].filter(k=>assetUrl(override,k)).map(k=><p key={k}><a className={styles.button} href={assetUrl(override,k)+'?download=1'}>Download {k.toUpperCase()}</a></p>)}</section>}
        <section className={styles.detailSection}>
          <p className={styles.eyebrow}>04 — SOCIAL MEDIA COPY</p>
          <h2>Words That Connect</h2>

          <div className={styles.strategyGrid}>
            <article className={styles.panel}>
              <h3>Instagram Caption</h3>
              <p>{campaign.instagram}</p>
            </article>
            <article className={styles.panel}>
              <h3>Facebook Caption</h3>
              <p>{campaign.facebook}</p>
            </article>
          </div>

          <div className={styles.ctaPanel}>
            <p className={styles.eyebrow}>PROPOSED CALL TO ACTION</p>
            <h3>{campaign.cta}</h3>
          </div>
        </section>

        <section className={styles.detailSection}>
          <p className={styles.eyebrow}>05 — CONTENT PLANNING</p>
          <h2>Proposed Social Media Calendar</h2>
          <p className={styles.note}>
            Sample weekly publishing plan — not a record of published posts.
          </p>

          <div className={styles.calendar}>
            {calendar.map((item,i) => (
              <article className={styles.panel} key={i}>
                <p className={styles.eyebrow}>{item.day}</p>
                <h3>{item.topic}</h3>
                <dl>
                  <dt>Platform</dt>
                  <dd>{item.platform}</dd>
                  <dt>Format</dt>
                  <dd>{item.format}</dd>
                  <dt>Objective</dt>
                  <dd>{item.objective}</dd>
                  <dt>Caption</dt>
                  <dd>{item.caption}</dd>
                  <dt>Call to Action</dt>
                  <dd>{item.cta}</dd>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.detailSection}>
          <p className={styles.eyebrow}>06 — MEASUREMENT STRATEGY</p>
          <h2>Measuring Campaign Success</h2>
          <p>
            Proposed key performance indicators for evaluating
            the campaign if launched.
          </p>
          <div className={styles.kpiGrid}>
            {kpis.map(([objective, metric],i) => (
              <article className={styles.panel} key={i}>
                <p className={styles.eyebrow}>{objective}</p>
                <h3>{metric}</h3>
              </article>
            ))}
          </div>
          <p className={styles.note}>
            Proposed measurement framework only.
            No actual performance results are claimed.
          </p>
        </section>

        <section className={styles.detailSection}>
          <p className={styles.eyebrow}>07 — CREATIVE CAPABILITIES</p>
          <h2>Skills Demonstrated</h2>
          <div className={styles.skillTags}>
            {campaign.skills.map(skill => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
          <p className={styles.disclosure}>
            This portfolio demonstrates creative production and proposed
            marketing strategy. No paid advertising performance, conversion
            results or commercial campaign metrics are claimed.
          </p>
        </section>

        <div className={styles.bottomNav}>
          <Link className={styles.button} href="/digital-marketing">
            ← All Campaigns
          </Link>
          <Link className={styles.button}
            href={`/digital-marketing/${next.slug}`}>
            Next Campaign →
          </Link>
        </div>
      </div>

      <footer className={styles.footer}>
        <p>Created by Ashika N. Jayasiri</p>
        <p>One Soul. Different Identities.</p>
        <Link href="/?view=museum">Return to Museum →</Link>
      </footer>
    </main>
  );
}
