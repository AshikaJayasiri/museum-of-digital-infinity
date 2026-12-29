'use client';
import {T as MuseumText} from "../../../LanguageSwitch";

import {useState} from 'react';
const labels={pdf:'PDF report / detail sheet',excel:'Excel workbook',csv:'CSV dataset'};
function parseCsv(text){
 const rows=[];let row=[],field='',quoted=false;
 for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++}else quoted=!quoted}else if(!quoted&&c===','){row.push(field);field=''}else if(!quoted&&(c==='\n'||c==='\r')){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);rows.push(row);if(rows.length>=201)return rows;row=[];field=''}else field+=c}
 if(field||row.length)rows.push([...row,field]);return rows;
}
async function parseXlsx(bytes){
 // Read the ZIP central directory, then decompress only small XML entries.
 const b=new Uint8Array(bytes),v=new DataView(bytes);let end=-1;
 for(let i=b.length-22;i>=Math.max(0,b.length-65557);i--)if(v.getUint32(i,true)===0x06054b50){end=i;break}
 if(end<0)throw Error('Not a supported XLSX workbook.');
 const count=v.getUint16(end+10,true),files=new Map(),decode=new TextDecoder();let p=v.getUint32(end+16,true);
 if(count>1500)throw Error('Workbook contains too many files.');
 for(let i=0;i<count;i++){if(p+46>b.length||v.getUint32(p,true)!==0x02014b50)throw Error('Invalid ZIP directory.');const method=v.getUint16(p+10,true),compressed=v.getUint32(p+20,true),size=v.getUint32(p+24,true),n=v.getUint16(p+28,true),extra=v.getUint16(p+30,true),comment=v.getUint16(p+32,true),offset=v.getUint32(p+42,true);const name=decode.decode(b.slice(p+46,p+46+n));files.set(name,{method,compressed,size,offset});p+=46+n+extra+comment;}
 async function xml(name){const f=files.get(name);if(!f)return null;if(f.size>4*1024*1024||f.offset+30>b.length)throw Error('Worksheet preview exceeds size limit.');const start=f.offset+30+v.getUint16(f.offset+26,true)+v.getUint16(f.offset+28,true);if(start+f.compressed>b.length)throw Error('Invalid file entry.');let out=b.slice(start,start+f.compressed);
  if(f.method===8){const reader=new Blob([out]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();const chunks=[];let size=0;while(true){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>4*1024*1024){await reader.cancel();throw Error('Worksheet too large.')}chunks.push(value)}out=new Uint8Array(await new Blob(chunks).arrayBuffer())}else if(f.method!==0)throw Error('Unsupported worksheet compression.');
  const doc=new DOMParser().parseFromString(decode.decode(out),'application/xml');if(doc.getElementsByTagName('parsererror').length)throw Error('Invalid worksheet XML.');return doc;
 }
 const all=(node,name)=>Array.from(node?.getElementsByTagNameNS('*',name)||[]);
 const workbook=await xml('xl/workbook.xml'),rels=await xml('xl/_rels/workbook.xml.rels'),strings=await xml('xl/sharedStrings.xml');
 const shared=all(strings,'si').map(e=>all(e,'t').map(t=>t.textContent).join(''));
 const names=all(workbook,'sheet').slice(0,20);const sheets=[];
 for(const sheet of names){
  const id=sheet.getAttribute('r:id')||sheet.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');
  const rel=all(rels,'Relationship').find(r=>r.getAttribute('Id')===id);const target=rel?.getAttribute('Target');if(!target||target.includes('..')||rel.getAttribute('TargetMode')==='External')continue;
  const doc=await xml(target.startsWith('/')?target.slice(1):'xl/'+target);if(!doc)continue;
  const rows=all(doc,'row').slice(0,201).map(row=>{
   const cells=[];for(const c of all(row,'c').slice(0,40)){const ref=c.getAttribute('r')||'A1';const col=(ref.match(/^[A-Z]+/)||['A'])[0].split('').reduce((a,x)=>a*26+x.charCodeAt(0)-64,0)-1;if(col>=40)continue;
    const type=c.getAttribute('t'),val=all(c,'v')[0]?.textContent||'',formula=all(c,'f')[0]?.textContent;cells[col]=type==='s'?shared[Number(val)]||'':type==='inlineStr'?all(c,'t').map(t=>t.textContent).join(''):formula&&!val?'='+formula:val}
   return Array.from({length:cells.length},(_,i)=>cells[i]||'')
  });sheets.push({name:sheet.getAttribute('name')||'Worksheet',rows});
 }
 if(!sheets.length)throw Error('No readable worksheets.');return sheets;
}
export default function DocumentPreview({docs}){
 const [active,setActive]=useState(null),[sheets,setSheets]=useState([]),[index,setIndex]=useState(0),[error,setError]=useState(''),[loading,setLoading]=useState(false);
 async function open(doc){setActive(doc);setSheets([]);setError('');setIndex(0);if(doc.kind==='pdf')return;setLoading(true);
 try{const res=await fetch(doc.url+'?preview=1',{cache:'no-store'});if(!res.ok)throw Error('Preview unavailable or exceeds 8 MB. You can download the document.');setSheets(doc.kind==='csv'?[{name:'CSV',rows:parseCsv(await res.text())}]:await parseXlsx(await res.arrayBuffer()))}catch(e){setError(e.message)}finally{setLoading(false)}}
 const rows=sheets[index]?.rows||[];
 return <div><div style={{display:'flex',gap:12,flexWrap:'wrap'}}>{docs.map(d=><button key={d.url} disabled={loading} onClick={()=>open(d)} style={{color:'#d9b773',border:'1px solid #d9b773',background:'#111c2b',padding:'12px 16px',borderRadius:5,cursor:'pointer'}}><MuseumText>{"View "}</MuseumText><MuseumText>{d.name||labels[d.kind]}</MuseumText></button>)}</div>
 {active&&<section aria-label={'Preview '+labels[active.kind]} style={{marginTop:20,border:'1px solid #34465d',padding:16,borderRadius:6}}>
 <div style={{display:'flex',gap:16,flexWrap:'wrap',alignItems:'center',justifyContent:'space-between'}}><h3><MuseumText>{active.name||labels[active.kind]}</MuseumText></h3><a href={active.url+'?download=1'}><MuseumText>{"Download "}</MuseumText><MuseumText>{active.kind.toUpperCase()}</MuseumText> ↓</a><button disabled={loading} onClick={()=>setActive(null)}><MuseumText>{"Close ×"}</MuseumText></button></div>
 {loading&&<p role="status"><MuseumText>{"Loading preview…"}</MuseumText></p>}{error&&<p role="alert"><MuseumText>{error}</MuseumText></p>}
 {active.kind==='pdf'&&<><p><MuseumText>{"Browser PDF preview"}</MuseumText></p><iframe src={active.url} title="PDF preview" referrerPolicy="no-referrer" style={{width:'100%',height:'72vh',border:0,background:'#fff'}}/><a href={active.url} target="_blank" rel="noreferrer"><MuseumText>{"Open PDF in new tab"}</MuseumText></a></>}
 {sheets.length>0&&<><label><MuseumText>{"Worksheet "}</MuseumText><select value={index} onChange={e=>setIndex(Number(e.target.value))}>{sheets.map((s,i)=><option value={i} key={i}>{s.name}</option>)}</select></label><p><MuseumText>{"Read-only values, up to 201 rows and 40 columns per worksheet. Formulas are not recalculated; workbook formatting and charts require download."}</MuseumText></p><div style={{overflow:'auto',maxHeight:'65vh'}}><table style={{borderCollapse:'collapse',minWidth:'100%'}}><tbody>{rows.map((row,i)=><tr key={i}>{row.slice(0,40).map((x,j)=><td key={j} style={{border:'1px solid #34465d',padding:9,whiteSpace:'pre-wrap'}}><MuseumText>{x}</MuseumText></td>)}</tr>)}</tbody></table></div></>}
 </section>}</div>
}

