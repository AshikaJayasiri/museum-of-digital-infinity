
import {T as MuseumText} from "../../LanguageSwitch";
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
          <Link href="/?view=museum"><MuseumText>{"Museum"}</MuseumText></Link>
          <Link href="/digital-marketing"><MuseumText>{"All Campaigns"}</MuseumText></Link>
          <Link href="/motion-gallery"><MuseumText>{"Motion Gallery"}</MuseumText></Link>
          <Link href="/recruiters"><MuseumText>{"Recruiters"}</MuseumText></Link>
        </nav>
      </header>

      <section className={styles.hero}>
        <p className={styles.eyebrow}><MuseumText>{"CAMPAIGN "}</MuseumText><MuseumText>{String(index + 1).padStart(2, "0")}</MuseumText> · <MuseumText arabic={study.arabic?.industry}>{campaign.industry}</MuseumText>
        </p>
        <h1><MuseumText arabic={study.arabic?.title}>{campaign.title}</MuseumText></h1>
        <p className={styles.subtitle}><MuseumText arabic={study.arabic?.tagline}>{campaign.tagline}</MuseumText></p>
        <span className={styles.goldLine} />
        <p className={styles.note}><MuseumText>{"Independent Concept Campaign"}</MuseumText></p>
        <p className={styles.note}><MuseumText>{"AI-assisted concept artwork. Any contact details, website addresses or social media handles shown within the artwork are illustrative placeholders and are not verified business contacts."}</MuseumText></p>
      </section>

      <div className={styles.detailContainer}>

        <section className={styles.detailSection}>
          <p className={styles.eyebrow}><MuseumText>{"01 — CAMPAIGN OVERVIEW"}</MuseumText></p>
          <h2><MuseumText>{"The Vision"}</MuseumText></h2>
          <p><MuseumText arabic={study.arabic?.summary}>{campaign.overview}</MuseumText></p>

          <div className={styles.strategyGrid}>
            <article className={styles.panel}>
              <h3><MuseumText>{"Campaign Objective"}</MuseumText></h3>
              <p><MuseumText arabic={study.arabic?.objective}>{campaign.objective}</MuseumText></p>
            </article>
            <article className={styles.panel}>
              <h3><MuseumText>{"Target Audience"}</MuseumText></h3>
              <p><MuseumText arabic={study.arabic?.audience}>{campaign.audience}</MuseumText></p>
            </article>
          </div>
        </section>

        <section className={styles.detailSection}>
          <p className={styles.eyebrow}><MuseumText>{"02 — CREATIVE ASSETS"}</MuseumText></p>
          <h2><MuseumText>{"Visual Campaign Experience"}</MuseumText></h2>

          <div className={styles.mediaGrid}>
            <article className={styles.mediaPanel}>
              <h3><MuseumText>{"Social Media Artwork"}</MuseumText></h3>
              <div className={styles.mediaFrame}>
                <img
                  src={campaign.image}
                  alt={`${campaign.title} campaign artwork`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className={styles.note}><MuseumText>{"AI-assisted conceptual artwork · Original proportions preserved"}</MuseumText></p>
            </article>

            <article className={styles.mediaPanel}>
              <h3><MuseumText>{"Promotional Film"}</MuseumText></h3>
              <div className={styles.mediaFrame}>
                {campaign.video ? (override?.video_path?<video src={campaign.video} controls playsInline preload="metadata" style={{width:'100%',maxHeight:'75vh'}}/>:
                  <CampaignPlayer
                    src={campaign.video}
                    title={campaign.title}
                    slug={campaign.slug}
                  />
                ) : (
                  <div className={styles.placeholder}>
                    <p><MuseumText>{"Promotional Film"}</MuseumText></p>
                    <span><MuseumText>{"Media selection pending"}</MuseumText></span>
                  </div>
                )}
              </div>
              <p className={styles.note}>
                <MuseumText>{campaign.video
                  ? "AI-assisted cinematic content · Play to watch"
                  : "Film will be added after media verification."}</MuseumText>
              </p>
            </article>
          </div>

          <p className={styles.disclosure}><MuseumText>{"Concept artwork may contain illustrative brand or contact details. These are sample design elements, not verified business contacts. The imagery does not represent confirmed clients or commercial results."}</MuseumText></p>
        </section>

        {slug==="roseloria"&&<section className={styles.detailSection}>
          <h2><MuseumText arabic="ورقة تفاصيل المنتج">{"Product Detail Sheet"}</MuseumText></h2>
          <a href="/campaigns/roseloria-product-detail.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size ROSÉLORIA product detail sheet">
            <img src="/campaigns/roseloria-product-detail.webp" alt="ROSÉLORIA product detail sheet: proposed dimensions, materials, finishes, manufacturing and packaging" loading="lazy" decoding="async" width={2048} height={1536} style={{display:"block",width:"100%",height:"auto",borderRadius:8}}/>
          </a>
          <p className={styles.note}><MuseumText arabic="مواصفات تصميم مقترحة للنماذج الأولية؛ يجب تأكيدها مع المصنّع.">{"Proposed concept specifications for prototyping; confirm with the manufacturer."}</MuseumText></p>
          <a className={styles.button} href="/campaigns/roseloria-product-detail.webp" target="_blank" rel="noopener noreferrer"><MuseumText arabic="عرض ورقة تفاصيل المنتج بالحجم الكامل">{"View full-size product detail sheet"}</MuseumText> ↗</a>
        </section>}
        {slug==="roseloria"&&<section className={styles.detailSection}>
          <h2><MuseumText arabic="ورقة الشخصيات ولوحة القصة المصورة">{"Character & Storyboard Sheet"}</MuseumText></h2>
          <p className={styles.note}><MuseumText arabic="تخطيط إبداعي للفيلم: مراجع الشخصيات، تصميم المشاهد، خمس لقطات، والإضاءة والأسلوب البصري.">{"Creative production plan: character references, set design, five storyboard cuts, lighting and visual direction."}</MuseumText></p>
          <a href="/campaigns/roseloria-storyboard.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size ROSÉLORIA character and storyboard sheet">
            <img src="/campaigns/roseloria-storyboard.webp" alt="ROSÉLORIA character references, visual continuity, set design, storyboard and lighting notes" loading="lazy" decoding="async" width={2048} height={1356} style={{display:"block",width:"100%",height:"auto",borderRadius:8}}/>
          </a>
          <a className={styles.button} style={{marginTop:16}} href="/campaigns/roseloria-storyboard.webp" target="_blank" rel="noopener noreferrer"><MuseumText arabic="عرض لوحة القصة بالحجم الكامل">{"View full-size storyboard"}</MuseumText> ↗</a>
        </section>}
        {(study.design||gallery.length>0)&&<section className={styles.detailSection}>
          <h2><MuseumText>{"Product Design & Development"}</MuseumText></h2>{study.design&&<p style={{whiteSpace:'pre-wrap'}}><MuseumText arabic={study.arabic?.design}>{study.design}</MuseumText></p>}
          <div className={styles.mediaGrid}>{gallery.map(g=><figure key={g.path} className={styles.mediaPanel}><img src={galleryUrl(override.id,g.path)} alt={g.caption||g.name} loading="lazy" style={{width:'100%',maxHeight:600,objectFit:'contain'}}/>{g.caption&&<figcaption><MuseumText>{g.caption}</MuseumText></figcaption>}</figure>)}</div>
        </section>}
        <section className={styles.detailSection}>
          <p className={styles.eyebrow}><MuseumText>{"03 — CREATIVE STRATEGY"}</MuseumText></p>
          <h2><MuseumText>{"From Vision to Campaign"}</MuseumText></h2>
          <p><MuseumText arabic={study.arabic?.strategy}>{campaign.strategy}</MuseumText></p>

          <div className={styles.processGrid}>
            {[
              ["01", "Concept Development", study.concept??"Define the campaign narrative and proposed audience."],
              ["02", "Visual Direction", study.direction??"Establish the mood, composition and brand aesthetic."],
              ["03", "Content Production", study.production??"Create AI-assisted visual assets and cinematic content."],
              ["04", "Platform Strategy", study.platform??"Adapt messaging and formats for social media."]
            ].map(([number, title, description]) => (
              <article className={styles.panel} key={number}>
                <span className={styles.eyebrow}><MuseumText>{number}</MuseumText></span>
                <h3><MuseumText>{title}</MuseumText></h3>
                <p><MuseumText>{description}</MuseumText></p>
              </article>
            ))}
          </div>
        </section>

        {study.script&&<section className={styles.detailSection}><h2><MuseumText>{"Original Script / Storyboard"}</MuseumText></h2><p style={{whiteSpace:'pre-wrap'}}><MuseumText arabic={study.arabic?.script}>{study.script}</MuseumText></p></section>}
        {override?.details&&<section className={styles.detailSection}><h2><MuseumText>{"Project details"}</MuseumText></h2><p style={{whiteSpace:'pre-wrap'}}><MuseumText>{override.details}</MuseumText></p></section>}
        {override&&['pdf','excel','csv'].some(k=>assetUrl(override,k))&&<section className={styles.detailSection}><h2><MuseumText>{"Project documents"}</MuseumText></h2>{['pdf','excel','csv'].filter(k=>assetUrl(override,k)).map(k=><p key={k}><a className={styles.button} href={assetUrl(override,k)+'?download=1'}><MuseumText>{"Download "}</MuseumText><MuseumText>{k.toUpperCase()}</MuseumText></a></p>)}</section>}
        <section className={styles.detailSection}>
          <p className={styles.eyebrow}><MuseumText>{"04 — SOCIAL MEDIA COPY"}</MuseumText></p>
          <h2><MuseumText>{"Words That Connect"}</MuseumText></h2>

          <div className={styles.strategyGrid}>
            <article className={styles.panel}>
              <h3><MuseumText>{"Instagram Caption"}</MuseumText></h3>
              <p><MuseumText arabic={study.arabic?.instagram}>{campaign.instagram}</MuseumText></p>
            </article>
            <article className={styles.panel}>
              <h3><MuseumText>{"Facebook Caption"}</MuseumText></h3>
              <p><MuseumText arabic={study.arabic?.facebook}>{campaign.facebook}</MuseumText></p>
            </article>
          </div>

          <div className={styles.ctaPanel}>
            <p className={styles.eyebrow}><MuseumText>{"PROPOSED CALL TO ACTION"}</MuseumText></p>
            <h3><MuseumText arabic={study.arabic?.cta}>{campaign.cta}</MuseumText></h3>
          </div>
        </section>

        <section className={styles.detailSection}>
          <p className={styles.eyebrow}><MuseumText>{"05 — CONTENT PLANNING"}</MuseumText></p>
          <h2><MuseumText>{"Proposed Social Media Calendar"}</MuseumText></h2>
          <p className={styles.note}><MuseumText>{"Sample weekly publishing plan — not a record of published posts."}</MuseumText></p>

          <div className={styles.calendar}>
            {calendar.map((item,i) => (
              <article className={styles.panel} key={i}>
                <p className={styles.eyebrow}><MuseumText>{item.day}</MuseumText></p>
                <h3><MuseumText>{item.topic}</MuseumText></h3>
                <dl>
                  <dt><MuseumText>{"Platform"}</MuseumText></dt>
                  <dd><MuseumText>{item.platform}</MuseumText></dd>
                  <dt><MuseumText>{"Format"}</MuseumText></dt>
                  <dd><MuseumText>{item.format}</MuseumText></dd>
                  <dt><MuseumText>{"Objective"}</MuseumText></dt>
                  <dd><MuseumText>{item.objective}</MuseumText></dd>
                  <dt><MuseumText>{"Caption"}</MuseumText></dt>
                  <dd><MuseumText>{item.caption}</MuseumText></dd>
                  <dt><MuseumText>{"Call to Action"}</MuseumText></dt>
                  <dd><MuseumText>{item.cta}</MuseumText></dd>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.detailSection}>
          <p className={styles.eyebrow}><MuseumText>{"06 — MEASUREMENT STRATEGY"}</MuseumText></p>
          <h2><MuseumText>{"Measuring Campaign Success"}</MuseumText></h2>
          <p><MuseumText>{"Proposed key performance indicators for evaluating the campaign if launched."}</MuseumText></p>
          <div className={styles.kpiGrid}>
            {kpis.map(([objective, metric],i) => (
              <article className={styles.panel} key={i}>
                <p className={styles.eyebrow}><MuseumText>{objective}</MuseumText></p>
                <h3><MuseumText>{metric}</MuseumText></h3>
              </article>
            ))}
          </div>
          <p className={styles.note}><MuseumText>{"Proposed measurement framework only. No actual performance results are claimed."}</MuseumText></p>
        </section>

        <section className={styles.detailSection}>
          <p className={styles.eyebrow}><MuseumText>{"07 — CREATIVE CAPABILITIES"}</MuseumText></p>
          <h2><MuseumText>{"Skills Demonstrated"}</MuseumText></h2>
          <div className={styles.skillTags}>
            {campaign.skills.map(skill => (
              <span key={skill}><MuseumText>{skill}</MuseumText></span>
            ))}
          </div>
          <p className={styles.disclosure}><MuseumText>{"This portfolio demonstrates creative production and proposed marketing strategy. No paid advertising performance, conversion results or commercial campaign metrics are claimed."}</MuseumText></p>
        </section>

        <div className={styles.bottomNav}>
          <Link className={styles.button} href="/digital-marketing"><MuseumText>{"← All Campaigns"}</MuseumText></Link>
          <Link className={styles.button}
            href={`/digital-marketing/${next.slug}`}><MuseumText>{"Next Campaign →"}</MuseumText></Link>
        </div>
      </div>

      <footer className={styles.footer}>
        <p><MuseumText>{"Created by Ashika N. Jayasiri"}</MuseumText></p>
        <p><MuseumText>{"One Soul. Different Identities."}</MuseumText></p>
        <Link href="/?view=museum"><MuseumText>{"Return to Museum →"}</MuseumText></Link>
      </footer>
    </main>
  );
}

