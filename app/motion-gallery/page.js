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
          <Link href="/">Museum</Link>
          <Link href="/exhibitions">Exhibitions</Link>
          <Link href="/creative-studio">Creative Studio</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </header>
      <section className="gallery-intro">
        <p className="gallery-eyebrow">ASHIKA N. JAYASIRI</p>
        <h1>The Motion Gallery</h1>
        <p className="gallery-philosophy">Where Creativity Comes to Life.</p>
      </section>
      <MotionGallery />
    </main>
  );
}
