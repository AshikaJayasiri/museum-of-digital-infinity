
import {T as MuseumText} from "../LanguageSwitch";
import Link from "next/link";
import MotionGallery from "../../components/MotionGallery";
import "../exhibitions/exhibitions.css";
import "./motion.css";

export const metadata = {
  title: "The Motion Gallery | Ashika N. Jayasiri",
};

export default function MotionGalleryPage() {
  return (
    <main className="exhibition-gallery motion-gallery">
      <div className="cosmic-background" aria-hidden="true" />
      <header className="gallery-header">
        <Link href="/" className="gallery-logo">
          <img src="/images/museum-logo.png" alt="Museum of Digital Infinity" />
        </Link>
        <nav>
          <Link href="/"><MuseumText>{"Museum"}</MuseumText></Link>
          <Link href="/exhibitions"><MuseumText>{"Exhibitions"}</MuseumText></Link>
          <Link href="/creative-studio"><MuseumText>{"Creative Studio"}</MuseumText></Link>
          <Link href="/#contact"><MuseumText>{"Contact"}</MuseumText></Link>
        </nav>
      </header>
      <section className="gallery-intro">
        <p className="gallery-eyebrow"><MuseumText>{"ASHIKA N. JAYASIRI"}</MuseumText></p>
        <h1><MuseumText>{"The Motion Gallery"}</MuseumText></h1>
        <p className="gallery-philosophy"><MuseumText>{"Where Creativity Comes to Life."}</MuseumText></p>
      </section>
      <MotionGallery />
    </main>
  );
}

