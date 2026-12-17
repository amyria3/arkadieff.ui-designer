# Portfolio von Maria Arkadieff

Stand: 17.12.2026. Diese Datei erklärt, wie die Seite aufgebaut ist und wo Änderungen hingehören. Adresse: https://ui-design.arkadieff.art

Next.js (App Router), React, TypeScript, CSS Modules. Der Build erzeugt reines HTML in `out/` und läuft auf jedem Hoster.

## So startest Du

```sh
npm install
npm run dev      # http://localhost:3000
npm run check    # Themes, Lint, Typen, Build
```

Jeder Push auf `main` geht über Vercel automatisch online. Vorher `npm run check` laufen lassen.

## Jede Änderung hat genau einen Ort

| Änderung                               | Ort                                                        |
| -------------------------------------- | ---------------------------------------------------------- |
| Farben und Schriften eines Themes      | sein Block in `src/styles/tokens.css`                      |
| Schriftgrößen, Abstände, Radien        | oberer Teil von `src/styles/tokens.css`                    |
| Name, Rolle, Stichpunkte, Links, Menüs | `src/content/site.ts`                                      |
| „More about me“                        | `src/content/about.tsx`                                    |
| Karten der Startseite                  | `src/app/page.tsx`                                         |
| Text einer Projektseite                | `src/app/work/<projekt>/page.tsx`                          |
| Bilder                                 | `src/content/cards/` und `src/content/projects/<projekt>/` |

## Themes

`tokens.css` hat zwei Ebenen: **Primitive** sind rohe Farbwerte. **Rollen** sind Aufgaben, die jedes Theme besetzt, zum Beispiel `--surface`, `--text` oder `--accent`. Komponenten nutzen nur Rollen. `data-theme="…"` schaltet ein Theme für alles in diesem Element ein.

`npm run tokens` prüft: Jedes Theme besetzt alle Rollen, jedes benutzte Theme existiert, Schriftgrößen stehen in rem.

## So kommt eine Projektseite dazu

1. `src/app/work/<projekt>/page.tsx` anlegen und den Rahmen `Subpage` benutzen.
2. Ein Theme in `tokens.css` ergänzen.
3. Adresse in `links` und Name in `projectNavigation` eintragen (`site.ts`).
4. Karte in `src/app/page.tsx` verlinken.

## Kontaktformular

Ohne Formulardienst öffnet das Formular das Mailprogramm. Steht in `site.ts` unter `formEndpoint` eine Adresse, verschickt es direkt von der Seite und fragt dafür nach der Absenderadresse.

## Schriften

Alle Schriften liegen in `src/app/fonts/` und haben freie Lizenzen. Die Lizenztexte liegen daneben.

## Offene Punkte

- Die Bilder sind Aufnahmen in einfacher Auflösung. Die Originale ersetzen sie unter gleichem Dateinamen.
- Die drei Klänge der Seite „Noise“ laden noch aus der Dropbox (`sounds` in `site.ts`).
