import styles from '../digital-marketing/marketing.module.css';
const labels={objective:'Campaign Objective',audience:'Target Audience',strategy:'Creative Strategy',concept:'Concept Development',direction:'Visual Direction',production:'Content Production',platform:'Platform Strategy',design:'Product Design & Development',script:'Original Script / Storyboard',instagram:'Instagram Caption',facebook:'Facebook Caption',cta:'Call to Action',question:'Research Question',methodology:'Methodology',findings:'Key Findings',limitations:'Limitations',recommendations:'Recommendations',sources:'Sources & References',requirements:'Requirements',technology:'Technologies & Implementation',features:'Features',testing:'Testing & Improvements'};
function Section({title,children}){return <section className={styles.detailSection}><h2>{title}</h2>{children}</section>}
function Copy({value}){return <p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{value}</p>}
function Cards({study,keys}){return <div className={styles.strategyGrid}>{keys.filter(k=>study[k]).map(k=><article key={k} className={styles.panel}><h3>{labels[k]}</h3><Copy value={study[k]}/></article>)}</div>}
export function CaseStudySections({section,study={},gallery=[]}){
 const s=study||{},has=(keys)=>keys.some(k=>s[k]);
 return <>
 {section==='creative'?<>
 {has(['objective','audience'])&&<Section title="The Vision"><Cards study={s} keys={['objective','audience']}/></Section>}
 {has(['strategy','concept','direction','production','platform'])&&<Section title="From Vision to Campaign">{s.strategy&&<Copy value={s.strategy}/>}<Cards study={s} keys={['concept','direction','production','platform']}/></Section>}
 </>:<>{has(['question','objective','audience','requirements','methodology','technology','features','findings','limitations','recommendations','sources','testing'])&&<Section title="Project case study"><Cards study={s} keys={['question','objective','audience','requirements','methodology','technology','features','findings','limitations','recommendations','sources','testing']}/></Section>}</>}
 {(s.design||gallery.length>0)&&<Section title="Product Design & Development">{s.design&&<Copy value={s.design}/>}<div className={styles.mediaGrid}>{gallery.map(g=><figure className={styles.mediaPanel} key={g.path}><img src={g.url} alt={g.caption||g.name} loading="lazy" style={{width:'100%',maxHeight:600,objectFit:'contain'}}/>{g.caption&&<figcaption><Copy value={g.caption}/></figcaption>}</figure>)}</div></Section>}
 {s.script&&<Section title="Original Script / Storyboard"><Copy value={s.script}/></Section>}
 {section==='creative'&&<>
 {has(['instagram','facebook','cta'])&&<Section title="Words That Connect"><Cards study={s} keys={['instagram','facebook']}/>{s.cta&&<div className={styles.ctaPanel}><p className={styles.eyebrow}>PROPOSED CALL TO ACTION</p><h3>{s.cta}</h3></div>}</Section>}
 {!!s.calendar?.length&&<Section title="Proposed Social Media Calendar"><p className={styles.note}>Sample publishing plan — not a record of published posts.</p><div className={styles.calendar}>{s.calendar.map((r,i)=><article className={styles.panel} key={i}><p className={styles.eyebrow}>{r.day}</p><h3>{r.topic}</h3><dl>{['platform','format','objective','caption','cta'].filter(k=>r[k]).map(k=><div key={k}><dt>{k==='cta'?'Call to Action':k}</dt><dd style={{whiteSpace:'pre-wrap'}}>{r[k]}</dd></div>)}</dl></article>)}</div></Section>}
 {!!s.kpis?.length&&<Section title="Measuring Campaign Success"><div className={styles.kpiGrid}>{s.kpis.map((r,i)=><article className={styles.panel} key={i}><p className={styles.eyebrow}>{r.objective}</p><h3>{r.metric}</h3></article>)}</div><p className={styles.note}>Proposed measurement framework only. No actual performance results are claimed.</p></Section>}
 </>}
 {s.skills&&<Section title="Skills Demonstrated"><div className={styles.skillTags}>{s.skills.split('\n').filter(Boolean).map((skill,i)=><span key={i}>{skill}</span>)}</div></Section>}
 </>
}
