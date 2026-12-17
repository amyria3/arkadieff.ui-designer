import type { Metadata } from "next";
import Image from "next/image";

import { Subpage } from "@/components/subpage";
import dashboard from "@/content/projects/cntrl/dashboard.webp";
import setup from "@/content/projects/cntrl/setup.webp";
import { links } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = { title: "CNTRL" };

const principles = [
  {
    title: "Industry 4.0",
    text: "In the age of industry 4.0, reading sensory data and making data based decisions has become critical. However, complexity can quickly overwhelm and cripple certainty in decisions, especially when it comes to upscaling. CNTRL offers software and hardware solutions to provide users a clear overview of their sensors and ease of control over critical components. Users can manually control, automate, and scale.",
  },
  {
    title: "Matching reality and software",
    text: "We believe that good software represents the matter it works with. In the demo version you see above, CNTRL monitors a part of a multi-system water purification facility.",
  },
  {
    title: "More than “just” SaaS",
    text: "It's essential that most settings and setup clearly match virtual and physical objects that will later be in use. By using software, entry level professionals learn how the system works. Good software makes on-boarding easy.",
  },
  {
    title: "The future is modular",
    text: "Modular products could defy supply chain disruptions, weak purchasing power and other economic and environmental crises. Low-threshold, modular sensor systems are helpful in symbiosis with human minds in agriculture and several other vital sectors.",
  },
] as const;

export default function CntrlPage() {
  return (
    <Subpage theme="cntrl" page="CNTRL" current={links.cntrl}>
      <header className={styles.title}>
        <h1>CNTRL</h1>
        <p>
          CNTRL offers software and hardware that allows various sensors to be
          inserted, read, switched on and off and thus monitor an entire modular
          facility.
        </p>
      </header>

      <div className={styles.images}>
        <Image
          src={dashboard}
          alt="Laptop with statistics and alarms of a sand filter system"
          priority
        />
        <Image src={setup} alt="Laptop with the setup of modules and sensors" />
      </div>

      <div className={styles.principles}>
        <h2>People Software interaction</h2>
        <p className={styles.subtitle}>Design principles</p>
        {principles.map(({ title, text }) => (
          <section key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </section>
        ))}
      </div>
    </Subpage>
  );
}
