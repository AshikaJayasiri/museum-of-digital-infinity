import { assetFields, cmsConfig, readPublished, readGalleryChild, signAsset, validId } from '../../../../../lib/museum-cms';
import {cleanGallery,cleanDocuments} from '../../../../../lib/case-study';
const mime={cover:'image/*',video:'video/*',pdf:'application/pdf',excel:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',csv:'text/csv'};
const ext={cover:'webp',video:'mp4',pdf:'pdf',excel:'xlsx',csv:'csv'};
export async function GET(request,{params}){
 const {id,asset}=await params;
 const gallery=asset.startsWith('gallery-'),document=asset.startsWith('document-');
 if(!validId(id)||(!gallery&&!document&&!Object.hasOwn(assetFields,asset)))return new Response('Not found',{status:404});
 const [p]=await readPublished(null,id),config=cmsConfig();
 const item=gallery?cleanGallery(id,p?.gallery).find(g=>g.path.split('/')[1]===asset.slice(8)):document?cleanDocuments(id,p?.documents).find(d=>d.childId===asset.slice(9)):null;
 const kind=document?item?.kind:asset;
 const path=gallery||document?item?.path:p?.[assetFields[asset]];
 if(!config||!path||!path.startsWith((item?.childId||id)+'/'))return new Response('Not found',{status:404});
 try{
  if(item?.childId){const child=await readGalleryChild(id,item.childId,config);if(!child||child[document?assetFields[kind]:'cover_path']!==path)return new Response('Not found',{status:404});}
  const u=await signAsset(path,config,null);
  const q=new URL(request.url).searchParams;
  if(q.has('preview')&&['csv','excel'].includes(kind)){
   const res=await fetch(u,{cache:'no-store'});
   if(!res.ok)return new Response('Unavailable',{status:502});
   const limit=8*1024*1024;
   if(Number(res.headers.get('content-length'))>limit)return new Response('Preview too large',{status:413});
   // Bound streamed bytes even if upstream omitted Content-Length.
   const reader=res.body.getReader();const chunks=[];let total=0;
   while(true){const {value,done}=await reader.read();if(done)break;total+=value.length;if(total>limit){await reader.cancel();return new Response('Preview too large',{status:413})}chunks.push(value)}
   return new Response(new Blob(chunks),{headers:{'Content-Type':mime[kind],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
  }
  if(q.has('download')){
   const suffix=path.split('.').pop()||ext[kind];
   u.searchParams.set('download','museum-'+kind+'.'+suffix);
  }
  return new Response(null,{status:307,headers:{Location:u.href,'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
 }catch{return new Response('Media unavailable',{status:502})}
}
