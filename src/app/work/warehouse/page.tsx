import type { Metadata } from "next";

import { Bullets } from "@/components/bullets";
import { Shelf } from "@/components/shelf";
import { Subpage } from "@/components/subpage";
import { links } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = { title: "Warehouse" };

const myPart = [
  "User flows & prototype",
  "UX/UI design",
  "Front-end in React",
] as const;

const principles = [
  { title: "Clear", text: "One obvious next step, even in special cases." },
  {
    title: "Modular",
    text: "In the code and in the interface, so the software can grow.",
  },
  {
    title: "Reduced",
    text: "Few classes, few colors. New components are safe to build.",
  },
] as const;

/** Bewusst knapp: Haltung, Aufgaben, drei Prinzipien und eine Grafik. */
export default function WarehousePage() {
  return (
    <Subpage theme="warehouse" page="Warehouse" current={links.warehouse}>
      <div className={styles.introduction}>
        <div className={styles.text}>
          <h1>Warehouse</h1>
          <p className={styles.lead}>Clear workflows, 0% errors</p>
          <p>
            Software should make daily work easier and take the stress out of
            it.
          </p>
          <h2>My part</h2>
          <Bullets items={myPart} />
        </div>
        <Shelf className={styles.shelf} />
      </div>

      <ul className={styles.principles}>
        {principles.map(({ title, text }) => (
          <li key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </Subpage>
  );
}
