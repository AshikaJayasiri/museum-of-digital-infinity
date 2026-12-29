'use client';
import {useState} from 'react';
import css from './admin.module.css';
import {sections,assetFields,encodePath,rest,safeHttps,signAsset} from '../../lib/museum-cms';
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
 const [preview,setPreview]=useState(null);
 const [session,setSession]=useState(null),[email,setEmail]=useState(''),[pw,setPw]=useState('');
 const [list,setList]=useState([]),[editor,setEditor]=useState(null),[chartText,setChartText]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[error,setError]=useState(''),[filter,setFilter]=useState('all');
 async function action(fn){setBusy(true);setError('');setMessage('');try{await fn()}catch(e){setError(e.message==='CMS request failed (401)'?'Session expired. Save your text locally, sign out and sign in again.':e.message||'Request failed.')}finally{setBusy(false)}}
 async function load(token){const r=await rest('/rest/v1/cms_projects?select=*&order=updated_at.desc&limit=500',config,{token});setList(await r.json())}
 async function login(e){e.preventDefault();await action(async()=>{const r=await rest('/auth/v1/token?grant_type=password',config,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password:pw})});const s=await r.json();if(!s.access_token)throw Error('Login failed');const check=await rest('/rest/v1/rpc/cms_is_admin',config,{token:s.access_token,method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});if(await check.json()!==true)throw Error('This account is not an approved Museum administrator.');await load(s.access_token);setSession(s.access_token);setPw('');setMessage('Signed in.')});setPw('')}
 function edit(p){setPreview(null);setEditor({...p});setChartText((p.chart_data||[]).map(x=>x.label+','+x.value).join('\n'));setMessage('');setError('')}
 function field(n,v){setPreview(null);setEditor(p=>({...p,[n]:v}))}
 async function save(status){
  const p=editor;if(!p.title.trim())throw Error('A title is required.');const live=p.live_url?.trim()?safeHttps(p.live_url.trim()):null;if(p.live_url?.trim()&&!live)throw Error('Use a valid HTTPS website URL.');
  const chart_data=chartRows(chartText);if(chart_data.length&&(!p.chart_title?.trim()||!p.chart_source?.trim()))throw Error('Charts require a title and source.');
  const data={section:p.section,title:p.title.trim(),summary:p.summary||'',details:p.details||'',live_url:live,chart_title:p.chart_title||'',chart_unit:p.chart_unit||'',chart_source:p.chart_source||'',chart_data,status,updated_at:new Date().toISOString()};
  if(status==='published'&&!p.summary.trim())throw Error('A public project requires a short summary.');
  if(p.id){for(const f of Object.values(assetFields))data[f]=p[f]||null;}
  const r=await rest('/rest/v1/cms_projects'+(p.id?'?id=eq.'+p.id:''),config,{token:session,method:p.id?'PATCH':'POST',headers:{'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(data)});
  const saved=(await r.json())[0];if(!saved)throw Error('Project not saved. Check permissions.');edit(saved);await load(session);setMessage(status==='published'?'Published — visible in Museum.':status==='archived'?'Archived — removed from the public listings.':'Draft saved.');
 }
 async function upload(kind,file){if(!file)return;await action(async()=>{
  if(!editor.id)throw Error('Save a draft before uploading.');
  if(editor.status==='published')throw Error('Unpublish to draft before replacing files.');
  const spec=specs[kind],ext=file.name.split('.').pop().toLowerCase(),i=spec.extensions.indexOf(ext);if(i<0)throw Error('Unsupported file type.');
  if(!file.size||file.size>50*1024*1024)throw Error('File must be between 1 byte and 50 MB. For large videos, compress first.');
  const path=editor.id+'/'+crypto.randomUUID()+'.'+ext;
  await rest('/storage/v1/object/museum-cms/'+encodePath(path),config,{token:session,method:'POST',headers:{'Content-Type':spec.mimes[i],'x-upsert':'false'},body:file});
  field(assetFields[kind],path);setMessage(spec.name+' uploaded privately. Save draft to attach it, then publish when ready.');
 })}
 if(!config)return <main className={css.root}><h1>Museum CMS</h1><p>CMS is not configured. Add the Supabase public URL and publishable key to Vercel, then redeploy.</p><a href="/">Return to Museum</a></main>;
 return <main className={css.root}>
  <header className={css.header}><div><p className={css.kicker}>THE MUSEUM OF DIGITAL INFINITY</p><h1>Content Management</h1></div><div><a href="/">View Museum</a>{session&&<button disabled={busy} onClick={()=>action(async()=>{try{await rest('/auth/v1/logout',config,{token:session,method:'POST'})}catch{}finally{setSession(null);setEditor(null);setPreview(null);setList([]);setMessage('Signed out');setError('')}})}>Sign out</button>}</div></header>
  {error&&<p role="alert" className={css.error}>{error}</p>}{message&&<p role="status" className={css.message}>{message}</p>}
  {!session?<form className={css.login} onSubmit={login}><h2>Administrator sign in</h2><label>Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="username"/></label><label>Password<input required type="password" value={pw} onChange={e=>setPw(e.target.value)} autoComplete="current-password"/></label><button disabled={busy} className={css.primary}>Sign in</button><p>Only accounts approved in the Museum CMS administrator list can make changes.</p></form>:
  <div className={css.workspace}><aside className={css.sidebar}>
    <button className={css.primary} disabled={busy} onClick={()=>edit(blank)}>＋ Add new project</button>
    <label>Collection<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All collections</option>{Object.entries(sections).map(([k,v])=><option key={k} value={k}>{v.title}</option>)}</select></label>
    <button disabled={busy} onClick={()=>action(()=>load(session))}>Refresh projects</button>
    <p className={css.muted}>{list.length} CMS projects · Original Museum projects remain separate.</p>
    {list.filter(p=>filter==='all'||p.section===filter).map(p=><button disabled={busy} className={css.project} key={p.id} onClick={()=>edit(p)} aria-current={editor?.id===p.id?'true':undefined}><strong>{p.title}</strong><small>{sections[p.section]?.title} · {p.status}</small></button>)}
  </aside>
  <section className={css.editor}>{!editor?<><h2>Choose or create a project</h2><p>Manage new research, creative campaigns and website projects individually.</p></>:<>
    <div className={css.row}><h2>{editor.id?'Edit project':'New project'}</h2><span className={css.status}>{editor.status}</span></div>
    <label>Collection<select disabled={busy} value={editor.section} onChange={e=>field('section',e.target.value)}>{Object.entries(sections).map(([k,v])=><option key={k} value={k}>{v.title}</option>)}</select></label>
    <label>Title<input maxLength={160} value={editor.title} onChange={e=>field('title',e.target.value)}/></label>
    <label>Short summary<textarea maxLength={600} rows={3} value={editor.summary} onChange={e=>field('summary',e.target.value)}/></label>
    <label>Project details<textarea maxLength={20000} rows={9} value={editor.details} onChange={e=>field('details',e.target.value)}/></label>
    <label>External website / project link (optional)<input type="url" placeholder="https://…" value={editor.live_url||''} onChange={e=>field('live_url',e.target.value)}/></label>
    <h3>Media and documents</h3><p className={css.muted}>Save a draft first. Files are private until publication. Maximum 50 MB per file. For a published project, save as draft before replacing media.</p>
    {Object.entries(specs).map(([k,v])=><div className={css.file} key={k}><label>{v.name}<input type="file" disabled={busy||!editor.id||editor.status==='published'} accept={v.extensions.map(e=>'.'+e).join(',')} onChange={e=>{const f=e.target.files?.[0];e.target.value='';upload(k,f)}}/></label>{editor[assetFields[k]]&&<div><small>File attached / selected</small><button disabled={busy||editor.status==='published'} onClick={()=>field(assetFields[k],null)}>Remove reference</button></div>}</div>)}
    {editor.section==='research'&&<><h3>Optional research chart</h3><label>Chart title<input value={editor.chart_title||''} maxLength={160} onChange={e=>field('chart_title',e.target.value)}/></label><label>Unit<input value={editor.chart_unit||''} maxLength={80} onChange={e=>field('chart_unit',e.target.value)}/></label><label>Source and context<textarea maxLength={1000} value={editor.chart_source||''} onChange={e=>field('chart_source',e.target.value)}/></label><label>One label,value pair per line<textarea value={chartText} rows={4} placeholder={'2024,25\n2025,31'} onChange={e=>setChartText(e.target.value)}/></label></>}
    {preview&&<div className={css.editor} aria-label="Draft content preview"><div className={css.row}><h3>Draft content preview</h3><button onClick={()=>setPreview(null)}>Close</button></div><h2>{editor.title}</h2><p>{editor.summary}</p>{preview.cover&&<img src={preview.cover} alt={editor.title} style={{maxWidth:'100%',maxHeight:360}}/>}{preview.video&&<video src={preview.video} controls preload="metadata" style={{maxWidth:'100%'}}/>}<p style={{whiteSpace:'pre-wrap'}}>{editor.details}</p>{['pdf','excel','csv'].filter(k=>preview[k]).map(k=><p key={k}><a href={preview[k]} target="_blank" rel="noreferrer">Open {specs[k].name} ↗</a></p>)}</div>}
    <div className={css.actions}>
      <button disabled={busy} onClick={()=>action(async()=>{const links={};for(const k of Object.keys(assetFields)){if(editor[assetFields[k]])links[k]=(await signAsset(editor[assetFields[k]],config,session,600)).href}setPreview(links)})}>Preview content</button>
      <button disabled={busy} onClick={()=>action(()=>save('draft'))}>Save draft{editor.status==='published'?' / unpublish':''}</button>
      <button className={css.primary} disabled={busy} onClick={()=>{if(window.confirm('Publish this project and its attached files publicly on the Museum website?'))action(()=>save('published'))}}>Publish / update</button>
      {editor.id&&<button disabled={busy} onClick={()=>{if(window.confirm('Archive this project? It will be hidden from public listings.'))action(()=>save('archived'))}}>Archive</button>}
      {editor.status==='published'&&editor.id&&<a href={'/portfolio/'+editor.section+'/'+editor.id} target="_blank" rel="noreferrer">View public project ↗</a>}
    </div>
  </>}</section></div>}
 </main>
}
