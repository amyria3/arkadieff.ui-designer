"use client";

import { useEffect } from "react";

import { visit } from "./visit";

/** Steht auf jeder Unterseite: Wer die Splash-Seite schon kennt, kommt danach als Rückkehrer. */
export function LeavingSplash() {
  useEffect(() => {
    visit.returning = visit.sawSplash;
  }, []);
  return null;
}
