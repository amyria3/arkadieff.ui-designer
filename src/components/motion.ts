/**
 * Gemeinsame Bewegung für Punkte und Auge: weiches Anlaufen, weiches Ausbremsen, kaum Nachfedern.
 * Gerechnet wird in Zeit statt in Bildern, damit sie auf jedem Bildschirm gleich schnell läuft.
 */

/** 0.4 federt deutlich nach, 1 gar nicht mehr */
const calmness = 0.8;

/** Vergangene Zeit in Schritten von einer Sechzigstelsekunde. Nach einer Pause zählt nur ein kurzer Schritt. */
export const beatsSince = (last: number, now: number) =>
  Math.min(40, Math.max(0, now - last)) / (1000 / 60);

/**
 * Ein Schritt auf ein Ziel zu: speed = (speed + Abstand * force) * keep, dann value += speed * beats.
 * pace: Tempo, 0.1 gemächlich, 0.3 flink
 */
export const approach = (pace: number, beats: number) => ({
  force: pace ** 2 * beats,
  keep: Math.exp(-2 * calmness * pace * beats),
});
