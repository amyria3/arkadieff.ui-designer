import styles from "./flow.module.css";

/** Ein Schritt. `versus` steht daneben, `strong` hebt hervor, `faint` gehört nicht mehr dazu. */
type Step = {
  text: string;
  versus?: string;
  strong?: boolean;
  faint?: boolean;
};
type FlowProps = { title: string; steps: readonly Step[] };

/** Ablauf von oben nach unten, mit handgezeichneten Pfeilen zwischen den Schritten */
export function Flow({ title, steps }: FlowProps) {
  return (
    <section className={styles.flow}>
      <h3>{title}</h3>
      <ol>
        {steps.map(({ text, versus, strong, faint }) => (
          <li key={text} data-strong={strong} data-faint={faint}>
            <svg viewBox="0 0 18 48" fill="none" aria-hidden="true">
              <path d="M8 2c1.5 14 0 28 1.5 42M2 35c2.5 3 5 6 7.5 10 2-4 4-7 6.5-9.5" />
            </svg>
            {versus ? (
              <div className={styles.versus}>
                <span>{text}</span> <span>vs.</span> <span>{versus}</span>
              </div>
            ) : (
              text
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
