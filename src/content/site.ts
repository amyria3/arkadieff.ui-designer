export const site = {
  title: "Maria Arkadieff : React, UX/UI",
  /** Öffentliche Adresse: Grundlage für kanonische Links, robots.txt und sitemap.xml */
  url: "https://ui-design.arkadieff.art",
  description: "I translate human nature into concepts",
  /** Getrennt gespeichert: Die Adresse steht nirgends im Quelltext und entsteht erst beim Absenden. */
  mailbox: ["etik.com", "arkadieff"],
  /** Adresse des Formulardienstes. Solange sie leer ist, öffnet das Formular nur das Mailprogramm. */
  formEndpoint: "",
} as const;

/** Splash-Seite. Rolle wie im englischen Figma-Portfolio. */
export const profile = {
  role: "UI Engineer & Creative Director",
  strengths: [
    "Clear workflows",
    "Modular design systems",
    "Vibe coding",
    "Striving for excellent design",
  ],
} as const;

export const links = {
  work: "#My-Work",
  thinking: "/general-principles/",
  contact: "/hire-me/",
  noise: "/noise/",
  cntrl: "/work/cntrl/",
  simonesFriends: "/work/simones-friends/",
  softLanding: "/work/soft-landing/",
  web: "/work/webdesign/",
  kiezcoins: "/work/kiezcoins/",
  warehouse: "/work/warehouse/",
  kiezcoinsAppStore: "https://apps.apple.com/de/app/kiezcoins/id6842377908",
  kiezcoinsWebsite: "https://kiezcoins.de/en/",
} as const;

export const navigation = [
  { href: links.contact, label: "Contact" },
  { href: links.work, label: "My Work" },
  { href: links.noise, label: "Take a break and listen to some noise" },
] as const;

/** Klänge der Seite „Noise“. Sie liegen noch in der Dropbox und laden erst, wenn jemand eine Taste drückt. */
export const sounds = {
  beat: "https://www.dropbox.com/s/e0ey59rrwk6uixd/Beat.mp3?raw=1",
  synth: "https://www.dropbox.com/s/e2yujpfcns46xxi/Synth.mp3?raw=1",
  bell: "https://www.dropbox.com/s/3e7m8awc9g6oq1z/glocke.mp3?raw=1",
} as const;

/** Schlussmenü auf den Unterseiten */
export const closingNavigation = [
  { href: "/", label: "Back to main" },
  { href: "#top", label: "Back to the top" },
  { href: links.thinking, label: "Evolution of thinking" },
  { href: links.noise, label: "Play" },
  { href: links.contact, label: "Contact" },
] as const;

/** Leiste auf den Unterseiten */
export const projectNavigation = [
  { href: links.kiezcoins, label: "KiezCoins" },
  { href: links.warehouse, label: "Warehouse" },
  { href: links.cntrl, label: "CNTRL" },
  { href: links.simonesFriends, label: "Simone's Friends" },
  { href: links.softLanding, label: "Soft Landing" },
  { href: links.web, label: "Webdesign" },
] as const;
