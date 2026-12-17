import Link from "next/link";

import { closingNavigation } from "@/content/site";

import styles from "./closing-navigation.module.css";

type ClosingNavigationProps = {
  /** Adresse der Seite, auf der das Menü steht. Ihr eigener Link entfällt. */
  current: string;
};

/** Schlussmenü aller Unterseiten. Farben folgen dem Theme der Umgebung. Die Seite trägt id="top". */
export function ClosingNavigation({ current }: ClosingNavigationProps) {
  return (
    <nav className={styles.nav} aria-label="Closing">
      {closingNavigation
        .filter(({ href }) => href !== current)
        .map(({ href, label }) => (
          <Link key={label} href={href}>
            {label}
          </Link>
        ))}
    </nav>
  );
}
