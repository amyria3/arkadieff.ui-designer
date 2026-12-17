import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { Subpage } from "@/components/subpage";
import { links } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = { title: "Contact" };

export default function HireMePage() {
  return (
    <Subpage theme="cv" page="Contact" current={links.contact}>
      <div className={styles.main}>
        <h1>Contact</h1>
        <section
          className={styles.block}
          aria-labelledby="contact-title"
          id="message-form"
        >
          <h2 id="contact-title">Drop me a line</h2>
          <ContactForm />
        </section>
      </div>
    </Subpage>
  );
}
