
import {T as MuseumText} from "../../../LanguageSwitch";
import Link from 'next/link';
import {notFound,redirect} from 'next/navigation';
import {sections,readPublished,assetUrl,safeHttps,validId,cleanChart} from '../../../../lib/museum-cms';
import {creativePresentation} from '../../../../lib/creative-presentation';
import {CaseStudySections} from '../../CaseStudySections';
import {legacy,cleanCase,cleanGallery,galleryUrl,originalResearch,cleanDocuments,documentUrl} from '../../../../lib/case-study';
import DocumentPreview from './DocumentPreview';
import styles from '../../../digital-marketing/marketing.module.css';
export default async function Project({params}){
 const {section,id}=await params;
 if(!Object.hasOwn(sections,section)||!validId(id))notFound();
 const [p]=await readPublished(section,id);
 if(!p)notFound();
 const researchOriginal=section==='research'?originalResearch.find(c=>c.slug===p.legacy_slug):null;
 const original=legacy(p.legacy_slug);if(original)redirect('/digital-marketing/'+original.slug);
 const study=cleanCase(section,p.case_study),gallery=cleanGallery(p.id,p.gallery).map(g=>({...g,url:galleryUrl(p.id,g.path)}));
 const cover=assetUrl(p,'cover'),video=assetUrl(p,'video'),site=safeHttps(p.live_url),chart=cleanChart(p.chart_data);
 const creative=section==='creative', presentation=creative?creativePresentation(p):null;
 const max=Math.max(1,...chart.map(r=>r.value));
 const docs=['pdf','excel','csv'].map(k=>({kind:k,url:assetUrl(p,k)})).filter(d=>d.url).concat(cleanDocuments(p.id,p.documents).map(d=>({...d,url:documentUrl(p.id,d)})));
 return <main className={styles.museum}>
  <header className={styles.header}><Link href="/?view=museum"><img src="/images/museum-logo.png" alt="Museum of Digital Infinity"/></Link><nav><Link href={'/portfolio/'+section}><MuseumText>{sections[section].title}</MuseumText></Link><Link href="/digital-marketing"><MuseumText>{"Digital Marketing"}</MuseumText></Link><Link href="/creative-studio"><MuseumText>{"Creative Studio"}</MuseumText></Link></nav></header>
  <section className={styles.hero}><p className={styles.eyebrow}><MuseumText arabic={presentation?.arabic.industry||study.arabic?.industry}>{presentation?.industry||study.industry||sections[section].title}</MuseumText></p><h1><MuseumText arabic={study.arabic?.title}>{p.title}</MuseumText></h1>{(!creative||presentation.tagline)&&<p className={styles.subtitle}><MuseumText arabic={creative?(presentation.tagline?presentation.arabic.tagline:presentation.arabic.summary):(study.tagline?study.arabic?.tagline:study.arabic?.summary)}>{creative?(presentation.tagline||p.summary):(study.tagline||p.summary)}</MuseumText></p>}<span className={styles.goldLine}/>{!creative&&study.tagline&&<p><MuseumText arabic={study.arabic?.summary}>{p.summary}</MuseumText></p>}{original&&<><p className={styles.note}><MuseumText>{"Independent Concept Campaign"}</MuseumText></p><p className={styles.note}><MuseumText>{"AI-assisted concept artwork. Any contact details, website addresses or social media handles shown within the artwork are illustrative placeholders and are not verified business contacts."}</MuseumText></p></>}</section>
  <div className={styles.detailContainer}>
   {researchOriginal&&<section className={styles.detailSection}><h2><MuseumText>{"Original research dashboard"}</MuseumText></h2><p><MuseumText>{"Original charts, reports and workbooks remain available unchanged. The content below is a separately managed research update."}</MuseumText></p><Link className={styles.button} href={researchOriginal.href}><MuseumText>{"Open original dashboard →"}</MuseumText></Link></section>}
   {!creative&&cover&&<section className={styles.detailSection}><img src={cover} alt={p.title} style={{display:'block',maxWidth:'100%',maxHeight:'70vh',margin:'auto',objectFit:'contain'}}/></section>}
   {!creative&&video&&<section className={styles.detailSection}><h2><MuseumText>{"Video"}</MuseumText></h2><video src={video} poster={cover||undefined} controls playsInline preload="metadata" style={{width:'100%',maxHeight:'75vh',background:'#080d17'}}/></section>}
   {!creative&&p.details&&<section className={styles.detailSection}><h2><MuseumText>{"Project details"}</MuseumText></h2><p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}><MuseumText arabic={study.arabic?.details}>{p.details}</MuseumText></p></section>}
   <CaseStudySections section={section} study={study} gallery={gallery} creativeOverview={creative?p.summary:undefined} creativeMedia={creative?{cover,video,title:p.title}:undefined}/>
   {creative&&p.details&&<section className={styles.detailSection}><h2><MuseumText>{"Project details"}</MuseumText></h2><p style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}><MuseumText arabic={study.arabic?.details}>{p.details}</MuseumText></p></section>}
   {original&&<p className={styles.disclosure}><MuseumText>{"Concept artwork may contain illustrative brand or contact details. These are sample design elements, not verified business contacts. The imagery does not represent confirmed clients or commercial results. This portfolio demonstrates creative production and proposed marketing strategy. No paid advertising performance, conversion results or commercial campaign metrics are claimed."}</MuseumText></p>}
   {site&&<section className={styles.detailSection}><a className={styles.button} href={site} target="_blank" rel="noopener noreferrer"><MuseumText>{"Visit project website ↗"}</MuseumText></a></section>}
   {!!chart.length&&<section className={styles.detailSection}><h2><MuseumText arabic={study.arabic?.chart_title}>{p.chart_title||'Research observations'}</MuseumText></h2><p><MuseumText arabic={study.arabic?.chart_unit}>{p.chart_unit}</MuseumText></p><div style={{display:'grid',gap:14,marginTop:22}}>{chart.map((r,i)=><div key={i}><div style={{display:'flex',justifyContent:'space-between',gap:12}}><span><MuseumText>{r.label}</MuseumText></span><strong><MuseumText>{r.value.toLocaleString('en-US')}</MuseumText></strong></div><div aria-hidden="true" style={{height:18,background:'#223248',borderRadius:3}}><div style={{width:(r.value/max*100)+'%',height:'100%',background:'#D9B773',borderRadius:3}}/></div></div>)}</div><p style={{marginTop:20}}><MuseumText>{"Source: "}</MuseumText><MuseumText arabic={study.arabic?.chart_source}>{p.chart_source}</MuseumText></p></section>}
   {!!docs.length&&<section className={styles.detailSection}><h2><MuseumText>{"Research & project documents"}</MuseumText></h2><DocumentPreview docs={docs}/></section>}
  </div><footer className={styles.footer}><Link href={'/portfolio/'+section}><MuseumText>{"← Return to "}</MuseumText><MuseumText>{sections[section].title}</MuseumText></Link></footer>
 </main>
}

