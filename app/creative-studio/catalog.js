import { exhibitions } from "../../data/exhibitions";
import { marketingCampaigns } from "../../data/marketingCampaigns";
import { nefertitiChapters } from "../../data/nefertitiChapters";
import { glamourChapters } from "../../data/glamourChapters";
import { joyfulCottageChapters } from "../../data/joyfulCottageChapters";
import { proBrandzChapters } from "../../data/proBrandzChapters";
import { ceylonChapters } from "../../data/ceylonChapters";

const chapters = {
  "nefertiti-royale": nefertitiChapters,
  "glamour-dubai": glamourChapters,
  "joyful-cottage": joyfulCottageChapters,
  "probrandz-photography": proBrandzChapters,
  "blue-sapphire": ceylonChapters,
};

// Scene films also appear in the immersive exhibitions, outside chapter data.
const films = {
  "museum-of-digital-infinity": ["/videos/museum-introduction.mp4"],
  "nefertiti-royale": ["videos/hero-optimized.mp4", "videos/royal-entrance.mp4",
    "videos/royal-grand-hall.mp4", "videos/royal-welcome.mp4", "videos/digital-exhibits.mp4"],
  "glamour-dubai": ["videos/welcome.mp4"],
  "joyful-cottage": ["Joyful Cottage Hero Page.mp4", "Welcome to Joyfull cottage.mp4"],
  "probrandz-photography": ["welcome.mp4"],
  "blue-sapphire": ["videos/final-commercial.mp4", "videos/entrance.mp4", "videos/grand-hall-welcome.mp4"],
};

const projects = exhibitions.map(({slug, title, cover, description, liveUrl, status, categories}) => {
  const base = '/exhibitions/' + slug + '/';
  const media = (films[slug] || []).map(file => ({
    video: file.startsWith('/') ? file : base + file,
    label: file.split('/').pop().replace(/\.mp4$/, '').replaceAll('-', ' '),
  }));
  const pictures = new Map();
  if (cover) pictures.set(cover, title);
  for (const chapter of chapters[slug] || []) {
    for (const item of [chapter, ...(chapter.designSheets || [])]) {
      if (item.image) pictures.set(item.image, item.alt || item.title);
    }
    for (const [file, label] of chapter.screenshots || []) pictures.set(base + file, label);
  }
  for (const [image, label] of pictures) media.push({image, label});
  return { title, description, liveUrl, status, categories, media, slug,
    cover: cover ? '/creative-studio/' + slug + '.webp' : '',
    href: '/exhibitions/' + slug };
}).sort((a,b) => Number(Boolean(b.cover)) - Number(Boolean(a.cover)));

const select = slugs => projects.filter(p => slugs.includes(p.slug));

export const collections = [
  { name: 'Website Development', works: select(['museum-of-digital-infinity', 'probrandz-photography', 'joyful-cottage', 'memory-loom']) },
  { name: 'AI Cinematic Films', works: select(['luxury-resort']) },
  { name: 'Brand & Visual Design', works: select(['nefertiti-royale', 'glamour-dubai', 'blue-sapphire']) },
  {
    name: 'Digital Marketing',
    works: marketingCampaigns.map(campaign => ({
      slug: campaign.slug,
      title: campaign.title,
      description: campaign.overview,
      status: 'Independent Concept Campaign',
      categories: ['Digital Marketing'],
      cover: campaign.image,
      href: '/digital-marketing/' + campaign.slug,
      media: [
        { image: campaign.image, label: 'Social Media Artwork' },
        ...(campaign.video ? [
          { video: campaign.video, label: 'Promotional Film' }
        ] : [])
      ]
    }))
  },
  { name: 'Museum Exhibitions', works: projects },
];
