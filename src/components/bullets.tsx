import styles from "./bullets.module.css";

type BulletsProps = { items: readonly string[]; className?: string };

/** Stichpunkte der ganzen Website: blauer Strich, Schrift und Größe kommen aus der Umgebung. */
export function Bullets({ items, className }: BulletsProps) {
  return (
    <ul className={className ? `${styles.list} ${className}` : styles.list}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
