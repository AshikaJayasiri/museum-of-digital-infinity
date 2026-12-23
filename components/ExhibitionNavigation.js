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
      <p className="exhibit-navigation-heading">
        CONTINUE YOUR JOURNEY
      </p>

      <nav aria-label="Exhibition navigation">

        {previous ? (
          <Link href={`/exhibitions/${previous.slug}?era=${era}`}>
            <span>← Previous Exhibit</span>
            <small>{previous.title}</small>
          </Link>
        ) : (
          <span className="exhibit-nav-disabled">
            Beginning of the Journey
          </span>
        )}

        <Link href={`/exhibitions?era=${era}`}>
          <span>◇ Back to Gallery</span>
          <small>Explore All Exhibitions</small>
        </Link>

        {next ? (
          <Link href={`/exhibitions/${next.slug}?era=${era}`}>
            <span>Next Exhibit →</span>
            <small>{next.title}</small>
          </Link>
        ) : (
          <span className="exhibit-nav-disabled">
            Beyond the Horizon
          </span>
        )}

      </nav>

      <p className="exhibit-navigation-signature">
        One Soul. Different Identities.
      </p>
    </footer>
  );
}
