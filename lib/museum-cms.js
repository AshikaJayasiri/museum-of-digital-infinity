import {decodeRecord,isGalleryRecord,listQuery,galleryTitle,idPattern} from './cms-records';
export const sections = {
 research: {title:'Research Hub',subtitle:'Market research and data analytics'},
 creative: {title:'Creative Hub',subtitle:'Digital campaigns and creative production'},
 websites: {title:'Website Development',subtitle:'Web design and digital experiences'}
};
export const assetFields = {cover:'cover_path',video:'video_path',pdf:'pdf_path',excel:'excel_path',csv:'csv_path'};
export function cmsConfig() {
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/,'');
 const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key)return null;
 try { const parsed=new URL(url); if(parsed.protocol!=='https:'||!parsed.hostname.endsWith('.supabase.co')||parsed.pathname!=='/'||parsed.username||parsed.password||parsed.search||parsed.hash)return null; } catch{return null}
 if(!key.startsWith('sb_publishable_'))return null; // Never expose a secret or service-role key.
 return {url,key};
}
export function safeHttps(v) {
 try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null}
}
export function encodePath(path){return path.split('/').map(encodeURIComponent).join('/')}
export function assetUrl(p,kind){return p?.[assetFields[kind]]?'/api/cms-media/'+p.id+'/'+kind:null}
export async function rest(path,config,options={}){
 const {token,headers,...init}=options;
 const res=await fetch(config.url+path,{...init,cache:'no-store',headers:{apikey:config.key,...(token?{Authorization:'Bearer '+token}:{}),...headers}});
 if(!res.ok)throw new Error('CMS request failed ('+res.status+')');
 return res;
}
export async function readPublished(section,id){
 const config=cmsConfig();if(!config)return [];
 const q=listQuery({select:'*',status:'eq.published',order:'updated_at.desc',limit:'100'});
 if(section)q.set('section','eq.'+section);if(id)q.set('id','eq.'+id);
 try{return (await (await rest('/rest/v1/cms_projects?'+q,config)).json()).filter(p=>!isGalleryRecord(p)).map(decodeRecord)}catch(e){console.error('Museum CMS: public content temporarily unavailable');return []}
}
export async function signAsset(path,config,token,seconds=600){
 const res=await rest('/storage/v1/object/sign/museum-cms/'+encodePath(path),config,{
 token,method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({expiresIn:seconds})});
 const {signedURL,signedUrl}=await res.json();
 const value=signedURL||signedUrl;
 if(typeof value!=='string')throw new Error('No signed URL returned');
 const u=new URL(value.startsWith('/object/')?'/storage/v1'+value:value,config.url);
 if(u.origin!==new URL(config.url).origin || !u.pathname.startsWith('/storage/v1/object/sign/museum-cms/'))throw new Error('Invalid storage URL');
 return u;
}
export function validId(id){return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)}
export function cleanChart(rows){
 return Array.isArray(rows)?rows.slice(0,30).filter(x=>typeof x?.label==='string'&&x.label.trim()&&typeof x.value==='number'&&Number.isFinite(x.value)&&x.value>=0).map(x=>({label:x.label.slice(0,100),value:x.value})):[];
}

// A gallery child can be served only if its published parent references it,
// the child belongs to that parent, and the private storage path is exact.
export async function readGalleryChild(parentId,childId,config,token=null){
 if(!idPattern.test(parentId)||!idPattern.test(childId)||!config)return null;
 const q=new URLSearchParams({select:'id,title,status,cover_path,pdf_path,excel_path,csv_path',id:'eq.'+childId,title:'eq.'+galleryTitle(parentId),limit:'1'});
 if(!token)q.set('status','eq.published');
 const [row]=await (await rest('/rest/v1/cms_projects?'+q,config,{token})).json();
 return row||null;
}
