import type { Metadata } from "next";
import Image from "next/image";

import { Embed } from "@/components/embed";
import { Explanations } from "@/components/explanations";
import { Screens } from "@/components/screens";
import { Subpage } from "@/components/subpage";
import actions from "@/content/projects/simones-friends/actions.webp";
import create from "@/content/projects/simones-friends/create.webp";
import firstVersion from "@/content/projects/simones-friends/first-version.webp";
import knowledge from "@/content/projects/simones-friends/knowledge.webp";
import phone from "@/content/projects/simones-friends/phone.webp";
import searchDark from "@/content/projects/simones-friends/search-dark.webp";
import searchLight from "@/content/projects/simones-friends/search-light.webp";
import secondVersion from "@/content/projects/simones-friends/second-version.webp";
import taskDark from "@/content/projects/simones-friends/task-dark.webp";
import taskLight from "@/content/projects/simones-friends/task-light.webp";
import thirdVersion from "@/content/projects/simones-friends/third-version.webp";
import { links } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Simone's Friends: overcome social borders",
};

const board =
  "https://miro.com/app/live-embed/uXjVO-zp0kE=/?moveToViewport=2321,-9984,4612,2632";
const prototype =
  "https://www.figma.com/proto/dYcqxtFuyWF56uZGr1PYE4/simone's-friends-mai-%3A-DARK?page-id=0%3A1&node-id=321-5120&starting-point-node-id=321%3A5120&scaling=scale-down";

const contents = [
  { href: "#idea", label: "1. The idea behind the idea" },
  { href: "#research", label: "2. Research: overcoming borders" },
  { href: "#main-functions", label: "3. Main functions" },
  { href: "#progress", label: "4. Design progress" },
  { href: "#light-and-dark", label: "5. Light / dark" },
  { href: "#prototype", label: "6. Search prototype" },
] as const;

const functions = [
  {
    caption: "Search for institutions, actions, offers, appeals and requests",
    image: searchLight,
    alt: "Search with a map and offers nearby",
  },
  {
    caption: "Contribute to the network",
    image: create,
    alt: "Choose what to add: notice, crowdfunding, appeal, event",
  },
  {
    caption: "Share your knowledge",
    image: knowledge,
    alt: "Search results with articles",
  },
  {
    caption: "Stay on top of your goals",
    image: actions,
    alt: "Overview of joined offers",
  },
] as const;

const progress = [
  {
    image: firstVersion,
    alt: "First version with shadows and violet outlines",
  },
  { image: secondVersion, alt: "Second version with orange buttons" },
  { image: thirdVersion, alt: "Third version, flat and blue" },
  { image: searchLight, alt: "Final version" },
] as const;

const modes = [
  { image: searchLight, alt: "Search, light" },
  { image: taskLight, alt: "Create a task, light" },
  { image: searchDark, alt: "Search, dark" },
  { image: taskDark, alt: "Create a task, dark" },
] as const;

export default function SimonesFriendsPage() {
  return (
    <Subpage
      theme="simones-friends"
      page="Simone's Friends"
      current={links.simonesFriends}
    >
      <div className={styles.content}>
        <header className={styles.splash}>
          <Image
            src={phone}
            alt="Orange phone with the search screen of Simone's Friends"
            className={styles.phone}
            priority
          />
          <div className={styles.introduction}>
            <h1>Simone&apos;s friends</h1>
            <p className={styles.subtitle}>Interact beyond social borders</p>
            <p className={styles.note}>
              Simone&apos;s friends connects people who are passionate about
              justice.
            </p>
            <p className={`${styles.note} ${styles.shifted}`}>
              Justice is an essentially important value for an incredible number
              of people. Meanwhile, in times of professionalisation of markets
              as well as individualisation of community and private life, it is
              not always easy to remain in solidarity.
            </p>
            <ol className={styles.note}>
              {contents.map(({ href, label }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ol>
          </div>
        </header>

        <section id="idea" className={`${styles.sheet} ${styles.idea}`}>
          <h2>1. The idea behind the idea</h2>
          <Explanations
            items={[
              {
                title: "Our motivation",
                text: (
                  <p>
                    We live in a society that varies greatly in terms of social
                    and material participation. When people leave equalization
                    of opportunities and crisis intervention exclusively to
                    professional organizations, it has both advantages and
                    disadvantages. Among the disadvantages is that social
                    barriers are cemented in this way. In a way, we even accept
                    exclusion, reducing daily interactions with people who may
                    need our help. This has two unfavorable effects: we unlearn
                    solidarity in everyday life and, on the other hand, we feel
                    powerless in view of social problems.
                  </p>
                ),
              },
              {
                title: "Why did we choose homelessness as our primary example",
                text: (
                  <p>
                    Health issues and different life experience result in
                    extreme barriers to interaction. Our question was how
                    solidarity can be facilitated{" "}
                    <strong>
                      beyond the boundaries of one&apos;s own social class.
                    </strong>
                  </p>
                ),
              },
              {
                title: "Between paternalism and lack of empathy",
                text: (
                  <>
                    <p>
                      Homelessness is a structural, general challenge: society
                      &quot;owes&quot; marginalized people security,
                      understanding, perspectives, open paths, recognition and
                      respect. Nonetheless, help can also be based on what
                      people specifically need or want on a particular day in a
                      particular situation.
                    </p>
                    <p>
                      Life on the street takes up an incredible amount of
                      resources, is harmful to one&apos;s health, while at the
                      same time many opportunities are no longer available.
                      These disadvantages also result in barriers for
                      interaction.
                    </p>
                  </>
                ),
              },
            ]}
          />
        </section>

        <section id="research" className={`${styles.sheet} ${styles.research}`}>
          <h2>2. Research: overcoming borders</h2>
          <p>
            We asked a certain number of people if and how they interact with
            presumed homeless people, and how <strong>they think</strong> they
            can be helpful. We asked about their reservations, difficulties and
            experiences. We asked them whether they consider themselves socially
            committed, whether they have already been involved in projects for
            homeless or spontaneously provided support, and what reservations
            they had. Finally we asked them whether they would like to
            participate in a support network via an app.
          </p>
          <p>
            The majority of those who completed the questionnaire consider
            themselves socially engaged, have already provided some kind of
            support a few times, would continue to do so sporadically, and are
            open to using the app.
          </p>
          <p>
            Since the idea is to synergize different behaviors, we decided to
            work with two user personas:
          </p>
          <p>
            On the one hand, &quot;Simone&quot; is socially engaged and already
            brings along some knowledge and experience. &quot;Georg&quot; is
            less involved, but as a high-earning single male he has a lot of
            resources at his disposal that he can contribute.
          </p>
          <p>
            The last thing we did was to collect topics, problems and functions
            that could be useful for social engagement.
          </p>
          <div className={styles.board}>
            <Embed
              title="Research board of Simone's Friends"
              service="Miro"
              src={board}
              href={board}
              action="Show the board"
            />
          </div>
        </section>

        <section
          id="main-functions"
          className={`${styles.sheet} ${styles.wide}`}
        >
          <h2>3. Main functions</h2>
          <Screens screens={functions} />
        </section>

        <section
          id="progress"
          className={`${styles.sheet} ${styles.wide} ${styles.progress}`}
        >
          <h2>4. Design progress</h2>
          <p>
            Our initial focus was on clarity of variable information and
            function. We tried to make the design a bit more cheerful, but we
            did not like the result at first. We removed all distracting factors
            like shadows, flattened the lines and changed the primary accent
            color, which we use for clickable elements throughout.
          </p>
          <Screens screens={progress} />
        </section>

        <section id="light-and-dark" className={styles.open}>
          <h2>5. Light / dark</h2>
          <p>
            Upon achieving a satisfactory look, I created a dark mode colour
            skin based on this.
          </p>
          <Screens screens={modes} />
        </section>

        <section id="prototype" className={styles.open}>
          <h2>6. Search prototype</h2>
          <p>Please click the search bar!</p>
          <div className={styles.prototype}>
            <Embed
              title="Search prototype of Simone's Friends"
              service="Figma"
              src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(prototype)}`}
              href={prototype}
              action="Start the prototype"
            >
              <Image src={searchDark} alt="" />
            </Embed>
          </div>
        </section>
      </div>
    </Subpage>
  );
}
