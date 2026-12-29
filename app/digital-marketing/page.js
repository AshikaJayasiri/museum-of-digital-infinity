
import {T as MuseumText} from "../LanguageSwitch";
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
          <Link href="/?view=museum"><MuseumText>{"Museum"}</MuseumText></Link>
          <Link href="/exhibitions"><MuseumText>{"Exhibitions"}</MuseumText></Link>
          <Link href="/motion-gallery"><MuseumText>{"Motion Gallery"}</MuseumText></Link>
          <Link href="/creative-studio"><MuseumText>{"Creative Studio"}</MuseumText></Link>
          <Link href="/recruiters"><MuseumText>{"Recruiters"}</MuseumText></Link>
        </nav>
      </header>

      <section className={styles.hero}>
        <p className={styles.eyebrow}><MuseumText>{"THE MUSEUM OF DIGITAL INFINITY"}</MuseumText></p>
        <h1><MuseumText>{"Digital Marketing"}</MuseumText></h1>
        <p className={styles.subtitle}><MuseumText>{"Independent market research and creative digital campaigns."}</MuseumText></p>
        <span className={styles.goldLine}/>
      </section>
      <section className={styles.collection}>
        <div className={styles.sectionHeading}><h2><MuseumText>{"Explore the Collections"}</MuseumText></h2></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,330px),1fr))",gap:28}}>
          <article className={styles.card}>
            <Link href="/portfolio/research" aria-label="Research Hub"><img src="/research/research-hub-cover.webp" alt="Research charts: electric car registrations and sales share" width={1200} height={900} style={{width:"100%",height:"auto",display:"block"}}/></Link>
            <div className={styles.cardContent}><h2><MuseumText>{"Research Hub"}</MuseumText></h2><p><MuseumText>{"Market research, charts, analytical workbooks and reports."}</MuseumText></p><Link className={styles.button} href="/portfolio/research"><MuseumText>{"Explore Research Hub →"}</MuseumText></Link></div>
          </article>
          <article className={styles.card}>
            <Link href="/portfolio/creative" aria-label="Creative Hub" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",aspectRatio:"4/3",overflow:"hidden"}}>
              {["/campaigns/beyond-the-blueprint.webp","/campaigns/roseloria.webp","/campaigns/nefertiti-royale.webp"].map(src=><img key={src} src={src} alt="" style={{display:"block",width:"100%",height:"100%",objectFit:"cover"}}/>)}
            </Link>
            <div className={styles.cardContent}><h2><MuseumText>{"Creative Hub"}</MuseumText></h2><p><MuseumText>{"AI-assisted advertising, cinematic storytelling and campaign strategies."}</MuseumText></p><Link className={styles.button} href="/portfolio/creative"><MuseumText>{"Explore Creative Hub →"}</MuseumText></Link></div>
          </article>
        </div>
      </section>
      <footer className={styles.footer}>
        <p><MuseumText>{"Created by Ashika N. Jayasiri"}</MuseumText></p>
        <p><MuseumText>{"Beyond Time. Beyond Limits."}</MuseumText></p>
        <Link href="/?view=museum"><MuseumText>{"← Return to Museum"}</MuseumText></Link>
      </footer>
    </main>
}

