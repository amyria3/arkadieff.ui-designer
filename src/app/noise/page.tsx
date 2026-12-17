import type { Metadata } from "next";

import { QuietPage } from "@/components/quiet-page";
import { SoundKey } from "@/components/sound-key";
import { SoundShadows } from "@/components/sound-shadows";
import { sounds } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = { title: "Noise" };

const drop =
  "M224 192C224 209.673 209.673 224 192 224H112C50.144 224 0 173.856 0 112C0 50.144 50.144 0 112 0C173.856 0 224 50.144 224 112V192Z";
const square =
  "M0 32C0 14.327 14.327 0 32 0H192C209.673 0 224 14.327 224 32V192C224 209.673 209.673 224 192 224H32C14.327 224 0 209.673 0 192V32Z";
const bite =
  "M0 32C0 14.327 14.327 0 32 0H194.559C224.495 0 238.325 38.089 218.466 60.489C193.126 89.073 181.593 112.929 183.964 134.655C187.643 168.385 178.481 224 144.551 224H32C14.327 224 0 209.673 0 192V32Z";

export default function NoisePage() {
  return (
    <QuietPage theme="noise" page="Noise">
      <SoundShadows />
      <h1 className={styles.hidden}>Noise</h1>
      <div className={styles.keys}>
        <SoundKey name="Beat" sound={sounds.beat} shapes={[drop]} />
        <SoundKey name="Synth" sound={sounds.synth} shapes={[square]} />
        <SoundKey name="Bell" sound={sounds.bell} shapes={[square, bite]} />
      </div>
      <p className={styles.closing}>
        We can no longer escape the digital world.
      </p>
    </QuietPage>
  );
}
