// Keep every CMS creative project in the same visual hierarchy as the original campaigns.
export function creativePresentation(project) {
 const data=project.case_study||{};
 const crimson=/^crimson\s+legacy$/i.test(String(project.title||'').trim());
 const industry=String(data.industry||'').trim()||(crimson?'Luxury Automotive':'Digital campaigns and creative production');
 const tagline=String(data.tagline||'').trim()||(crimson?'Power. Passion. Prestige.':'');
 const arabic={...data.arabic};
 if(crimson&&!String(data.industry||'').trim()&&!arabic.industry)arabic.industry='السيارات الفاخرة';
 if(crimson&&!String(data.tagline||'').trim()&&!arabic.tagline)arabic.tagline='القوة. الشغف. المكانة.';
 // Only remove a redundant title + tagline at the start of the card summary;
 // the full original summary stays in storage and on the detail page.
 let overview=project.summary||'';
 if(tagline&&project.title){
  const prefix=project.title.trim()+' — '+tagline;
  if(overview.toLowerCase().startsWith(prefix.toLowerCase())&&/\s/.test(overview.charAt(prefix.length)))overview=overview.slice(prefix.length).trimStart();
 }
 return {industry,tagline,overview,arabic};
}
