import Link from "next/link";
import type { ComponentProps } from "react";

import styles from "./button.module.css";

type ButtonProps = (
  | ({ href: string } & ComponentProps<typeof Link>)
  | ({ href?: undefined } & ComponentProps<"button">)
) & {
  children: string;
};

/** Link oder Schaltfläche. Form, Farbe und Schrift folgen dem Theme der Umgebung. */
export function Button(props: ButtonProps) {
  return props.href === undefined ? (
    <button {...props} className={styles.button} data-label={props.children} />
  ) : (
    <Link {...props} className={styles.button} data-label={props.children} />
  );
}
