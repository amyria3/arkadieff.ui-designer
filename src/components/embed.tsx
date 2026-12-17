"use client";

import { type ReactNode, useState } from "react";

import { Button } from "@/components/button";

import styles from "./embed.module.css";

type EmbedProps = {
  title: string;
  /** Anbieter, von dem der Inhalt kommt */
  service: string;
  /** Adresse zum Einbetten und Adresse zum Öffnen in einem neuen Tab */
  src: string;
  href: string;
  action: string;
  /** Standbild, solange nichts geladen ist */
  children?: ReactNode;
};

/** Inhalt eines fremden Anbieters. Er lädt erst nach dem Klick, vorher fließen keine Daten dorthin. */
export function Embed({
  title,
  service,
  src,
  href,
  action,
  children,
}: EmbedProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.embed}>
      {open ? (
        <iframe title={title} src={src} allowFullScreen />
      ) : (
        <>
          {children}
          <div className={styles.start}>
            <Button
              type="button"
              data-embed={href}
              onClick={() => setOpen(true)}
            >
              {action}
            </Button>
            <p>
              Loads from {service}. Or{" "}
              <a href={href} target="_blank" rel="noreferrer">
                open it in a new tab
              </a>
              .
            </p>
          </div>
        </>
      )}
    </div>
  );
}
