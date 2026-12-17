import Link from "next/link";
import type { ReactNode } from "react";

import header from "./header-bar.module.css";
import { LeavingSplash } from "./leaving-splash";
import styles from "./quiet-page.module.css";

type QuietPageProps = {
  /** Theme aus `tokens.css` */
  theme: string;
  /** Name der Seite in der Kopfzeile */
  page: string;
  children: ReactNode;
};

/** Ruhiger Rahmen für Seiten mit einem einzigen Thema: ein Bildschirm, nur der Weg zurück, kein Schlussmenü */
export function QuietPage({ theme, page, children }: QuietPageProps) {
  return (
    <div data-theme={theme} className={styles.page}>
      <LeavingSplash />
      <nav className={header.bar} aria-label="Main">
        <Link href="/">Back to main</Link>
        <span aria-current="page">{page}</span>
      </nav>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
