'use client';
import {useRef,useState} from 'react';
import css from './admin.module.css';
import CaseEditor from './CaseEditor';
import {CaseStudySections} from '../portfolio/CaseStudySections';
import {marketingCampaigns} from '../../data/marketingCampaigns';
import {legacyDraft,legacy,cleanCase,cleanGallery,originalResearch,researchDraft,cleanDocuments,cleanResearchCharts} from '../../lib/case-study';
import {decodeRecord,encodeRecord,isGalleryRecord,listQuery,galleryTitle,legacyIds,statusIds} from '../../lib/cms-records';
import {sections,assetFields,encodePath,rest,safeHttps,signAsset,readGalleryChild} from '../../lib/museum-cms';
const blank={section:'research',title:'',summary:'',details:'',live_url:'',status:'draft',chart_title:'',chart_unit:'',chart_source:'',chart_data:[]};
const specs={
 cover:{name:'Cover image',extensions:['jpg','jpeg','png','webp'],mimes:['image/jpeg','image/jpeg','image/png','image/webp']},
 video:{name:'Video',extensions:['mp4','webm'],mimes:['video/mp4','video/webm']},
 pdf:{name:'PDF report / detail sheet',extensions:['pdf'],mimes:['application/pdf']},
 excel:{name:'Excel workbook',extensions:['xlsx'],mimes:['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']},
 csv:{name:'CSV data',extensions:['csv'],mimes:['text/csv']}
};
function chartRows(text){if(!text.trim())return [];const rows=text.split(/\r?\n/).filter(s=>s.trim());if(rows.length>30)throw Error('Maximum 30 chart rows.');return rows.map(s=>{const i=s.lastIndexOf(',');const label=s.slice(0,i).trim(),value=Number(s.slice(i+1).trim());if(i<1||!label||!s.slice(i+1).trim()||!Number.isFinite(value)||value<0||label.length>100)throw Error('Use label,value (non-negative numeric value), one per line.');return {label,value}})}
export default function Admin({config}){
 const [preview,setPreview]=useState(null),[v2,setV2]=useState(true);
 const [fileState,setFileState]=useState({}),[fileNames,setFileNames]=useState({}),[hover,setHover]=useState(null);
 const actionLock=useRef(false);
 function fileFeedback(kind,value){setFileState(previous=>({...previous,[kind]:value}))}
 const [session,setSession]=useState(null),[email,setEmail]=useState(''),[pw,setPw]=useState('');
 const [list,setList]=useState([]),[editor,setEditor]=useState(null),[chartText,setChartText]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[error,setError]=useState(''),[filter,setFilter]=useState('all');
 async function action(fn,onError){
  if(actionLock.current)return;
  actionLock.current=true;setBusy(true);setError('');setMessage('');
  try{await fn()}catch(e){const msg=e.message==='CMS request failed (401)'?'Session expired. Save your text locally, sign out and sign in again.':e.message||'Request failed.';setError(msg);onError?.(msg)}
  finally{actionLock.current=false;setBusy(false)}
 }
 async function load(token){const q=listQuery({select:'*',order:'updated_at.desc',limit:'500'});const r=await rest('/rest/v1/cms_projects?'+q,config,{token});setList((await r.json()).filter(p=>!isGalleryRecord(p)).map(decodeRecord));setV2(true)}
 async function login(e){e.preventDefault();await action(async()=>{const r=await rest('/auth/v1/token?grant_type=password',config,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password:pw})});const s=await r.json();if(!s.access_token)throw Error('Login failed');const check=await rest('/rest/v1/rpc/cms_is_admin',config,{token:s.access_token,method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});if(await check.json()!==true)throw Error('This account is not an approved Museum administrator.');await load(s.access_token);setSession(s.access_token);setPw('');setMessage('Signed in.')});setPw('')}
 function edit(p){setFileState({});setHover(null);setPreview(null);setEditor({...p,case_study:p.case_study||{},gallery:p.gallery||[],documents:p.documents||[]});setChartText((p.chart_data||[]).map(x=>x.label+','+x.value).join('\n'));setMessage('');setError('')}
 function field(n,v){setPreview(null);setEditor(p=>({...p,[n]:v}))}
 async function setGalleryStatus(parentId,gallery,status,documents=[]){
  // Update parent and its validated gallery children in one database statement.
  const children=gallery.filter(g=>g.childId);
  for(const g of children){const child=await readGalleryChild(parentId,g.childId,config,session);if(!child||child.cover_path!==g.path)throw Error('A gallery image could not be verified. Refresh or replace it before publishing.');}
  for(const d of documents){const child=await readGalleryChild(parentId,d.childId,config,session);if(!child||child[assetFields[d.kind]]!==d.path)throw Error('A document could not be verified. Refresh or replace it before publishing.');}
  const ids=statusIds(parentId,gallery,documents),q=new URLSearchParams({id:'in.('+ids.join(',')+')'});
  const r=await rest('/rest/v1/cms_projects?'+q,config,{token:session,method:'PATCH',headers:{'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({status,updated_at:new Date().toISOString()})});
  const rows=await r.json();if(rows.length!==ids.length||rows.some(x=>x.status!==status))throw Error('Not all project records were updated. Refresh projects before trying again.');
  return decodeRecord(rows.find(x=>x.id===parentId));
 }
 async function save(status,source=editor){
  const p=source;if(!p.title.trim())throw Error('A title is required.');if(isGalleryRecord({title:p.title.trim()}))throw Error('Choose a different project title.');
  const live=p.live_url?.trim()?safeHttps(p.live_url.trim()):null;if(p.live_url?.trim()&&!live)throw Error('Use a valid HTTPS website URL.');
  const chart_data=chartRows(chartText);if(chart_data.length&&(!p.chart_title?.trim()||!p.chart_source?.trim()))throw Error('Charts require a title and source.');
  const id=p.id||legacyIds[p.legacy_slug]||crypto.randomUUID(),gallery=cleanGallery(id,p.gallery),documents=cleanDocuments(id,p.documents);
  if(p.section==='research')cleanResearchCharts(p.case_study?.charts,true);
  if(documents.length!==(p.documents||[]).length)throw Error('Invalid attachment. Refresh the project.');
  const data={section:p.section,title:p.title.trim(),summary:p.summary||'',details:p.details||'',live_url:live,chart_title:p.chart_title||'',chart_unit:p.chart_unit||'',chart_source:p.chart_source||'',chart_data:encodeRecord({chart_data,case_study:cleanCase(p.section,p.case_study),gallery,documents,legacy_slug:p.legacy_slug||null}),status:p.status==='published'&&status==='published'?'published':'draft',updated_at:new Date().toISOString()};
  if(status==='published'&&!p.summary.trim())throw Error('A public project requires a short summary.');
  if(p.id){for(const f of Object.values(assetFields))data[f]=p[f]||null;}else data.id=id;
  let expected=p.status;
  if(p.id){
    const current=await (await rest('/rest/v1/cms_projects?id=eq.'+id,config,{token:session})).json(),prior=decodeRecord(current[0]);
    if(!prior||prior.status!==p.status)throw Error('Project status changed. Refresh projects before editing.');
    if(p.status==='published'){
     const priorGallery=cleanGallery(id,prior.gallery),priorDocuments=cleanDocuments(id,prior.documents);
     if(JSON.stringify(priorGallery)!==JSON.stringify(gallery))throw Error('Unpublish the project before editing gallery images.');
     if(JSON.stringify(priorDocuments)!==JSON.stringify(documents))throw Error('Unpublish the project before editing documents.');
     if(status!=='published'){
      await setGalleryStatus(id,priorGallery,'draft',priorDocuments);
      expected='draft';setEditor(old=>({...old,status:'draft'}));
     }
    }
  }
  const r=await rest('/rest/v1/cms_projects'+(p.id?'?id=eq.'+p.id+'&status=eq.'+expected:''),config,{token:session,method:p.id?'PATCH':'POST',headers:{'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(data)});
  let saved=decodeRecord((await r.json())[0]);if(!saved)throw Error('Project not saved. Check permissions.');
  if(status!==saved.status){edit(saved);saved=await setGalleryStatus(id,gallery,status,documents);}
  edit(saved);await load(session);setMessage(status==='published'?'Published — visible in Museum.':status==='archived'?'Archived — removed from public listings.':'Draft saved.');return saved;
 }
 async function upload(kind,files){
  if(!files?.length||actionLock.current)return;
  const file=files[0];
  await action(async()=>{
   if(editor.status==='published')throw Error('Save as draft / unpublish before replacing files.');
   if(files.length!==1)throw Error('Drop one file at a time in this file area.');
   const spec=specs[kind],ext=file.name.split('.').pop().toLowerCase(),i=spec.extensions.indexOf(ext);
   if(i<0)throw Error('Choose a '+spec.extensions.map(x=>'.'+x).join(', ')+' file.');
   if(!file.size||file.size>50*1024*1024)throw Error('File must be between 1 byte and 50 MB. For large videos, compress first.');
   if(!editor.title.trim())throw Error('Enter a project title first, then drop the file again.');
   fileFeedback(kind,{phase:'uploading',name:file.name});
   // A new project needs a database ID before the private storage policy allows uploads.
   const project=editor.id?editor:await save('draft');
   fileFeedback(kind,{phase:'uploading',name:file.name});
   const path=project.id+'/'+crypto.randomUUID()+'.'+ext,assetField=assetFields[kind];
   await rest('/storage/v1/object/museum-cms/'+encodePath(path),config,{token:session,method:'POST',headers:{'Content-Type':spec.mimes[i],'x-upsert':'false'},body:file});
   // Attach just this asset immediately; do not overwrite any other saved project fields.
   const r=await rest('/rest/v1/cms_projects?id=eq.'+project.id+'&status=neq.published',config,{token:session,method:'PATCH',headers:{'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({[assetField]:path,updated_at:new Date().toISOString()})});
   const saved=(await r.json())[0];if(!saved||saved[assetField]!==path)throw Error('File uploaded but could not be attached. Check project permissions and status.');
   setFileNames(previous=>({...previous,[path]:file.name}));
   field(assetField,path);setList(previous=>previous.map(p=>p.id===saved.id?decodeRecord(saved):p));
   fileFeedback(kind,{phase:'saved',name:file.name});
   setMessage(spec.name+' attached and saved privately. Save draft for other text edits.');
  },msg=>fileFeedback(kind,{phase:'error',name:file.name,message:msg}));
 }

 async function uploadGallery(files,replaceIndex=null){
  if(!files?.length||actionLock.current)return;
  await action(async()=>{
    if(!v2||editor.status==='published')throw Error('Save as draft before editing the gallery.');
    if(!editor.title.trim())throw Error('Enter a project title first.');
    const existing=editor.gallery||[];
    if(replaceIndex!==null&&files.length!==1)throw Error('Choose one replacement image.');
    if(replaceIndex===null&&existing.length+files.length>12)throw Error('Maximum 12 product images.');
    for(const f of files){const ext=f.name.split('.').pop().toLowerCase();if(!specs.cover.extensions.includes(ext)||!f.size||f.size>50*1024*1024)throw Error('Choose JPG, PNG or WebP images, each under 50 MB.');}
    const project=editor.id?editor:await save('draft');
    const updated=[...existing];
    for(const f of files){
      const ext=f.name.split('.').pop().toLowerCase(),childId=crypto.randomUUID(),path=childId+'/'+crypto.randomUUID()+'.'+ext;
      fileFeedback('gallery',{phase:'uploading',name:f.name});
      // Child remains private until the project and all attached children publish together.
      const create=await rest('/rest/v1/cms_projects',config,{token:session,method:'POST',headers:{'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({id:childId,section:project.section,title:galleryTitle(project.id),status:'draft'})});
      if(!(await create.json())[0])throw Error('Could not create a private image record.');
      await rest('/storage/v1/object/museum-cms/'+encodePath(path),config,{token:session,method:'POST',headers:{'Content-Type':specs.cover.mimes[specs.cover.extensions.indexOf(ext)],'x-upsert':'false'},body:f});
      const attach=await rest('/rest/v1/cms_projects?id=eq.'+childId+'&status=eq.draft',config,{token:session,method:'PATCH',headers:{'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({cover_path:path,updated_at:new Date().toISOString()})});
      if((await attach.json())[0]?.cover_path!==path)throw Error('Could not attach the private image.');
      const item={path,childId,name:f.name.slice(0,160),caption:replaceIndex===null?'':updated[replaceIndex]?.caption||''};
      if(replaceIndex===null)updated.push(item);else updated[replaceIndex]=item;
    }
    await save('draft',{...project,...editor,id:project.id,gallery:updated});
    fileFeedback('gallery',{phase:'saved'});setMessage('Product images attached privately. Publish when ready.');
  },msg=>fileFeedback('gallery',{phase:'error',message:msg}));
 }

 async function uploadDocuments(files,replaceIndex=null){
  if(!files?.length||actionLock.current)return;
  await action(async()=>{
   if(editor.section!=='research'||editor.status==='published')throw Error('Save as draft before editing research documents.');
   if(!editor.title.trim())throw Error('Enter a project title first.');
   const existing=editor.documents||[];
   if(replaceIndex!==null&&files.length!==1)throw Error('Choose one replacement document.');
   if(replaceIndex===null&&existing.length+files.length>12)throw Error('Maximum 12 additional documents.');
   const validated=files.map(f=>{const ext=f.name.split('.').pop().toLowerCase(),kind=['pdf','excel','csv'].find(k=>specs[k].extensions.includes(ext));if(!kind||!f.size||f.size>50*1024*1024)throw Error('Choose PDF, XLSX or CSV (up to 50 MB per file).');return {f,kind,ext}});
   const project=editor.id?editor:await save('draft'),updated=[...existing];
   for(const {f,kind,ext} of validated){
    const childId=crypto.randomUUID(),path=childId+'/'+crypto.randomUUID()+'.'+ext,assetField=assetFields[kind];
    fileFeedback('documents',{phase:'uploading',name:f.name});
    const create=await rest('/rest/v1/cms_projects',config,{token:session,method:'POST',headers:{'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({id:childId,section:'research',title:galleryTitle(project.id),status:'draft'})});
    if(!(await create.json())[0])throw Error('Could not create a private document record.');
    await rest('/storage/v1/object/museum-cms/'+encodePath(path),config,{token:session,method:'POST',headers:{'Content-Type':specs[kind].mimes[0],'x-upsert':'false'},body:f});
    const attach=await rest('/rest/v1/cms_projects?id=eq.'+childId+'&status=eq.draft',config,{token:session,method:'PATCH',headers:{'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({[assetField]:path,updated_at:new Date().toISOString()})});
    if((await attach.json())[0]?.[assetField]!==path)throw Error('Could not attach the private document.');
    const item={path,childId,kind,name:f.name.slice(0,160)};
    if(replaceIndex===null)updated.push(item);else updated[replaceIndex]=item;
   }
   await save('draft',{...project,...editor,id:project.id,documents:updated});
   fileFeedback('documents',{phase:'saved'});setMessage('Research documents attached privately. Publish when ready.');
  },msg=>fileFeedback('documents',{phase:'error',message:msg}));
 }
 function dropFile(e,kind){
  e.preventDefault();e.stopPropagation();setHover(null);
  if(busy||editor.status==='published')return;
  upload(kind,Array.from(e.dataTransfer.files));
 }
 if(!config)return <main className={css.root}><h1>Museum CMS</h1><p>CMS is not configured. Add the Supabase public URL and publishable key to Vercel, then redeploy.</p><a href="/">Return to Museum</a></main>;
 return <main className={css.root} onDragOver={e=>{if(Array.from(e.dataTransfer.types).includes('Files'))e.preventDefault()}} onDrop={e=>{if(e.dataTransfer.files.length)e.preventDefault()}}>
  <header className={css.header}><div><p className={css.kicker}>THE MUSEUM OF DIGITAL INFINITY</p><h1>Content Management</h1></div><div><a href="/">View Museum</a>{session&&<button disabled={busy} onClick={()=>action(async()=>{try{await rest('/auth/v1/logout',config,{token:session,method:'POST'})}catch{}finally{setSession(null);setEditor(null);setPreview(null);setList([]);setFileNames({});setFileState({});setMessage('Signed out');setError('')}})}>Sign out</button>}</div></header>
  {error&&<p role="alert" className={css.error}>{error}</p>}{message&&<p role="status" className={css.message}>{message}</p>}
  {!session?<form className={css.login} onSubmit={login}><h2>Administrator sign in</h2><label>Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="username"/></label><label>Password<input required type="password" value={pw} onChange={e=>setPw(e.target.value)} autoComplete="current-password"/></label><button disabled={busy} className={css.primary}>Sign in</button><p>Only accounts approved in the Museum CMS administrator list can make changes.</p></form>:
  <div className={css.workspace}><aside className={css.sidebar}>
    <button className={css.primary} disabled={busy} onClick={()=>edit(blank)}>＋ Add new project</button>
    <label>Collection<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All collections</option>{Object.entries(sections).map(([k,v])=><option key={k} value={k}>{v.title}</option>)}</select></label>
    <button disabled={busy} onClick={()=>action(()=>load(session))}>Refresh projects</button>
    <p className={css.muted}>{list.length} CMS projects · Original source files remain unchanged.</p>
    {v2&&(filter==='all'||filter==='research')&&<><h3>Original research studies</h3>{originalResearch.map(c=><button disabled={busy} key={c.slug} className={css.project} onClick={()=>edit(list.find(p=>p.legacy_slug===c.slug)||researchDraft(c))}>{c.title}<small>Edit research updates · {list.find(p=>p.legacy_slug===c.slug)?.status||'not yet saved'}</small></button>)}</>}
    {v2&&<><h3>Original campaigns</h3>{marketingCampaigns.filter(c=>filter==='all'||filter==='creative').map(c=><button disabled={busy} key={c.slug} className={css.project} onClick={()=>edit(list.find(p=>p.legacy_slug===c.slug)||legacyDraft(c))}>{c.title}<small>Edit existing campaign</small></button>)}</>}
    
    {list.filter(p=>!p.legacy_slug&&(filter==='all'||p.section===filter)).map(p=><button disabled={busy} className={css.project} key={p.id} onClick={()=>edit(p)} aria-current={editor?.id===p.id?'true':undefined}><strong>{p.title}</strong><small>{sections[p.section]?.title} · {p.status}</small></button>)}
  </aside>
  <section className={css.editor}>{!editor?<><h2>Choose or create a project</h2><p>Manage new research, creative campaigns and website projects individually.</p></>:<>
    <div className={css.row}><h2>{editor.id?'Edit project':'New project'}</h2><span className={css.status}>{editor.status}</span></div>
    <label>Collection<select disabled={busy||!!editor.legacy_slug||!!editor.gallery?.length||!!editor.documents?.length} value={editor.section} onChange={e=>field('section',e.target.value)}>{Object.entries(sections).map(([k,v])=><option key={k} value={k}>{v.title}</option>)}</select></label>
    <label>Title<input disabled={busy} maxLength={160} value={editor.title} onChange={e=>field('title',e.target.value)}/></label>
    <label>Short summary<textarea disabled={busy} maxLength={600} rows={3} value={editor.summary} onChange={e=>field('summary',e.target.value)}/></label>
    <label>Project details<textarea disabled={busy} maxLength={20000} rows={9} value={editor.details} onChange={e=>field('details',e.target.value)}/></label>
    <label>External website / project link (optional)<input disabled={busy} type="url" placeholder="https://…" value={editor.live_url||''} onChange={e=>field('live_url',e.target.value)}/></label>
    {v2&&<CaseEditor section={editor.section} value={editor.case_study} onChange={v=>field('case_study',v)} disabled={busy}/>}
    {editor.legacy_slug&&<p className={css.muted}>{editor.section==='research'?<>This editor adds a separate research update. Original dashboards, charts and reports are not modified. <a href={originalResearch.find(c=>c.slug===editor.legacy_slug)?.href} target="_blank" rel="noreferrer">Open original dashboard ↗</a></>:'Original artwork and film remain as defaults until you attach replacements. The original files are preserved.'}</p>}
    <h3>Media and documents</h3>
    <p className={css.muted}>Drag a file into its matching area or click Choose file. Maximum 50 MB per file. A new project is automatically saved as a draft on the first upload (enter a title first). Uploaded files are saved privately; publish only when ready. For a published project, save as draft before replacing media.</p>
    {Object.entries(specs).map(([k,v])=>{
      const path=editor[assetFields[k]],info=fileState[k],disabled=busy||editor.status==='published';
      return <div className={css.file} key={k}>
        <label className={css.dropZone} data-hover={hover===k} data-disabled={disabled}
          onDragOver={e=>{e.preventDefault();e.stopPropagation();e.dataTransfer.dropEffect=disabled?'none':'copy';if(!disabled)setHover(k)}}
          onDragLeave={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHover(null)}}
          onDrop={e=>dropFile(e,k)}>
          <strong>{v.name}</strong>
          <span className={css.dropHint}>Drop file here</span>
          <span className={css.muted}>{v.extensions.map(x=>x.toUpperCase()).join(' · ')} · Max 50 MB</span>
          <input type="file" aria-label={'Choose '+v.name} disabled={disabled} accept={v.extensions.map(e=>'.'+e).join(',')} onChange={e=>{const files=Array.from(e.target.files||[]);e.target.value='';upload(k,files)}}/>
        </label>
        {info?.phase==='uploading'&&<p className={css.uploadStatus} role="status">Uploading and saving {info.name}…</p>}
        {info?.phase==='error'&&<p className={css.fileError} role="alert">{info.name}: {info.message}</p>}
        {path&&<div className={css.attachment}><span className={css.fileSaved}>✓ {fileNames[path]||('Saved file · '+path.split('.').pop().toUpperCase())} <small>Attached</small></span><button disabled={disabled} onClick={()=>{field(assetFields[k],null);fileFeedback(k,null);setMessage('Reference removed in editor. Save draft to keep this change.')}}>Remove reference</button></div>}
        {info?.phase==='saved'&&path&&<p className={css.fileSaved} role="status">Upload complete — attached and saved.</p>}
      </div>
    })}

    {v2&&<fieldset className={css.group} disabled={busy||editor.status==='published'}><legend>{editor.section==='research'?'Research images & infographics':'Product images & design gallery'}</legend>
      <label className={css.dropZone} onDragOver={e=>{e.preventDefault();e.stopPropagation()}} onDrop={e=>{e.preventDefault();e.stopPropagation();if(!busy&&editor.status!=='published')uploadGallery(Array.from(e.dataTransfer.files))}}><strong>{editor.section==='research'?'Drop research images here':'Drop product images here'}</strong><span>JPG · PNG · WebP · Up to 12 images</span><input type="file" multiple accept=".jpg,.jpeg,.png,.webp" onChange={e=>{const f=Array.from(e.target.files);e.target.value='';uploadGallery(f)}}/></label>
      {fileState.gallery?.phase==='uploading'&&<p role="status">Uploading {fileState.gallery.name}…</p>}
      {fileState.gallery?.phase==='saved'&&<p role="status">Images attached.</p>}
      {fileState.gallery?.phase==='error'&&<p role="alert">{fileState.gallery.message}</p>}
      {(editor.gallery||[]).map((g,i)=><div className={css.galleryRow} key={g.path}><strong>{g.name}</strong><label>Image caption<textarea rows={2} maxLength={1000} value={g.caption} onChange={e=>field('gallery',editor.gallery.map((x,j)=>j===i?{...x,caption:e.target.value}:x))}/></label><div className={css.galleryActions}>
        <button disabled={i===0} onClick={()=>{const rows=[...editor.gallery];[rows[i-1],rows[i]]=[rows[i],rows[i-1]];field('gallery',rows)}}>Move up</button>
        <button disabled={i===editor.gallery.length-1} onClick={()=>{const rows=[...editor.gallery];[rows[i+1],rows[i]]=[rows[i],rows[i+1]];field('gallery',rows)}}>Move down</button>
        <button onClick={()=>field('gallery',editor.gallery.filter((_,j)=>i!==j))}>Remove</button>
        </div><label>Replace image<input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={e=>{const f=Array.from(e.target.files);e.target.value='';uploadGallery(f,i)}}/></label></div>)}
      <p className={css.muted}>Save draft to retain captions, ordering and removals. Original files are not deleted.</p>
    </fieldset>}
    {editor.section==='research'&&<fieldset className={css.group} disabled={busy||editor.status==='published'}><legend>Additional research reports & workbooks</legend>
      <label className={css.dropZone} onDragOver={e=>{e.preventDefault();e.stopPropagation()}} onDrop={e=>{e.preventDefault();e.stopPropagation();if(!busy&&editor.status!=='published')uploadDocuments(Array.from(e.dataTransfer.files))}}><strong>Drop PDF, XLSX or CSV files here</strong><span>Up to 12 additional documents · 50 MB each</span><input type="file" multiple accept=".pdf,.xlsx,.csv" onChange={e=>{const f=Array.from(e.target.files);e.target.value='';uploadDocuments(f)}}/></label>
      {fileState.documents?.phase==='uploading'&&<p role="status">Uploading {fileState.documents.name}…</p>}
      {fileState.documents?.phase==='saved'&&<p role="status">Documents attached.</p>}
      {fileState.documents?.phase==='error'&&<p role="alert">{fileState.documents.message}</p>}
      {(editor.documents||[]).map((d,i)=><div className={css.galleryRow} key={d.childId}><label>Document name<input maxLength={160} value={d.name} onChange={e=>field('documents',editor.documents.map((x,j)=>j===i?{...x,name:e.target.value}:x))}/></label><div className={css.galleryActions}><button onClick={()=>action(async()=>{const u=await signAsset(d.path,config,session,600);setMessage('Open the document using Preview content.');setPreview({documents:[{...d,url:u.href}]})})}>Preview document</button><button onClick={()=>field('documents',editor.documents.filter((_,j)=>i!==j))}>Remove</button></div><label>Replace document<input type="file" accept=".pdf,.xlsx,.csv" onChange={e=>{const f=Array.from(e.target.files);e.target.value='';uploadDocuments(f,i)}}/></label></div>)}
      <p className={css.muted}>Save draft to retain changes. Original dashboard files are preserved.</p>
    </fieldset>}
    {editor.section==='research'&&<><h3>Optional research chart</h3><label>Chart title<input disabled={busy} value={editor.chart_title||''} maxLength={160} onChange={e=>field('chart_title',e.target.value)}/></label><label>Unit<input disabled={busy} value={editor.chart_unit||''} maxLength={80} onChange={e=>field('chart_unit',e.target.value)}/></label><label>Source and context<textarea disabled={busy} maxLength={1000} value={editor.chart_source||''} onChange={e=>field('chart_source',e.target.value)}/></label><label>One label,value pair per line<textarea disabled={busy} value={chartText} rows={4} placeholder={'2024,25\n2025,31'} onChange={e=>setChartText(e.target.value)}/></label></>}
    {preview&&<div className={css.editor} aria-label="Draft content preview"><div className={css.row}><h3>Draft content preview</h3><button onClick={()=>setPreview(null)}>Close</button></div><h2>{editor.title}</h2><p>{editor.summary}</p>{(preview.cover||legacy(editor.legacy_slug)?.image)&&<img src={preview.cover||legacy(editor.legacy_slug)?.image} alt={editor.title} style={{maxWidth:'100%',maxHeight:360}}/>}{(preview.video||legacy(editor.legacy_slug)?.video)&&<video src={preview.video||legacy(editor.legacy_slug)?.video} controls preload="metadata" style={{maxWidth:'100%'}}/>}<p style={{whiteSpace:'pre-wrap'}}>{editor.details}</p><CaseStudySections section={editor.section} study={editor.case_study} gallery={preview.gallery||[]}/>{(preview.documents||[]).map(d=><p key={d.childId}><a href={d.url} target="_blank" rel="noreferrer">Open {d.name} ↗</a></p>)}{['pdf','excel','csv'].filter(k=>preview[k]).map(k=><p key={k}><a href={preview[k]} target="_blank" rel="noreferrer">Open {specs[k].name} ↗</a></p>)}</div>}
    <div className={css.actions}>
      <button disabled={busy} onClick={()=>action(async()=>{if(editor.section==='research')cleanResearchCharts(editor.case_study?.charts,true);const links={};for(const k of Object.keys(assetFields)){if(editor[assetFields[k]])links[k]=(await signAsset(editor[assetFields[k]],config,session,600)).href}links.gallery=await Promise.all(cleanGallery(editor.id,editor.gallery).map(async g=>({...g,url:(await signAsset(g.path,config,session,600)).href})));links.documents=await Promise.all(cleanDocuments(editor.id,editor.documents).map(async d=>({...d,url:(await signAsset(d.path,config,session,600)).href})));setPreview(links)})}>Preview content</button>
      <button disabled={busy} onClick={()=>action(()=>save('draft'))}>Save draft{editor.status==='published'?' / unpublish':''}</button>
      <button className={css.primary} disabled={busy} onClick={()=>{if(window.confirm('Publish this project and its attached files publicly on the Museum website?'))action(()=>save('published'))}}>Publish / update</button>
      {editor.id&&<button disabled={busy} onClick={()=>{if(window.confirm('Archive this project? It will be hidden from public listings.'))action(()=>save('archived'))}}>Archive</button>}
      {editor.status==='published'&&editor.id&&<a href={'/portfolio/'+editor.section+'/'+editor.id} target="_blank" rel="noreferrer">View public project ↗</a>}
    </div>
  </>}</section></div>}
 </main>
}
