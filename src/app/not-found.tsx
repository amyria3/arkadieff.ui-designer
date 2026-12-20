import type { Metadata } from "next";

import { Button } from "@/components/button";
import { Eye } from "@/components/eye";
import { QuietPage } from "@/components/quiet-page";
import { links } from "@/content/site";

import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null },
  robots: { index: false },
};

/** Erscheint bei jeder Adresse, die es nicht gibt */
export default function NotFound() {
  return (
    <QuietPage theme="cv" page="404">
      <div className={styles.content}>
        <Eye asleep />
        <h1>Nothing to see here</h1>
        <p>This page doesn&apos;t exist, or it has moved.</p>
        <Button href={`/${links.work}`}>My work</Button>
      </div>
    </QuietPage>
  );
}
