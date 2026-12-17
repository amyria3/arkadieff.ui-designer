import Link from "next/link";

import { projectNavigation } from "@/content/site";

import header from "./header-bar.module.css";
import styles from "./project-navigation.module.css";

type ProjectNavigationProps = {
  /** Name der Seite. Er steht auf schmalen Bildschirmen anstelle der Projektlinks. */
  page: string;
  /** Adresse der Seite. Ihr Name steht als Text zwischen den Links, denn hier geht es nirgendwohin. */
  current: string;
};

/** Kopfzeile der Unterseiten: immer eine Zeile, im Stil der Splash-Seite */
export function ProjectNavigation({ page, current }: ProjectNavigationProps) {
  return (
    <>
      <nav className={styles.nav} aria-label="Main">
        <div className={header.bar}>
          <Link href="/">Back to main</Link>
          {projectNavigation.map(({ href, label }) =>
            href === current ? (
              <span key={label} className={styles.project} aria-current="page">
                {label}
              </span>
            ) : (
              <Link key={label} href={href} className={styles.project}>
                {label}
              </Link>
            ),
          )}
          <span className={styles.page}>{page}</span>
        </div>
      </nav>
      <div className={styles.line} aria-hidden="true" />
    </>
  );
}
