import Link from "next/link";

import { navigation } from "@/content/site";

import styles from "./navigation.module.css";

export function Navigation() {
  return (
    <nav className={styles.nav} aria-label="Main">
      {navigation.map(({ href, label }) => (
        <Link key={label} href={href}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
