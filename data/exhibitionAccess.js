// Remove a restriction only when the corresponding immersive chapters are ready.
export const overviewOnly = {
  "museum-of-digital-infinity": "Museum portfolio · Chapters in development",
  "ai-prompt-builder": "Tool concept · Chapters in development",
  "memory-loom": "Journaling concept · Chapters in development",
  "luxury-resort": "AI advertising · Chapters in development",
};

export const timelines = ["Yesterday", "Today", "Tomorrow"];

const yesterdayProjects = [
  "nefertiti-royale",
  "glamour-dubai",
  "blue-sapphire",
  "luxury-resort",
];

const futureProjects = [
  "gastrosphere",
  "estatevision",
  "personalab",
  "commerce-beyond",
  "motionverse",
  "brandflow-ai",
];

export function exhibitionTimeline(slug) {
  if (yesterdayProjects.includes(slug)) return "Yesterday";
  if (futureProjects.includes(slug)) return "Tomorrow";
  return "Today";
}
