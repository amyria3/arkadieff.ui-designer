import type { MetadataRoute } from "next";

import { links, site } from "@/content/site";

export const dynamic = "force-static";

/** Alle Seiten, die Google finden soll. Neue Seite: hier eintragen. */
const pages = [
  "/",
  links.kiezcoins,
  links.warehouse,
  links.cntrl,
  links.simonesFriends,
  links.softLanding,
  links.web,
  links.thinking,
  links.contact,
  links.noise,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: `${site.url}${path}` }));
}
