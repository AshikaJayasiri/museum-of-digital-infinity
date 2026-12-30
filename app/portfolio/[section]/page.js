
import {T as MuseumText} from "../../LanguageSwitch";
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {sections,readPublished,assetUrl} from '../../../lib/museum-cms';
import {creativePresentation} from '../../../lib/creative-presentation';
import {marketingCampaigns} from '../../../data/marketingCampaigns';
import {collections} from '../../creative-studio/catalog';
import styles from '../../digital-marketing/marketing.module.css';

const studyUrl='/research/dubai-market-intelligence.html?study=';
const researchStudies=[
 {slug:'research-automotive',title:'Dubai Automotive Market Intelligence',industry:'Automotive research',overview:'Electric vehicle adoption, market evidence and proposed automotive marketing tests for Dubai.',href:studyUrl+'automotive',chart:{label:'UAE electric car registrations',unit:'Approx. thousands of cars',values:[['2022',19],['2023',29],['2024',24]],max:30,source:'IEA · Global EV Outlook 2025',note:'UAE national context, not Dubai-only.'}},
 {slug:'research-gold',title:'Dubai Gold & Jewellery Market Intelligence',industry:'Gold & jewellery research',overview:'Gold supply trends, customer research hypotheses and proposed jewellery marketing tests for Dubai.',href:studyUrl+'gold',chart:{label:'World gold mine production',unit:'Metric tonnes',values:[['2024',3280],['2025',3300]],max:3500,source:'USGS · Mineral Commodity Summaries',note:'Global supply, not Dubai retail demand.'}},
 {slug:'research-crypto',title:'Dubai Crypto & Digital Payment Intelligence',industry:'Digital payments research',overview:'UAE payment infrastructure evidence and a neutral framework for researching digital assets and payment methods.',href:studyUrl+'crypto',chart:{label:'UAE IPI transactions',unit:'Millions of transactions',values:[['2024',67.5],['2025',33.8]],max:75,source:'CBUAE · Financial Stability Report 2025',note:'IPI only; migration to Aani affects comparison.'}}
];
function ResearchCover({chart}){
 const colors=['#79addd','#d8b779','#82d6ba'];
 return <div style={{width:'100%',padding:'20px',display:'flex',flexDirection:'column',gap:'12px',minWidth:0}}>
 <div><strong style={{fontSize:'15px',color:'#f1eee8'}}><MuseumText>{chart.label}</MuseumText></strong><div style={{fontSize:'11px',color:'#b8c1d0'}}><MuseumText>{chart.unit}</MuseumText></div></div>
 <div style={{display:'flex',flexDirection:'column',gap:'14px'}}>{chart.values.map(([year,value],i)=><div key={year} style={{display:'grid',gridTemplateColumns:'2.6em minmax(0,1fr) 3.6em',alignItems:'center',gap:'7px',fontSize:'12px',color:'#b8c1d0'}}><span><MuseumText>{year}</MuseumText></span><span style={{height:17,background:'#253345',borderRadius:3,overflow:'hidden'}}><span style={{display:'block',height:'100%',width:(value/chart.max*100)+'%',background:colors[i]}}/></span><strong style={{color:'#f1eee8',textAlign:'right',fontVariantNumeric:'tabular-nums'}}><MuseumText>{value.toLocaleString('en-US')}</MuseumText></strong></div>)}</div>
 <div style={{fontSize:'10px',color:'#b8c1d0'}}><MuseumText>{chart.source}</MuseumText><br/><MuseumText>{chart.note}</MuseumText></div>
 </div>
}

export async function generateMetadata({params}){const {section}=await params;return{title:(sections[section]?.title||'Portfolio')+' | Museum of Digital Infinity'}}
export default async function Portfolio({params}){
 const {section}=await params;
 if(!Object.hasOwn(sections,section))notFound();
 const meta=sections[section],items=await readPublished(section);
 const old=section==='research'?researchStudies:
 section==='creative'?marketingCampaigns.map(p=>({...p,href:'/digital-marketing/'+p.slug})):
 (collections.find(g=>g.name==='Website Development')?.works||[]).map(p=>({title:p.title,industry:'Website project',overview:p.description,image:p.cover,href:p.href}));
 const cards=[...old.map(c=>{const p=items.find(p=>p.legacy_slug&&p.legacy_slug===c.slug);return p?{...c,title:p.title,overview:p.summary,arabic:p.case_study?.arabic,...(section==='creative'?{industry:p.case_study?.industry?.trim()||c.industry,tagline:p.case_study?.tagline?.trim()||c.tagline}:{}),image:assetUrl(p,'cover')||c.image,...(section==='research'?{updatesHref:'/portfolio/research/'+p.id}:{})}:c}),...items.filter(p=>!p.legacy_slug).map(p=>({title:p.title,industry:meta.subtitle,overview:p.summary,arabic:p.case_study?.arabic,...(section==='creative'?creativePresentation(p):{}),cmsCreative:section==='creative',image:assetUrl(p,'cover'),href:'/portfolio/'+section+'/'+p.id}))];
 return <main className={styles.museum}>
 <header className={styles.header}><Link href="/?view=museum"><img src="/images/museum-logo.png" alt="Museum of Digital Infinity"/></Link><nav aria-label="Museum navigation"><Link href="/?view=museum"><MuseumText>{"Museum"}</MuseumText></Link><Link href="/digital-marketing"><MuseumText>{"Digital Marketing"}</MuseumText></Link><Link href="/creative-studio"><MuseumText>{"Creative Studio"}</MuseumText></Link></nav></header>
 <section className={styles.hero}><p className={styles.eyebrow}><MuseumText>{"THE MUSEUM OF DIGITAL INFINITY"}</MuseumText></p><h1><MuseumText>{meta.title}</MuseumText></h1><p className={styles.subtitle}><MuseumText>{meta.subtitle}</MuseumText></p><span className={styles.goldLine}/></section>
 <section className={styles.collection}><div className={styles.grid}>{cards.map(p=><article className={styles.card} key={p.href}>
  <Link href={p.href} className={styles.artwork} style={p.chart?{aspectRatio:'auto',minHeight:235,background:'#111c2b'}:undefined} aria-label={'Explore '+p.title}>{p.chart?<ResearchCover chart={p.chart}/>:p.image?<img src={p.image} alt={p.title} loading="lazy" decoding="async"/>:<span><MuseumText arabic={p.arabic?.title}>{p.title}</MuseumText></span>}</Link>
  <div className={styles.cardContent}><span className={styles.industry}><MuseumText arabic={p.arabic?.industry}>{p.industry}</MuseumText></span><h2><MuseumText arabic={p.arabic?.title}>{p.title}</MuseumText></h2>{p.tagline&&<p className={styles.tagline}><MuseumText arabic={p.arabic?.tagline}>{p.tagline}</MuseumText></p>}<p className={p.cmsCreative?styles.campaignSummary:undefined}><MuseumText arabic={p.arabic?.summary}>{p.overview}</MuseumText></p><Link className={styles.button} href={p.href}><MuseumText>{"Explore "}</MuseumText><MuseumText>{section==='creative'?'Campaign':'Project'}</MuseumText> →</Link>{p.updatesHref&&<Link className={styles.button} style={{marginTop:12}} href={p.updatesHref}><MuseumText>{"Research updates & reports →"}</MuseumText></Link>}</div>
 </article>)}</div></section>
 <footer className={styles.footer}><p><MuseumText>{"Created by Ashika N. Jayasiri"}</MuseumText></p><Link href="/digital-marketing"><MuseumText>{"← Digital Marketing"}</MuseumText></Link></footer>
 </main>
}

