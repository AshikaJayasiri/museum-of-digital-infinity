'use client';
import {fields,calendarFields,kpiFields} from '../../lib/case-study';
import css from './admin.module.css';
export default function CaseEditor({section,value={},onChange,disabled}){
 const update=(k,v)=>onChange({...value,[k]:v});
 return <fieldset disabled={disabled} className={css.group}><legend>Case study details</legend>
 {(fields[section]||[]).map(([k,label])=><label key={k}>{label}<textarea rows={k==='script'?8:3} maxLength={20000} value={value[k]||''} onChange={e=>update(k,e.target.value)}/></label>)}
 {section==='creative'&&[['calendar','Proposed social media calendar',calendarFields],['kpis','Proposed measurement strategy',kpiFields]].map(([k,label,keys])=><div key={k}><h3>{label}</h3>{(value[k]||[]).map((row,i)=><div key={i} className={css.group}>{keys.map(key=><label key={key}>{key.toUpperCase()}<textarea rows={key==='caption'?3:1} maxLength={2000} value={row[key]||''} onChange={e=>update(k,value[k].map((r,j)=>j===i?{...r,[key]:e.target.value}:r))}/></label>)}<button type="button" onClick={()=>update(k,value[k].filter((_,j)=>j!==i))}>Remove entry</button></div>)}<button type="button" disabled={(value[k]||[]).length>=20} onClick={()=>update(k,[...(value[k]||[]),{}])}>＋ Add entry</button></div>)}
 </fieldset>
}
