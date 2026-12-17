import { Fragment } from "react";

type Shadow = {
  dx: number;
  dy: number;
  blur: number;
  color: string;
  opacity: number;
};

const shade = "var(--line)";
const light = "var(--raised)";

/** Licht und Schatten der Klangtasten, Werte aus Marias Figma-Zeichnungen. Der letzte Schatten liegt oben. */
const raised: Shadow[] = [
  { dx: 7, dy: 7, blur: 12, color: shade, opacity: 0.3 },
  { dx: -6, dy: -6, blur: 12, color: light, opacity: 0.5 },
];
const lifted: Shadow[] = [
  { dx: 12, dy: 20, blur: 2.5, color: "#1b76ff", opacity: 0.09 },
  { dx: -12, dy: -12, blur: 12, color: light, opacity: 1 },
  { dx: -5, dy: 4, blur: 10, color: "#9e00ff", opacity: 0.05 },
  { dx: 0, dy: 4, blur: 2, color: "#000000", opacity: 0.25 },
];
const pressed: Shadow[] = [
  { dx: 8, dy: 8, blur: 8, color: shade, opacity: 1 },
  { dx: -8, dy: -8, blur: 8, color: light, opacity: 1 },
];

function Shadows({
  id,
  shadows,
  inside,
}: {
  id: string;
  shadows: Shadow[];
  inside?: boolean;
}) {
  const layers = shadows.map((_, index) => (
    <feMergeNode key={index} in={`shadow-${index}`} />
  ));
  return (
    <filter
      id={id}
      x="-25%"
      y="-25%"
      width="150%"
      height="150%"
      colorInterpolationFilters="sRGB"
    >
      {shadows.map(({ dx, dy, blur, color, opacity }, index) => (
        <Fragment key={index}>
          <feOffset in="SourceAlpha" dx={dx} dy={dy} />
          <feGaussianBlur stdDeviation={blur} result="soft" />
          {/* Innenschatten: die Form ohne ihre verschobene Kopie */}
          {inside && (
            <feComposite
              in="SourceAlpha"
              in2="soft"
              operator="out"
              result="soft"
            />
          )}
          <feFlood style={{ floodColor: color }} floodOpacity={opacity} />
          <feComposite in2="soft" operator="in" result={`shadow-${index}`} />
        </Fragment>
      ))}
      <feMerge>
        {!inside && layers}
        <feMergeNode in="SourceGraphic" />
        {inside && layers}
      </feMerge>
    </filter>
  );
}

/** Steht einmal auf der Seite. `sound-key.module.css` wählt je nach Zustand einen Filter aus. */
export function SoundShadows() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: "absolute" }}
    >
      <defs>
        <Shadows id="sound-raised" shadows={raised} />
        <Shadows id="sound-lifted" shadows={lifted} />
        <Shadows id="sound-pressed" shadows={pressed} inside />
      </defs>
    </svg>
  );
}
