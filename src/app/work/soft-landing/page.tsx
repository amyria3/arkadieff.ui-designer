import type { Metadata } from "next";
import Image from "next/image";

import { Explanations } from "@/components/explanations";
import { Screens } from "@/components/screens";
import { Subpage } from "@/components/subpage";
import evening from "@/content/projects/soft-landing/evening.webp";
import goals from "@/content/projects/soft-landing/goals.webp";
import hero from "@/content/projects/soft-landing/hero.webp";
import journal from "@/content/projects/soft-landing/journal.webp";
import note from "@/content/projects/soft-landing/note.webp";
import reading from "@/content/projects/soft-landing/reading.webp";
import reflection from "@/content/projects/soft-landing/reflection.webp";
import saved from "@/content/projects/soft-landing/saved.webp";
import sleepWell from "@/content/projects/soft-landing/sleep-well.webp";
import { links } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = { title: "Soft Landing: sleep better" };

const contents = [
  { href: "#overview", label: "1. Overview" },
  { href: "#app-screens", label: "2. Screens" },
  { href: "#main-routines", label: "3. Most important functions" },
  { href: "#insomnia", label: "4. Problem definition" },
  { href: "#approach", label: "5. Psychological approach" },
] as const;

const facts = [
  { title: "Niche", text: "Wellness App, self care, sleep disturbances" },
  {
    title: "Research",
    text: "The concept is derived from scientific findings.",
  },
  { title: "Principles", text: "Gamification, simplicity, aesthetics" },
] as const;

const screens = [
  { image: evening, alt: "Start screen: Good evening, ready for landing?" },
  {
    image: reflection,
    alt: "Reflection: Have you been able to spend some time on a walk?",
  },
  { image: note, alt: "Diary: add a note or skip" },
  { image: saved, alt: "Note saved, the evening self-care routine is ready" },
  { image: reading, alt: "Evening routine: calm down with a book" },
  { image: sleepWell, alt: "End of the routine: Sleep well!" },
  { image: goals, alt: "Set goals: take regular breaks, take a walk" },
  { image: journal, alt: "Journal with results of the past weeks" },
] as const;

const functions = [
  {
    title: "Reflection",
    text: "You want to practise certain behavioral patterns during the day in order to calm down better in the evening. Together we check how it worked today.",
  },
  {
    title: "Diary entry",
    text: "Reflection at the end of the day helps us to re-establish a relationship with ourselves, to perceive the extent of our own responsibility and also to lay down this responsibility again in order to be able to recover.",
  },
  {
    title: "Night routine",
    text: "The app provides gentle suggestions to remind you of what you could do to get better rest in the evening.",
  },
  {
    title: "Morning routine",
    text: "When you wake up, we ask you how you slept. If there were any disturbing factors, it would be good to write them down. This helps us to better distinguish between factors that we can influence and those that we cannot.",
  },
] as const;

export default function SoftLandingPage() {
  return (
    <Subpage
      theme="soft-landing"
      page="Soft Landing"
      current={links.softLanding}
    >
      <Image
        src={hero}
        alt="A woman holds a phone that shows the Soft Landing app"
        className={styles.hero}
        priority
      />

      <header className={styles.title}>
        <h1>Soft Landing</h1>
        <h2>Table of contents</h2>
        <ol>
          {contents.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ol>
      </header>

      <section id="overview" className={styles.overview}>
        <h2>Overview</h2>
        {facts.map(({ title, text }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
        <div className={styles.idea}>
          <h3>Idea</h3>
          <p>
            Restful sleep is especially important after stressful and uncertain
            phases in life. Very often we aren&apos;t completely aware of how
            much our behavior in everyday life influences how well we recover.
          </p>
          <p>
            Based on this—and as my penultimate project at IronHack—I developed
            a concept for an App, including a prototype, which the end user can
            use for self-therapy or to improve their relationship to sleep.
          </p>
          <p>
            Soft Landing helps to review the day, to reflect on one&apos;s own
            habits and to get into a regular evening routine.
          </p>
          <p>
            I then incorporated some of my beloved illustrational motifs (sky,
            planets and universe) into a visual experience.
          </p>
        </div>
      </section>

      <section id="app-screens" className={styles.screens} aria-label="Screens">
        <Screens screens={screens} />
      </section>

      <section id="main-routines" className={styles.functions}>
        <h2>Most important functions</h2>
        <ol>
          {functions.map(({ title, text }, index) => (
            <li key={title}>
              <h3>{title}</h3>
              <span className={styles.number} aria-hidden="true">
                {index + 1}
                <svg viewBox="0 0 124 119" fill="none">
                  <path d="M81.8 8.6C76 4 68 2.5 53.6 8.9 38 15 34 18 27.5 23 16.4 31.4 12 40 8.5 48s-4 15-4 18.5 0 15 10.5 29 51.5 30.5 80.6 9.4C112.4 91.1 118.4 82.7 120 65.5c0-9.8 0-15.5-5-29C109 25 103 20 92.5 15.4c-2.6-.8-5.4-.4-8.5.5" />
                </svg>
              </span>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className={styles.explanations}>
        <Explanations
          items={[
            {
              id: "insomnia",
              title: "A more precise problem definition",
              text: (
                <>
                  <p>
                    Increasingly many people in North America and Europe suffer
                    from insomnia. The medical field discerns between{" "}
                    <strong>primary</strong> and{" "}
                    <strong>secondary insomnia</strong>.
                  </p>
                  <p>
                    Secondary insomnia are sleeping disorders which manifest
                    themselves as symptoms of a persisting cause. These can be
                    seemingly harmless factors such as too much coffee or
                    occasional stress of work, or bigger issues like permanent
                    overload, illnesses, side effects from medication, losses or
                    traumas.
                  </p>
                  <p>
                    When sleeping issues persist, despite the absence of the
                    above mentioned triggers, the medical field refers to this
                    as <strong>primary insomnia</strong>.
                  </p>
                  <p>
                    The methods of cognitive behavioral therapy for insomnia
                    apply to the latter problem.
                  </p>
                </>
              ),
            },
            {
              id: "approach",
              title:
                "Why does a psychological approach work as an app in this case?",
              text: (
                <>
                  <p>
                    If there are no external disturbing factors, it is mainly
                    bodily functions that control sleep. Behavioral therapy is
                    based on changing habits of thought first, and then habits
                    of action. The effectiveness of online based therapy in
                    general has been{" "}
                    <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7999422/">
                      proven
                    </a>
                    , also there is already research done on the subject of{" "}
                    <a href="https://mental.jmir.org/2019/5/e13895/">
                      user needs
                    </a>
                    .
                  </p>
                  <p>
                    Drawing on my background in philosophy, including philosophy
                    of science, I was able to more precisely define my target
                    group based on medical research.
                  </p>
                </>
              ),
            },
            {
              title: "Grants for artwork",
              text: (
                <p>
                  To illustrate human behavior and habits I used this wonderful
                  package created by{" "}
                  <a href="https://www.figma.com/community/file/807280065110937626">
                    Bonnie Kate Wolf for Figma
                  </a>{" "}
                  (Thank You!)
                </p>
              ),
            },
          ]}
        />
      </div>
    </Subpage>
  );
}
