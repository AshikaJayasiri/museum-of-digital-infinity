import Link from 'next/link';
import {notFound} from 'next/navigation';
import {sections,readPublished,assetUrl} from '../../../lib/museum-cms';
import {marketingCampaigns} from '../../../data/marketingCampaigns';
import {collections} from '../../creative-studio/catalog';
import styles from '../../digital-marketing/marketing.module.css';

export async function generateMetadata({params}){const {section}=await params;return{title:(sections[section]?.title||'Portfolio')+' | Museum of Digital Infinity'}}
export default async function Portfolio({params}){
 const {section}=await params;
 if(!Object.hasOwn(sections,section))notFound();
 const meta=sections[section],items=await readPublished(section);
 const old=section==='research'?[{title:'Dubai Market Intelligence',industry:'Research portfolio',overview:'Explore automotive, gold and jewellery, and crypto and digital payments studies, with interactive charts and document previews.',image:'/research/research-hub-cover.webp',href:'/research/dubai-market-intelligence.html'}]:
 section==='creative'?marketingCampaigns.map(p=>({...p,href:'/digital-marketing/'+p.slug})):
 (collections.find(g=>g.name==='Website Development')?.works||[]).map(p=>({title:p.title,industry:'Website project',overview:p.description,image:p.cover,href:p.href}));
 const cards=[...old.map(c=>{const p=items.find(p=>p.legacy_slug&&p.legacy_slug===c.slug);return p?{...c,title:p.title,overview:p.summary,image:assetUrl(p,'cover')||c.image}:c}),...items.filter(p=>!p.legacy_slug).map(p=>({title:p.title,industry:meta.subtitle,overview:p.summary,image:assetUrl(p,'cover'),href:'/portfolio/'+section+'/'+p.id}))];
 return <main className={styles.museum}>
 <header className={styles.header}><Link href="/?view=museum"><img src="/images/museum-logo.png" alt="Museum of Digital Infinity"/></Link><nav aria-label="Museum navigation"><Link href="/?view=museum">Museum</Link><Link href="/digital-marketing">Digital Marketing</Link><Link href="/creative-studio">Creative Studio</Link></nav></header>
 <section className={styles.hero}><p className={styles.eyebrow}>THE MUSEUM OF DIGITAL INFINITY</p><h1>{meta.title}</h1><p className={styles.subtitle}>{meta.subtitle}</p><span className={styles.goldLine}/></section>
 <section className={styles.collection}><div className={styles.grid}>{cards.map(p=><article className={styles.card} key={p.href}>
  <Link href={p.href} className={styles.artwork} aria-label={'Explore '+p.title}>{p.image?<img src={p.image} alt={p.title} loading="lazy" decoding="async"/>:<span>{p.title}</span>}</Link>
  <div className={styles.cardContent}><span className={styles.industry}>{p.industry}</span><h2>{p.title}</h2>{p.tagline&&<p className={styles.tagline}>{p.tagline}</p>}<p>{p.overview}</p><Link className={styles.button} href={p.href}>Explore {section==='creative'?'Campaign':'Project'} →</Link></div>
 </article>)}</div></section>
 <footer className={styles.footer}><p>Created by Ashika N. Jayasiri</p><Link href="/digital-marketing">← Digital Marketing</Link></footer>
 </main>
}
