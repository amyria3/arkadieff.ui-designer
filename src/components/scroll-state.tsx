"use client";

import { useEffect, useRef } from "react";

import styles from "./scroll-state.module.css";

/** Die handgezeichneten Punkte am linken Rand */
const dots = [
  "M15 4.6c3.2 1 5 3.600 5 6.800 0 4.300-3.500 7.600-8.200 7.600C7.200 19 4 15.900 4 11.800 4 7.300 7.600 4 12 4c1.100 0 2.100.2 3 .6Z",
  "M13 4.200c3.300.6 5.900 3.500 6 7.200.1 4.500-3 8.600-7.500 8.600C7 20 4 16.600 4 12.200 4 7.500 7.800 3.700 13 4.200Z",
  "M16 4.600c2.700 1.200 4.200 3.500 4 6.500-.2 4.200-3.700 7-8.300 6.900C7.200 18 4 15 4 11c0-4.200 3.200-7 7.900-7 1.500 0 2.900.2 4.100.6Z",
  "M14.300 4.700c3.500 1 5.700 3.400 5.700 6.700 0 4.200-3.600 7.600-8.100 7.600C7.500 19 4 15.800 4 11.600 4 7 7.500 4 11 4c1.200 0 2.300.2 3.300.7Z",
];

/**
 * Überträgt die beiden Scroll-Bewegungen der Webflow-Seite:
 * Die Navigation erscheint beim Verlassen der Splash-Seite, der Punkt des aktuellen Abschnitts wird größer.
 * Auf Papier sind die Punkte schwarz, auf dunklem Grund cyan, am Seitenende hell.
 */
export function ScrollState({
  sections,
  children,
}: {
  sections: readonly string[];
  children: React.ReactNode;
}) {
  const nav = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tops = () =>
      sections.map(
        (id) =>
          document.getElementById(id)?.getBoundingClientRect().top ?? Infinity,
      );

    const update = () => {
      const height = window.innerHeight;
      const [work = 0, photo = 0, about = 0] = tops();
      // Die Leiste erscheint erst, wenn unter ihr nur noch dunkle Fläche liegt.
      const shown = Math.min(1, Math.max(0, -work / 64));
      nav.current?.style.setProperty("--shown", String(shown));
      nav.current?.toggleAttribute("inert", shown === 0);
      const active = [
        work < height * 0.5,
        photo < height * 0.95,
        about < height * 0.45,
      ].filter(Boolean).length;
      const rest =
        document.documentElement.scrollHeight - window.scrollY - height;
      list.current?.toggleAttribute("data-end", rest < 60);
      [...(list.current?.children ?? [])].forEach((dot, index) => {
        dot.toggleAttribute("data-active", index === active);
        // Jeder Punkt wechselt die Farbe genau dann, wenn die Kante zum dunklen Teil an ihm vorbeizieht.
        const { top, bottom } = dot.getBoundingClientRect();
        dot.toggleAttribute("data-on-dark", work < (top + bottom) / 2);
      });
    };

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  return (
    <>
      <div ref={nav} className={styles.nav}>
        {children}
      </div>
      <div ref={list} className={styles.dots} aria-hidden="true">
        {dots.map((path, index) => (
          <svg
            key={path}
            viewBox="0 0 24 24"
            data-active={index === 0 ? "" : undefined}
          >
            <path d={path} />
          </svg>
        ))}
      </div>
    </>
  );
}
