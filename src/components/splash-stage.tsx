"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";

import { Eye } from "./eye";
import { startSplash } from "./splash-motion";
import styles from "./splash-stage.module.css";
import { visit } from "./visit";

/** Bühne der Splash-Seite: das bewegte Punktfeld, darüber der Inhalt und das Auge. */
export function SplashStage({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!stage.current) return;
    visit.sawSplash = true;
    if (!visit.returning) return startSplash(stage.current);
    stage.current.closest("header")?.setAttribute("data-returning", "");
  }, []);

  return (
    <div ref={stage} className={styles.stage} data-splash="">
      <canvas className={styles.dots} aria-hidden="true" />
      <div className={styles.content}>{children}</div>
      <Eye />
    </div>
  );
}
