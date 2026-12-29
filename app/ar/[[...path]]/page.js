import {redirect} from 'next/navigation';
export default async function LegacyArabic({params,searchParams}){
 const {path=[]}=await params;
 const q=await searchParams;
 const query=new URLSearchParams();
 for(const [k,v] of Object.entries(q||{}))if(typeof v==='string')query.set(k,v);
 query.set('lang','ar');
 if(path[0]==='research'&&['automotive','gold','crypto'].includes(path[1])){
  query.set('study',path[1]);redirect('/research/dubai-market-intelligence.html?'+query);
 }
 redirect('/'+path.map(encodeURIComponent).join('/')+'?'+query);
}
