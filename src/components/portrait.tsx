"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";

import styles from "./portrait.module.css";

type PortraitProps = {
  id: string;
  image: StaticImageData;
  alt: string;
  greeting: string;
};

/**
 * Das Foto steht fest hinter der Seite und ist durch ein Fenster zwischen den Abschnitten sichtbar.
 * Sobald das Fenster die Sprechblase ganz freigibt, grüßt sie und das Foto ruckelt wie im Trickfilm.
 */
export function Portrait({ id, image, alt, greeting }: PortraitProps) {
  const scene = useRef<HTMLDivElement>(null);
  const opening = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const update = () => {
      if (!opening.current || !bubble.current) return;
      const view = opening.current.getBoundingClientRect();
      const speech = bubble.current.getBoundingClientRect();
      scene.current?.toggleAttribute(
        "data-greeting",
        view.top <= speech.top && view.bottom >= speech.bottom,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={scene} className={styles.scene} data-portrait="">
      <Image src={image} alt={alt} loading="eager" className={styles.photo} />
      <p ref={bubble} className={styles.bubble} data-bubble="">
        <span>
          <svg viewBox="0 0 120 104" aria-hidden="true">
            <path d="M61 5C33 3 6 17 5 43C4 59 13 70 27 76C25 85 18 93 8 99C24 99 38 92 46 81C82 86 115 71 115 43C115 18 90 7 61 5Z" />
          </svg>
          {greeting}
        </span>
      </p>
      <div ref={opening} id={id} className={styles.window} />
    </div>
  );
}
