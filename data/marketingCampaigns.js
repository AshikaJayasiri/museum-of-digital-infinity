export const marketingCampaigns = [
  {
    slug: "beyond-the-blueprint",
    title: "Beyond the Blueprint",
    industry: "Luxury Real Estate",
    tagline: "Your Next Chapter Begins Here.",
    image: "/campaigns/beyond-the-blueprint.webp",
    video: "/campaigns/Beyond The Blue Print.mp4",
    overview: "An AI-assisted luxury property campaign inspired by Dubai's architectural elegance and aspirational lifestyle.",
    objective: "Build brand awareness and encourage property enquiries.",
    audience: "Luxury property buyers, investors and lifestyle-focused audiences in the UAE.",
    strategy: "Combine cinematic architecture, aspirational storytelling and refined visual composition to communicate the emotional value of luxury living.",
    instagram: "Your next chapter begins beyond the blueprint. Discover a vision of luxury living inspired by Dubai's extraordinary architecture.",
    facebook: "Experience the art of luxury living through a cinematic property marketing concept that brings architecture, lifestyle and imagination together.",
    cta: "Discover Your Dream Home",
    skills: ["Luxury Brand Positioning", "Visual Storytelling", "AI Creative Production", "Social Media Content"]
  },
  {
    slug: "roseloria",
    title: "ROSÉLORIA — A Drop of Paradise",
    industry: "Beauty & Fragrance",
    tagline: "Unveil Your Elegance, One Drop at a Time.",
    image: "/campaigns/roseloria.webp",
    video: "/advertisements/Rose Purfume.mp4",
    overview: "A romantic fragrance campaign combining floral imagery, elegant product presentation and cinematic storytelling.",
    objective: "Build fragrance awareness and encourage product discovery.",
    audience: "Fragrance enthusiasts, beauty consumers and luxury gifting audiences.",
    strategy: "Use soft rose tones, sensory imagery and emotional storytelling to create a distinctive fragrance identity.",
    instagram: "A touch of luxury. A hint of nature. A world of beauty in every drop. Discover ROSÉLORIA.",
    facebook: "Step into a world of floral elegance with ROSÉLORIA — a fragrance campaign inspired by beauty, romance and timeless sophistication.",
    cta: "Discover the Fragrance",
    skills: ["Product Advertising", "Brand Storytelling", "Visual Identity", "Creative Copywriting"]
  },
  {
    slug: "nefertiti-royale",
    title: "Nefertiti Royale — The Essence of Royalty",
    industry: "Luxury Fragrance",
    tagline: "Inspired by an Eternal Legacy.",
    image: "/campaigns/nefertiti-royale.webp",
    video: "/exhibitions/nefertiti-royale/videos/hero-optimized.mp4",
    overview: "An Egyptian-inspired luxury fragrance campaign exploring royalty, heritage and timeless elegance.",
    objective: "Establish a distinctive premium fragrance identity and encourage brand discovery.",
    audience: "Luxury fragrance collectors, premium beauty consumers and niche perfume enthusiasts.",
    strategy: "Combine Egyptian-inspired symbolism, gold accents and cinematic luxury storytelling to create an immersive brand narrative.",
    instagram: "Inspired by an eternal legacy. Discover the essence of royalty with Nefertiti Royale.",
    facebook: "Ancient inspiration meets contemporary luxury in a fragrance concept celebrating elegance, heritage and timeless identity.",
    cta: "Discover Royal Elegance",
    skills: ["Luxury Branding", "Art Direction", "Brand Narrative", "Social Media Strategy"]
  },
  {
    slug: "beyond-time",
    title: "Beyond Time — The Art of Time",
    industry: "Luxury Watches",
    tagline: "Every Second Tells a Story.",
    image: "/campaigns/beyond-time.webp",
    video: "/advertisements/Beyond Time.mp4",
    overview: "A cinematic luxury watch campaign celebrating craftsmanship, precision and the emotional significance of time.",
    objective: "Strengthen premium brand perception and encourage product interest.",
    audience: "Watch enthusiasts, luxury lifestyle consumers and premium accessory buyers.",
    strategy: "Highlight intricate details, dramatic lighting and gold textures through cinematic product storytelling.",
    instagram: "Every second tells a story. Discover the beauty that exists beyond time.",
    facebook: "Explore the art of time through a cinematic campaign celebrating precision, craftsmanship and timeless elegance.",
    cta: "Discover Timeless Elegance",
    skills: ["Cinematic Advertising", "Product Storytelling", "Luxury Art Direction", "Creative Strategy"]
  },
  {
    slug: "dubai-beyond-the-frame",
    title: "Dubai — Beyond the Frame",
    industry: "Photography & Personal Branding",
    tagline: "Your Vision. Your Story. Your Digital Portfolio.",
    image: "/campaigns/dubai-beyond-the-frame.webp",
    video: "/advertisements/Dubai-Beyond-the-Frame-Facebook-Reel.mp4",
    overview: "A conceptual personal branding campaign demonstrating how photographers can present their creative identity through digital portfolios.",
    objective: "Generate awareness of digital portfolio design and encourage service enquiries.",
    audience: "Photographers, independent creatives and personal brands.",
    strategy: "Connect visual storytelling with digital portfolio presentation, using Dubai-inspired imagery and a clear service-focused message.",
    instagram: "Your vision deserves more than a frame. Give your creative story a digital home.",
    facebook: "Discover how photography and digital design can work together to communicate a distinctive creative identity and professional portfolio.",
    cta: "Explore Your Digital Potential",
    skills: ["Personal Branding", "Digital Portfolio Concepts", "Social Media Advertising", "Visual Communication"]
  }
];

export function getCampaign(slug) {
  return marketingCampaigns.find(campaign => campaign.slug === slug);
}

export function getContentCalendar(campaign) {
  return [
    {
      day: "Monday",
      platform: "Instagram",
      format: "Feed Post",
      topic: "Campaign Introduction",
      objective: "Brand Awareness",
      caption: campaign.instagram,
      cta: campaign.cta
    },
    {
      day: "Wednesday",
      platform: "Instagram & Facebook",
      format: campaign.video ? "Promotional Video" : "Visual Post",
      topic: "Brand Storytelling",
      objective: "Audience Engagement",
      caption: campaign.facebook,
      cta: campaign.cta
    },
    {
      day: "Friday",
      platform: "Instagram Stories",
      format: "Proposed Story Adaptation",
      topic: "Campaign Reminder",
      objective: "Encourage Discovery",
      caption: campaign.tagline,
      cta: campaign.cta
    }
  ];
}
