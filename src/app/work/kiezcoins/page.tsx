import type { Metadata } from "next";
import Image from "next/image";

import { Bullets } from "@/components/bullets";
import { Button } from "@/components/button";
import { Subpage } from "@/components/subpage";
import wordmark from "@/content/cards/kiezcoins-wordmark.svg";
import challenge from "@/content/projects/kiezcoins/challenge.webp";
import feed from "@/content/projects/kiezcoins/feed.webp";
import lookDark from "@/content/projects/kiezcoins/look-kiez-dark.webp";
import lookLight from "@/content/projects/kiezcoins/look-kiez-light.webp";
import lookMono from "@/content/projects/kiezcoins/look-mono.webp";
import website from "@/content/projects/kiezcoins/website.webp";
import { links } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = { title: "KiezCoins" };

const myPart = [
  "Concept",
  "Art direction",
  "Design",
  "Onboarding",
  "Code",
  "UX testing & iteration",
] as const;

const facts = [
  { term: "Time", text: "Three months from idea to app" },
  { term: "Runs on", text: "iPhone, Android and in the browser" },
] as const;

/** Dieselbe Ansicht in den drei Looks, die die App unter Dein Konto › Look anbietet */
const looks = [
  { name: "Kiez, light", image: lookLight },
  { name: "Kiez, dark", image: lookDark },
  { name: "Mono", image: lookMono },
] as const;

export default function KiezCoinsPage() {
  return (
    <Subpage theme="kiezcoins-app" page="KiezCoins" current={links.kiezcoins}>
      <div className={styles.introduction}>
        <div className={styles.text}>
          <h1>
            <Image src={wordmark} alt="KiezCoins" priority />
          </h1>
          <p className={styles.lead}>
            Small challenges, <mark>real community</mark>
          </p>
          <p>
            A social network for getting things done. Share a photo, take on a
            challenge yourself, or ask your neighborhood for help and offer a
            reward.
          </p>
          <dl>
            <div>
              <dt>My part</dt>
              <dd>
                <Bullets items={myPart} className={styles.part} />
              </dd>
            </div>
            {facts.map(({ term, text }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.actions}>
            <Button
              href={links.kiezcoinsAppStore}
              target="_blank"
              rel="noreferrer"
            >
              App Store
            </Button>
            <Button
              href={links.kiezcoinsWebsite}
              target="_blank"
              rel="noreferrer"
            >
              Website
            </Button>
          </div>
        </div>

        <div className={styles.phones}>
          <Image
            src={feed}
            alt="Feed of the neighborhood with a challenge before and after"
            priority
          />
          <Image
            src={challenge}
            alt="Starting a challenge with a photo, a title and a timer"
            priority
          />
        </div>
      </div>

      <section className={styles.looks}>
        <h2>One app, three looks</h2>
        <ul>
          {looks.map(({ name, image }) => (
            <li key={name}>
              <Image src={image} alt={`Feed in the look ${name}`} />
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </section>

      <a
        href={links.kiezcoinsWebsite}
        target="_blank"
        rel="noreferrer"
        className={styles.website}
      >
        <Image src={website} alt="Website kiezcoins.de, opens in a new tab" />
      </a>
    </Subpage>
  );
}
