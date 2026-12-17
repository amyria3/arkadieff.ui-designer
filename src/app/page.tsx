import Image from "next/image";
import Link from "next/link";

import { Bullets } from "@/components/bullets";
import { Button } from "@/components/button";
import header from "@/components/header-bar.module.css";
import { Navigation } from "@/components/navigation";
import { Portrait } from "@/components/portrait";
import { ScrollState } from "@/components/scroll-state";
import { SplashStage } from "@/components/splash-stage";
import { about } from "@/content/about";
import kiezcoinsFeed from "@/content/cards/kiezcoins-feed.webp";
import kiezcoinsStart from "@/content/cards/kiezcoins-start.webp";
import kiezcoinsWordmark from "@/content/cards/kiezcoins-wordmark.svg";
import simonesFriends from "@/content/cards/simones-friends.webp";
import softLanding from "@/content/cards/soft-landing.webp";
import portrait from "@/content/portrait.webp";
import { links, profile } from "@/content/site";

import styles from "./page.module.css";

const sections = ["My-Work", "I-am-here", "More-about-me"] as const;

export default function HomePage() {
  return (
    <>
      <ScrollState sections={sections}>
        <Navigation />
      </ScrollState>

      <div className={styles.track}>
        <header data-theme="cv" className={styles.splash}>
          <div className={`${header.bar} ${styles.bar}`}>
            <span>Portfolio</span>
            <Link href={links.contact}>Contact</Link>
          </div>
          <SplashStage>
            <p className={styles.idea}>
              <span data-idea="">
                I translate human nature <br />
                into concepts
              </span>
            </p>
            <div className={styles.introduction}>
              <div data-title="">
                <h1>
                  Hi, I&apos;m{" "}
                  <span className={styles.name}>Maria Arkadieff</span>
                </h1>
                <p className={styles.role}>{profile.role}</p>
              </div>
              <div className={styles.strengths} data-strengths="">
                <Bullets items={profile.strengths} />
              </div>
            </div>
            <div className={styles.actions} data-actions="">
              <Button href={links.work}>My work</Button>
              <Button href={links.thinking}>How I think</Button>
            </div>
          </SplashStage>
        </header>
      </div>

      <main>
        <section id={sections[0]} className={styles.work} aria-label="My work">
          <Link
            href={links.kiezcoins}
            data-theme="kiezcoins"
            className={`${styles.card} ${styles.raised} ${styles.kiezcoins}`}
          >
            <div className={styles.cardText}>
              <p className={styles.type}>App</p>
              <p className={styles.subtitle}>
                Small challenges, real community
              </p>
              <h2>
                <Image
                  src={kiezcoinsWordmark}
                  alt="KiezCoins"
                  className={styles.wordmark}
                />
              </h2>
            </div>
            <Bullets
              items={["Concept", "Design", "Code", "Testing & Iteration"]}
              className={`${styles.subtitle} ${styles.tasks}`}
            />
            <Image src={kiezcoinsStart} alt="" className={styles.start} />
            <Image src={kiezcoinsFeed} alt="" className={styles.phone} />
          </Link>

          <Link
            href={links.warehouse}
            data-theme="card"
            className={styles.card}
          >
            <div className={styles.cardText}>
              <p className={styles.type}>Software</p>
              <p className={styles.subtitle}>Clear Workflows, 0% Errors</p>
              <h2 className={`${styles.title} ${styles.tight}`}>Warehouse</h2>
            </div>
            <Bullets
              items={[
                "User Flows & Prototype",
                "UX/UI Design",
                "Front-End in React",
              ]}
              className={`${styles.subtitle} ${styles.tasks}`}
            />
          </Link>

          <Link
            href={links.cntrl}
            data-theme="card"
            className={`${styles.card} ${styles.cntrl}`}
          >
            <div className={styles.cardText}>
              <p className={styles.type}>SaaS</p>
              <p className={styles.subtitle}>
                Modular control system for Desktop.
              </p>
              <h2 className={styles.title}>CNTRL</h2>
            </div>
          </Link>

          <Link
            href={links.simonesFriends}
            data-theme="card"
            className={`${styles.card} ${styles.raised}`}
          >
            <div className={styles.cardText}>
              <p className={styles.type}>c2c</p>
              <p className={styles.subtitle}>Overcome social borders</p>
              <h2 className={`${styles.title} ${styles.light}`}>
                Simone&apos;s
                <br />
                Friends
              </h2>
            </div>
            <Image src={simonesFriends} alt="" className={styles.simones} />
          </Link>

          <Link
            href={links.softLanding}
            data-theme="card"
            className={`${styles.card} ${styles.clipped}`}
          >
            <Image src={softLanding} alt="" className={styles.softLanding} />
            <div className={styles.cardText}>
              <p className={styles.type}>SaaS</p>
              <p className={styles.subtitle}>
                learn to fall asleep easy and fast
              </p>
              <h2 className={styles.title}>
                Soft
                <br />
                Landing
              </h2>
            </div>
          </Link>

          <Link href={links.web} data-theme="web" className={styles.card}>
            <div className={styles.cardText}>
              <h2 className={styles.web}>
                <span>WEB</span>
                DESIGN
              </h2>
            </div>
          </Link>
        </section>

        <Portrait
          id={sections[1]}
          image={portrait}
          alt="Maria Arkadieff, cut out of a black and white photo"
          greeting="Hi!"
        />

        <section
          id={sections[2]}
          className={styles.about}
          aria-labelledby="about-title"
        >
          <h2 id="about-title">More about me</h2>
          {about.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
          <div>
            <Button href={links.contact}>Contact</Button>
          </div>
        </section>
      </main>
    </>
  );
}
