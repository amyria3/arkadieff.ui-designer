import type { Metadata } from "next";
import Image from "next/image";

import { Embed } from "@/components/embed";
import { Subpage } from "@/components/subpage";
import artistMail from "@/content/projects/web/artist-mail.webp";
import artistSea from "@/content/projects/web/artist-sea.webp";
import artistTitle from "@/content/projects/web/artist-title.webp";
import ecosia from "@/content/projects/web/ecosia.webp";
import festival from "@/content/projects/web/festival.webp";
import softwareCompany from "@/content/projects/web/software-company.webp";
import { links } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = { title: "Webdesign" };

const company =
  "https://www.figma.com/proto/6eWznnTaLmYhtvqvDaHpcU/Software-Company-Webpage?page-id=0%3A1&node-id=1%3A2&scaling=scale-down&starting-point-node-id=1%3A2";
const festivalSite = "https://rcc-fest.webflow.io/";

export default function WebdesignPage() {
  return (
    <Subpage theme="web" page="Webdesign" current={links.web}>
      <h1 className={styles.hidden}>Webdesign</h1>

      <section className={styles.project}>
        <h2>1. Software Company</h2>
        <p>Inspired by Carbon Design System.</p>
        <div className={styles.company}>
          <Embed
            title="Prototype of a software company website"
            service="Figma"
            src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(company)}`}
            href={company}
            action="Start the prototype"
          >
            <Image src={softwareCompany} alt="" />
          </Embed>
        </div>
      </section>

      <section className={styles.project}>
        <h2>2. Artist page</h2>
        <div>
          <p>
            For my{" "}
            <a href="https://maria-arkadieff.webflow.io/">own artist webpage</a>{" "}
            I took the liberty to make what I love the theme: Water. The design
            is asymmetrical and reduced in its means.
          </p>
          <p>
            I advocate artistic essentialism, which means that the necessary is
            always in the foreground and only the necessary should be mentioned
            at all, as far as possible.
          </p>
        </div>
        <div className={styles.artist}>
          <Image
            src={artistSea}
            alt="Artist page: the sea in black and white"
          />
          <Image src={artistTitle} alt="Artist page: Give everything forever" />
          <Image src={artistMail} alt="Artist page: Happymail me!" />
        </div>
      </section>

      <section className={`${styles.project} ${styles.stacked}`}>
        <h2>3. Festival</h2>
        <div>
          <p>
            I was commissioned to design the website for a private festival. I
            chose a dark background because it is easy on the eyes and
            electricity.
          </p>
          <p>
            It also reflects that people go to festivals to experience the
            night. In this setting, I also had the opportunity to use my
            penchant for color palettes that come from nature.
          </p>
        </div>
        <a href={festivalSite} target="_blank" rel="noreferrer">
          <Image
            src={festival}
            alt="Website of the Raves Cindycat Festival, opens in a new tab"
          />
        </a>
      </section>

      <section className={`${styles.project} ${styles.stacked}`}>
        <h2>4. Ecosia</h2>
        <div>
          <p>
            Ecosia is a service which offers search results without saving any
            of Your data. The surpluses flow into sustainable projects. The
            search engine is financed through affiliated links.
          </p>
          <p>
            But what if Ecosia would offer more than privacy, but rather attract
            new target groups with an innovative technology?
          </p>
          <p>This is how it could look like:</p>
        </div>
        <Image
          src={ecosia}
          alt="Laptop with a concept for the Ecosia start page"
        />
      </section>
    </Subpage>
  );
}
