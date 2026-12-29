// Compatibility storage: the existing chart_data JSONB column accepts a versioned
// envelope. No database schema, access policy or bucket settings are changed.
const marker='museum-cms-v2-compat';
export const galleryPrefix='Museum gallery asset · ';
export const idPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export function galleryTitle(parentId){return galleryPrefix+parentId}
export function isGalleryRecord(row){return typeof row?.title==='string'&&row.title.startsWith(galleryPrefix)}
export function encodeRecord({chart_data=[],case_study={},gallery=[],documents=[],legacy_slug=null}){
 const data=[{format:marker,chart_data,case_study,gallery,documents,legacy_slug}];
 if(JSON.stringify(data).length>500000)throw Error('Case study is too large. Please shorten the content or attach a document.');
 return data;
}
export function decodeRecord(row){
 const entry=Array.isArray(row?.chart_data)&&row.chart_data.length===1?row.chart_data[0]:null;
 if(entry?.format!==marker)return row;
 return {...row,chart_data:Array.isArray(entry.chart_data)?entry.chart_data:[],case_study:entry.case_study||{},gallery:Array.isArray(entry.gallery)?entry.gallery:[],documents:Array.isArray(entry.documents)?entry.documents:[],legacy_slug:typeof entry.legacy_slug==='string'?entry.legacy_slug:null};
}
export function listQuery(params={}){
 return new URLSearchParams({...params,title:'not.like.'+galleryPrefix+'*'});
}
export const legacyIds={
 'beyond-the-blueprint':'73d87577-6180-46da-99d1-7ec7af9ea621',
 'roseloria':'73d87577-6180-46da-99d1-7ec7af9ea622',
 'nefertiti-royale':'73d87577-6180-46da-99d1-7ec7af9ea623',
 'beyond-time':'73d87577-6180-46da-99d1-7ec7af9ea624',
 'dubai-beyond-the-frame':'73d87577-6180-46da-99d1-7ec7af9ea625',
 'research-automotive':'73d87577-6180-46da-99d1-7ec7af9ea631',
 'research-gold':'73d87577-6180-46da-99d1-7ec7af9ea632',
 'research-crypto':'73d87577-6180-46da-99d1-7ec7af9ea633'
};
export function statusIds(parentId,gallery,documents=[]){
 return [...new Set([parentId,...[...gallery,...documents].filter(x=>x.childId).map(x=>x.childId)])];
}
