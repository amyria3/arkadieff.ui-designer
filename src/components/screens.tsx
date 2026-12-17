import Image, { type StaticImageData } from "next/image";

import styles from "./screens.module.css";

export type Screen = { image: StaticImageData; alt: string; caption?: string };

/** App-Screens nebeneinander: vier in einer Reihe, auf schmalen Bildschirmen zwei */
export function Screens({ screens }: { screens: readonly Screen[] }) {
  return (
    <div className={styles.screens}>
      {screens.map(({ image, alt, caption }) => (
        <figure key={alt}>
          {caption ? <figcaption>{caption}</figcaption> : null}
          <Image src={image} alt={alt} />
        </figure>
      ))}
    </div>
  );
}
