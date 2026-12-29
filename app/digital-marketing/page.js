import Link from "next/link";
import styles from "./marketing.module.css";

export const metadata = { title:"Digital Marketing | Museum of Digital Infinity",description:"Explore market research and digital creative campaigns." };
export default function DigitalMarketing(){
 return <main className={styles.museum}>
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
        <h1>Digital Marketing</h1>
        <p className={styles.subtitle}>Independent market research and creative digital campaigns.</p>
        <span className={styles.goldLine}/>
      </section>
      <section className={styles.collection}>
        <div className={styles.sectionHeading}><h2>Explore the Collections</h2></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,330px),1fr))",gap:28}}>
          <article className={styles.card}>
            <Link href="/portfolio/research" aria-label="Research Hub"><img src="/research/research-hub-cover.webp" alt="Research charts: electric car registrations and sales share" width={1200} height={900} style={{width:"100%",height:"auto",display:"block"}}/></Link>
            <div className={styles.cardContent}><h2>Research Hub</h2><p>Market research, charts, analytical workbooks and reports.</p><Link className={styles.button} href="/portfolio/research">Explore Research Hub →</Link></div>
          </article>
          <article className={styles.card}>
            <Link href="/portfolio/creative" aria-label="Creative Hub" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",aspectRatio:"4/3",overflow:"hidden"}}>
              {["/campaigns/beyond-the-blueprint.webp","/campaigns/roseloria.webp","/campaigns/nefertiti-royale.webp"].map(src=><img key={src} src={src} alt="" style={{display:"block",width:"100%",height:"100%",objectFit:"cover"}}/>)}
            </Link>
            <div className={styles.cardContent}><h2>Creative Hub</h2><p>AI-assisted advertising, cinematic storytelling and campaign strategies.</p><Link className={styles.button} href="/portfolio/creative">Explore Creative Hub →</Link></div>
          </article>
        </div>
      </section>
      <footer className={styles.footer}>
        <p>Created by Ashika N. Jayasiri</p>
        <p>Beyond Time. Beyond Limits.</p>
        <Link href="/?view=museum">← Return to Museum</Link>
      </footer>
    </main>
}
