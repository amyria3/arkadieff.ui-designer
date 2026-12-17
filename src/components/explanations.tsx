import type { ReactNode } from "react";

import styles from "./explanations.module.css";

type Explanation = { id?: string; title: string; text: ReactNode };

/** Abschnitte mit Überschrift links und Text rechts */
export function Explanations({ items }: { items: readonly Explanation[] }) {
  return (
    <div className={styles.list}>
      {items.map(({ id, title, text }) => (
        <section key={title} id={id}>
          <h3>{title}</h3>
          <div>{text}</div>
        </section>
      ))}
    </div>
  );
}
