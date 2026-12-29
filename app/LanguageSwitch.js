'use client';
import {createContext,useContext,useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
import {translate} from '../data/inlineArabic';
const LanguageContext=createContext('en');
export function T({children,arabic}){
 const language=useContext(LanguageContext);
 if(language!=='ar'||typeof children!=='string')return children;
 return arabic||translate(children);
}
export default function LanguageSwitch({children}){
 const path=usePathname()||'/';
 const [lang,setLang]=useState('en');
 useEffect(()=>{
  const query=new URLSearchParams(window.location.search).get('lang');
  let saved;try{saved=localStorage.getItem('museum-language')}catch{}
  const next=query==='ar'||query==='en'?query:saved==='ar'?'ar':'en';
  setLang(next);
  if(query==='ar'||query==='en')try{localStorage.setItem('museum-language',next)}catch{}
 },[]);
 useEffect(()=>{
  document.documentElement.lang=lang;
  // Keep the original museum's spatial layout; Arabic text follows its own bidi direction.
 },[lang]);
 function select(next){
  setLang(next);
  try{localStorage.setItem('museum-language',next)}catch{}
  const url=new URL(window.location.href);
  if(url.searchParams.has('lang')){url.searchParams.delete('lang');window.history.replaceState(window.history.state,'',url);}
 }
 return <LanguageContext.Provider value={lang}>{children}{!path.startsWith('/admin')&&<nav aria-label="Language / اللغة" dir="ltr" style={{position:'fixed',bottom:'max(12px, env(safe-area-inset-bottom))',left:'50%',transform:'translateX(-50%)',zIndex:10000,display:'flex',gap:3,padding:4,border:'1px solid #bca16c',borderRadius:24,background:'#0c1424',boxShadow:'0 3px 20px #0008',font:'600 14px Arial,sans-serif'}}>
 {['en','ar'].map(code=><button type="button" key={code} lang={code} aria-pressed={lang===code} onClick={()=>select(code)} style={{background:lang===code?'#d9ba7a':'transparent',color:lang===code?'#101521':'#eee3cb',padding:'8px 13px',borderRadius:20,border:0,cursor:'pointer',font:'inherit'}}>{code==='en'?'English':'العربية'}</button>)}
 </nav>}</LanguageContext.Provider>;
}
