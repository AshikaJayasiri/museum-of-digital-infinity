import {marketingCampaigns,getContentCalendar} from '../data/marketingCampaigns';
import {idPattern} from './cms-records';
import {campaignKPIs} from '../data/campaignKPIs';
export const fields={
 creative:[['industry','Industry'],['tagline','Tagline'],['objective','Campaign objective'],['audience','Target audience'],['strategy','Creative strategy'],['concept','Concept development'],['direction','Visual direction'],['production','Content production'],['platform','Platform strategy'],['design','Product design process / creative development'],['script','Original script / storyboard (verbatim)'],['instagram','Instagram caption'],['facebook','Facebook caption'],['cta','Call to action'],['skills','Skills demonstrated (one per line)']],
 research:[['question','Research question'],['objective','Research objective'],['methodology','Methodology'],['findings','Key findings'],['limitations','Limitations'],['recommendations','Recommendations'],['sources','Sources and references'],['skills','Skills demonstrated (one per line)']],
 websites:[['objective','Project objective'],['audience','Target users'],['requirements','Requirements'],['design','Design process'],['technology','Technologies and implementation'],['features','Features'],['testing','Testing and improvements'],['skills','Skills demonstrated (one per line)']]
};
export const calendarFields=['day','topic','platform','format','objective','caption','cta'];
export const kpiFields=['objective','metric'];
export function legacyDraft(c){
 return {section:'creative',title:c.title,summary:c.overview,details:'',status:'draft',legacy_slug:c.slug,gallery:[],case_study:{
 industry:c.industry,tagline:c.tagline,objective:c.objective,audience:c.audience,strategy:c.strategy,
 concept:'Define the campaign narrative and proposed audience.',direction:'Establish the mood, composition and brand aesthetic.',
 production:'Create AI-assisted visual assets and cinematic content.',platform:'Adapt messaging and formats for social media.',
 instagram:c.instagram,facebook:c.facebook,cta:c.cta,skills:c.skills.join('\n'),calendar:getContentCalendar(c),
 kpis:(campaignKPIs[c.slug]||[]).map(([objective,metric])=>({objective,metric}))
 }};
}
export function legacy(slug){return marketingCampaigns.find(c=>c.slug===slug)}
export function arabicFields(section){return [["title","Title"],["summary","Short summary"],["details","Project details"],...(fields[section]||[]),...(section==="research"?[["chart_title","Chart title"],["chart_unit","Chart unit"],["chart_source","Chart source"]]:[])];}
export function cleanCase(section,value){
 const v=value||{}, out={};
 for(const [k] of fields[section]||[]) if(typeof v[k]==='string')out[k]=v[k].slice(0,20000);
 for(const [k,keys] of [['calendar',calendarFields],['kpis',kpiFields]])if(section==='creative'&&Array.isArray(v[k]))out[k]=v[k].slice(0,20).map(row=>Object.fromEntries(keys.map(key=>[key,typeof row?.[key]==='string'?row[key].slice(0,2000):''])));
 if(section==='research')out.charts=cleanResearchCharts(v.charts);
 if(v.arabic && typeof v.arabic==="object"){const a={};for(const [k] of arabicFields(section)){if(typeof v.arabic[k]==="string")a[k]=v.arabic[k].slice(0,20000)}if(Object.keys(a).length)out.arabic=a;}
 return out;
}
export function cleanGallery(id,value){
 if(!idPattern.test(id||'')||!Array.isArray(value))return [];
 const seen=new Set(),out=[];
 for(const x of value.slice(0,12)){
  if(!x||typeof x.path!=='string'||seen.has(x.path))continue;
  const owner=x.childId||id;
  if(!idPattern.test(owner)||x.childId===id)continue;
  const pattern=new RegExp('^'+owner+'/[a-f0-9-]{36}\\.(jpg|jpeg|png|webp)$');
  if(!pattern.test(x.path))continue;
  seen.add(x.path);
  out.push({path:x.path,...(x.childId?{childId:x.childId}:{}),name:String(x.name||'Image').slice(0,160),caption:String(x.caption||'').slice(0,1000)});
 }
 return out;
}
export function galleryUrl(id,path){return '/api/cms-media/'+id+'/gallery-'+path.split('/')[1]}

export const originalResearch=[
 {slug:'research-automotive',title:'Dubai Automotive Market Intelligence',summary:'Electric vehicle adoption, market evidence and proposed automotive marketing tests for Dubai.',href:'/research/dubai-market-intelligence.html?study=automotive'},
 {slug:'research-gold',title:'Dubai Gold & Jewellery Market Intelligence',summary:'Gold supply trends, customer research hypotheses and proposed jewellery marketing tests for Dubai.',href:'/research/dubai-market-intelligence.html?study=gold'},
 {slug:'research-crypto',title:'Dubai Crypto & Digital Payment Intelligence',summary:'UAE payment infrastructure evidence and a neutral framework for researching digital assets and payment methods.',href:'/research/dubai-market-intelligence.html?study=crypto'}
];
export function researchDraft(c){return {section:'research',title:c.title,summary:c.summary,details:'',status:'draft',legacy_slug:c.slug,gallery:[],documents:[],case_study:{}}}
export function parseResearchRows(text){
 const lines=String(text||'').split(/\r?\n/).filter(s=>s.trim());
 if(lines.length>30)throw Error('Maximum 30 rows per chart.');
 return lines.map(s=>{const i=s.lastIndexOf(','),label=s.slice(0,i).trim(),raw=s.slice(i+1).trim(),value=Number(raw);if(i<1||!label||label.length>100||!raw||!Number.isFinite(value)||value<0)throw Error('Use label,value (non-negative number), one per line.');return {label,value}});
}
export function cleanResearchCharts(value,strict=false){
 if(!Array.isArray(value))return [];
 if(strict&&value.length>12)throw Error('Maximum 12 additional charts.');
 const result=[];
 for(const c of value.slice(0,12)){
  const chart={title:String(c?.title||'').slice(0,160),unit:String(c?.unit||'').slice(0,80),source:String(c?.source||'').slice(0,1000),rowsText:String(c?.rowsText||'').slice(0,12000)};
  for(const [k,max] of [['title_ar',160],['unit_ar',80],['source_ar',1000]])if(typeof c?.[k]==='string')chart[k]=c[k].slice(0,max);
  try{const rows=parseResearchRows(chart.rowsText);if(!chart.title.trim()||!chart.source.trim()||!rows.length)throw Error('Each chart requires a title, source and at least one row.');result.push(chart)}catch(e){if(strict)throw e}
 }
 return result;
}
export function cleanDocuments(id,value){
 if(!idPattern.test(id||'')||!Array.isArray(value))return [];
 const seen=new Set(),out=[],extensions={pdf:'pdf',excel:'xlsx',csv:'csv'};
 for(const d of value.slice(0,12)){
  if(!d||!Object.hasOwn(extensions,d.kind)||!idPattern.test(d.childId||'')||d.childId===id||seen.has(d.childId))continue;
  const prefix=d.childId+'/',path=d.path;
  if(typeof path!=='string'||!path.startsWith(prefix)||!path.endsWith('.'+extensions[d.kind])||!idPattern.test(path.slice(prefix.length).split('.')[0])||path.slice(prefix.length).split('.').length!==2)continue;
  seen.add(d.childId);out.push({childId:d.childId,path,kind:d.kind,name:String(d.name||'Document').slice(0,160)});
 }
 return out;
}
export function documentUrl(id,d){return '/api/cms-media/'+id+'/document-'+d.childId}

