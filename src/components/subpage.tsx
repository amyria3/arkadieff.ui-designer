import type { ReactNode } from "react";

import { ClosingNavigation } from "@/components/closing-navigation";
import { LeavingSplash } from "@/components/leaving-splash";
import { ProjectNavigation } from "@/components/project-navigation";

import styles from "./subpage.module.css";

type SubpageProps = {
  /** Theme aus `tokens.css`. Es bestimmt Farben und Schriften der ganzen Seite. */
  theme: string;
  /** Name der Seite in der Kopfzeile */
  page: string;
  /** Adresse der Seite */
  current: string;
  children: ReactNode;
};

/** Rahmen jeder Unterseite: Theme, Kopfzeile, Schlussmenü */
export function Subpage({ theme, page, current, children }: SubpageProps) {
  return (
    <div id="top" data-theme={theme} className={styles.page}>
      <LeavingSplash />
      <ProjectNavigation page={page} current={current} />
      <main>{children}</main>
      <ClosingNavigation current={current} />
    </div>
  );
}
