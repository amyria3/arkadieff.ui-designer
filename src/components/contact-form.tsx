"use client";

import { type FormEvent, useRef, useState } from "react";

import { site } from "@/content/site";

import { Button } from "./button";
import styles from "./contact-form.module.css";

type Status = "idle" | "sending" | "sent" | "failed";

const messages: Record<Status, string> = {
  idle: "",
  sending: "Sending …",
  sent: "Thank you! Your message is on its way.",
  failed: "Sending did not work. Please use your mail program instead.",
};

/** Weg 1: direkt von der Seite, über den Formulardienst aus `site.ts` */
async function sendDirectly(data: FormData) {
  const response = await fetch(site.formEndpoint, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: data,
  });
  if (!response.ok)
    throw new Error(`Formulardienst antwortet mit ${response.status}`);
}

/** Weg 2: im Mailprogramm. Was schon im Formular steht, kommt mit. Die Adresse entsteht erst hier. */
function openMailProgram(data: FormData) {
  const read = (field: string) => String(data.get(field)).trim();
  const subject = read("name")
    ? `Message from ${read("name")}`
    : "Message from your portfolio";
  const body = [read("message"), read("name")].filter(Boolean).join("\n\n");
  const address = [...site.mailbox].reverse().join(String.fromCharCode(64));
  window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Ohne Formulardienst bleibt nur Weg 2, dann braucht das Formular auch keine Absenderadresse. */
const canSendDirectly = Boolean(site.formEndpoint);

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = event.currentTarget;
    if (!canSendDirectly) {
      openMailProgram(new FormData(target));
      return;
    }
    setStatus("sending");
    try {
      await sendDirectly(new FormData(target));
      target.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form ref={form} className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="name">Name (optional)</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={256}
        />
      </div>
      {canSendDirectly && (
        <div className={styles.field}>
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={256}
            required
          />
        </div>
      )}
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="message">Your message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={5000}
          required
        />
      </div>
      <div className={`${styles.actions} ${styles.wide}`}>
        <Button type="submit" disabled={status === "sending"}>
          {canSendDirectly ? "Send message" : "Open in your mail program"}
        </Button>
        {canSendDirectly && (
          <p>
            or{" "}
            <button
              type="button"
              data-mail=""
              onClick={() =>
                form.current && openMailProgram(new FormData(form.current))
              }
            >
              use your mail program
            </button>
          </p>
        )}
        <p role="status" className={styles.status}>
          {messages[status]}
        </p>
      </div>
    </form>
  );
}
