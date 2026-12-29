
import {T as MuseumText} from "../app/LanguageSwitch";
import Link from "next/link";
import { exhibitions } from "../data/exhibitions";
import "./ExhibitionNavigation.css";

export default function ExhibitionNavigation({ slug, era }) {
  const ordered = [...exhibitions].sort(
    (a, b) => Number(a.id) - Number(b.id)
  );

  const index = ordered.findIndex(
    (project) => project.slug === slug
  );

  if (index === -1) return null;

  const previous = ordered[index - 1];
  const next = ordered[index + 1];

  return (
    <footer className="exhibit-navigation">
      <p className="exhibit-navigation-heading"><MuseumText>{"CONTINUE YOUR JOURNEY"}</MuseumText></p>

      <nav aria-label="Exhibition navigation">

        {previous ? (
          <Link href={`/exhibitions/${previous.slug}?era=${era}`}>
            <span><MuseumText>{"← Previous Exhibit"}</MuseumText></span>
            <small><MuseumText>{previous.title}</MuseumText></small>
          </Link>
        ) : (
          <span className="exhibit-nav-disabled"><MuseumText>{"Beginning of the Journey"}</MuseumText></span>
        )}

        <Link href={`/exhibitions?era=${era}`}>
          <span><MuseumText>{"◇ Back to Gallery"}</MuseumText></span>
          <small><MuseumText>{"Explore All Exhibitions"}</MuseumText></small>
        </Link>

        {next ? (
          <Link href={`/exhibitions/${next.slug}?era=${era}`}>
            <span><MuseumText>{"Next Exhibit →"}</MuseumText></span>
            <small><MuseumText>{next.title}</MuseumText></small>
          </Link>
        ) : (
          <span className="exhibit-nav-disabled"><MuseumText>{"Beyond the Horizon"}</MuseumText></span>
        )}

      </nav>

      <p className="exhibit-navigation-signature"><MuseumText>{"One Soul. Different Identities."}</MuseumText></p>
    </footer>
  );
}

