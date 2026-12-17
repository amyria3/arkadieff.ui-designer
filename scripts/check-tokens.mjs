/**
 * Prüft src/styles/tokens.css:
 * - Jedes Theme besetzt alle Rollen und verweist nur auf vorhandene Primitive.
 * - Jedes benutzte Theme existiert, jedes vorhandene wird benutzt.
 * Prüft alle CSS-Dateien: Schriftgrößen stehen in rem.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync("src/styles/tokens.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const errors = [];

const declarations = (body) =>
  Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));

const primitives = declarations(css.match(/:root\s*\{([^}]*)\}/)[1]);
const themes = Object.fromEntries(
  [...css.matchAll(/\[data-theme="([\w-]+)"\]\s*\{([^}]*)\}/g)].map(([, name, body]) => [name, declarations(body)]),
);
/** Schriften darf ein Theme erben, Farben nicht. */
const fonts = ["headline", "copy", "detail"];
const roles = Object.keys(themes.night).filter((role) => !fonts.includes(role));

for (const [theme, tokens] of Object.entries(themes)) {
  for (const role of roles) {
    const primitive = tokens[role]?.match(/^var\(--([\w-]+)\)$/)?.[1];
    if (!tokens[role]) errors.push(`${theme}: Rolle --${role} fehlt`);
    else if (!primitives[primitive]) errors.push(`${theme}: --${role} verweist auf kein Primitiv (${tokens[role]})`);
  }
  for (const font of fonts)
    if (tokens[font] && !/^var\(--font-[\w-]+\)$/.test(tokens[font]))
      errors.push(`${theme}: --${font} verweist auf keine Schrift (${tokens[font]})`);
}

const used = new Set(["night", ...[...css.matchAll(/var\((--[\w-]+)/g)].map(([, name]) => name)]);
for (const entry of readdirSync("src", { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(tsx|css)$/.test(entry.name)) continue;
  const source = readFileSync(join(entry.parentPath, entry.name), "utf8");
  if (entry.name.endsWith(".css")) {
    if (entry.name !== "tokens.css") for (const [, name] of source.matchAll(/var\((--[\w-]+)/g)) used.add(name);
    for (const [, value] of source.matchAll(/^\s*(?:font|font-size|--size-[\w-]+):\s*([^;]+);/gm))
      if (/\d(?:vw|px)/.test(value) && !/\drem/.test(value)) errors.push(`${entry.name}: Schriftgröße ohne rem (${value})`);
    continue;
  }
  for (const [, theme] of source.matchAll(/theme="([\w-]+)"/g)) {
    used.add(theme);
    if (!themes[theme]) errors.push(`${entry.name}: Theme „${theme}“ gibt es nicht`);
  }
}
for (const name of Object.keys(primitives)) if (!used.has(`--${name}`)) errors.push(`Farbe --${name} wird nirgends benutzt`);
for (const theme of Object.keys(themes)) if (!used.has(theme)) errors.push(`Theme „${theme}“ wird nirgends benutzt`);

if (errors.length) {
  console.error(errors.map((error) => `✗ ${error}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${Object.keys(themes).length} Themes mit je ${roles.length} Rollen`);
