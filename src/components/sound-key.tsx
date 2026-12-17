"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./sound-key.module.css";

type SoundKeyProps = {
  /** Name für Screenreader, sichtbar ist nur die Form */
  name: string;
  /** Adresse der Tondatei. Sie lädt erst beim ersten Drücken. */
  sound: string;
  /** Formen von unten nach oben, gezeichnet auf 224 × 224 */
  shapes: readonly string[];
};

/** Taste, die ihren Klang spielt, solange sie gedrückt ist */
export function SoundKey({ name, sound, shapes }: SoundKeyProps) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  // Wer die Seite verlässt, nimmt den Klang nicht mit.
  useEffect(() => {
    const player = audio.current;
    return () => player?.pause();
  }, []);

  const toggle = () => {
    const player = audio.current;
    if (!player) return;
    if (playing) {
      player.pause();
      return;
    }
    player.currentTime = 0;
    setFailed(false);
    setPlaying(true);
    player.play().catch((reason: unknown) => {
      setPlaying(false);
      // Beim schnellen Doppelklick bricht der Browser das Laden ab, das ist kein Fehler.
      setFailed(
        !(reason instanceof DOMException && reason.name === "AbortError"),
      );
    });
  };

  return (
    <div className={styles.place}>
      <button
        type="button"
        className={styles.key}
        aria-label={name}
        aria-pressed={playing}
        onClick={toggle}
        data-sound=""
      >
        <svg viewBox="0 0 224 224" aria-hidden="true">
          {shapes.map((shape) => (
            <path key={shape} d={shape} className={styles.shape} />
          ))}
        </svg>
      </button>
      <audio
        ref={audio}
        src={sound}
        preload="none"
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <p role="status" className={styles.status}>
        {failed && "This sound can’t be played right now."}
      </p>
    </div>
  );
}
