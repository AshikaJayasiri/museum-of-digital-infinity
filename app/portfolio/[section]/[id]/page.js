import Link from 'next/link';
import {notFound,redirect} from 'next/navigation';
import {sections,readPublished,assetUrl,safeHttps,validId,cleanChart} from '../../../../lib/museum-cms';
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
 const max=Math.max(1,...chart.map(r=>r.value));
 const docs=['pdf','excel','csv'].map(k=>({kind:k,url:assetUrl(p,k)})).filter(d=>d.url).concat(cleanDocuments(p.id,p.documents).map(d=>({...d,url:documentUrl(p.id,d)})));
 return <main className={styles.museum}>
  <header className={styles.header}><Link href="/?view=museum"><img src="/images/museum-logo.png" alt="Museum of Digital Infinity"/></Link><nav><Link href={'/portfolio/'+section}>{sections[section].title}</Link><Link href="/digital-marketing">Digital Marketing</Link><Link href="/creative-studio">Creative Studio</Link></nav></header>
  <section className={styles.hero}><p className={styles.eyebrow}>{study.industry||sections[section].title}</p><h1>{p.title}</h1><p className={styles.subtitle}>{study.tagline||p.summary}</p><span className={styles.goldLine}/>{study.tagline&&<p>{p.summary}</p>}{original&&<><p className={styles.note}>Independent Concept Campaign</p><p className={styles.note}>AI-assisted concept artwork. Any contact details, website addresses or social media handles shown within the artwork are illustrative placeholders and are not verified business contacts.</p></>}</section>
  <div className={styles.detailContainer}>
   {researchOriginal&&<section className={styles.detailSection}><h2>Original research dashboard</h2><p>Original charts, reports and workbooks remain available unchanged. The content below is a separately managed research update.</p><Link className={styles.button} href={researchOriginal.href}>Open original dashboard →</Link></section>}
   {cover&&<section className={styles.detailSection}><img src={cover} alt={p.title} style={{display:'block',maxWidth:'100%',maxHeight:'70vh',margin:'auto',objectFit:'contain'}}/></section>}
   {video&&<section className={styles.detailSection}><h2>Video</h2><video src={video} poster={cover||undefined} controls playsInline preload="metadata" style={{width:'100%',maxHeight:'75vh',background:'#080d17'}}/></section>}
   {p.details&&<section className={styles.detailSection}><h2>Project details</h2><p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{p.details}</p></section>}
   <CaseStudySections section={section} study={study} gallery={gallery}/>
   {original&&<p className={styles.disclosure}>Concept artwork may contain illustrative brand or contact details. These are sample design elements, not verified business contacts. The imagery does not represent confirmed clients or commercial results. This portfolio demonstrates creative production and proposed marketing strategy. No paid advertising performance, conversion results or commercial campaign metrics are claimed.</p>}
   {site&&<section className={styles.detailSection}><a className={styles.button} href={site} target="_blank" rel="noopener noreferrer">Visit project website ↗</a></section>}
   {!!chart.length&&<section className={styles.detailSection}><h2>{p.chart_title||'Research observations'}</h2><p>{p.chart_unit}</p><div style={{display:'grid',gap:14,marginTop:22}}>{chart.map((r,i)=><div key={i}><div style={{display:'flex',justifyContent:'space-between',gap:12}}><span>{r.label}</span><strong>{r.value.toLocaleString('en-US')}</strong></div><div aria-hidden="true" style={{height:18,background:'#223248',borderRadius:3}}><div style={{width:(r.value/max*100)+'%',height:'100%',background:'#D9B773',borderRadius:3}}/></div></div>)}</div><p style={{marginTop:20}}>Source: {p.chart_source}</p></section>}
   {!!docs.length&&<section className={styles.detailSection}><h2>Research & project documents</h2><DocumentPreview docs={docs}/></section>}
  </div><footer className={styles.footer}><Link href={'/portfolio/'+section}>← Return to {sections[section].title}</Link></footer>
 </main>
}
