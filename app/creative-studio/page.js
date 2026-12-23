import { collections } from "./catalog";
import Studio from "./Studio";
import CreativeHost from "./CreativeHost";

export const metadata = {
  title: "Creative Studio | Ashika N. Jayasiri",
  description: "Explore Ashika’s web projects, films, design work and Museum exhibitions.",
};

export default function CreativeStudioPage() {
  return <Studio collections={collections}><CreativeHost /></Studio>;
}
