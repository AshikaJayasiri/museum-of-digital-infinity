'use client';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
export default function LanguageSwitch(){
 const path=usePathname()||'/';const ar=path==='/ar'||path.startsWith('/ar/');const [query,setQuery]=useState('');
 useEffect(()=>{setQuery(window.location.search);document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';return()=>{document.documentElement.lang='en';document.documentElement.dir='ltr'}},[path,ar]);
 if(path.startsWith('/admin'))return null;
 const research=ar&&/^\/ar\/research\/(automotive|gold|crypto)$/.test(path);
 const original=research?'/research/dubai-market-intelligence.html?study='+path.split('/').pop():ar?(path.slice(3)||'/'):path;
 const arabic=ar?path:'/ar'+(path==='/'?'':path);
 return <nav aria-label="Language / اللغة" dir="ltr" style={{position:'fixed',bottom:'max(12px, env(safe-area-inset-bottom))',left:'50%',transform:'translateX(-50%)',zIndex:10000,display:'flex',gap:3,padding:4,border:'1px solid #bca16c',borderRadius:24,background:'#0c1424',boxShadow:'0 3px 20px #0008',font:'600 14px Arial,sans-serif'}}>
 {[[original+(research?'':query),'English','en',!ar],[arabic+query,'العربية','ar',ar]].map(([href,label,lang,active])=><a key={lang} href={href} lang={lang} hrefLang={lang} aria-current={active?'page':undefined} style={{background:active?'#d9ba7a':'transparent',color:active?'#101521':'#eee3cb',padding:'8px 13px',borderRadius:20,textDecoration:'none'}}>{label}</a>)}
 </nav>
}
