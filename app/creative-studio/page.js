import { collections } from "./catalog";
import Studio from "./Studio";
import {readPublished,assetUrl} from "../../lib/museum-cms";
import CreativeHost from "./CreativeHost";

export const metadata = {
  title: "Creative Studio | Ashika N. Jayasiri",
  description: "Explore Ashika’s web projects, films, design work and Museum exhibitions.",
};

export default async function CreativeStudioPage() {
  const items = await readPublished('websites');
  const next = collections.map(group => group.name !== 'Website Development' ? group : {
    ...group, works: [...group.works, ...items.map(p => ({slug:p.id,title:p.title,status:'Website project',cover:assetUrl(p,'cover'),href:'/portfolio/websites/'+p.id,directHref:true})),
      {title:'All website projects',status:'Website Development',href:'/portfolio/websites',directHref:true}]
  });
  return <Studio collections={next}><CreativeHost /></Studio>;
}
