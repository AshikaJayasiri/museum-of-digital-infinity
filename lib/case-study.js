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
export function cleanCase(section,value){
 const v=value||{}, out={};
 for(const [k] of fields[section]||[]) if(typeof v[k]==='string')out[k]=v[k].slice(0,20000);
 for(const [k,keys] of [['calendar',calendarFields],['kpis',kpiFields]])if(section==='creative'&&Array.isArray(v[k]))out[k]=v[k].slice(0,20).map(row=>Object.fromEntries(keys.map(key=>[key,typeof row?.[key]==='string'?row[key].slice(0,2000):''])));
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
