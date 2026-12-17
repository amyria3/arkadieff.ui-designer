/**
 * Bewegung des Auges: Es folgt der Maus mit dem Blick, blinzelt und lässt sich verschieben.
 * Fährt die Maus darüber und weiter, will es kurz mit und schnappt zurück.
 * Maße in der Zeichnung sind Einheiten der viewBox, alle übrigen Pixel auf der Bühne.
 */

import { approach, beatsSince } from "./motion";

export type Ellipse = { x: number; y: number; rx: number; ry: number };
type Vector = { x: number; y: number };

type Options = {
  /** Ohne Bewegung steht das Auge still an seinem Platz. */
  calm: boolean;
  /** Das Auge hat sich bewegt, das Punktfeld muss neu zeichnen. */
  changed: () => void;
  /** Liegt an dieser Stelle kein Text? */
  free: (area: Ellipse) => boolean;
};

/** Seitenverhältnis der viewBox */
export const eyeRatio = 400 / 340;

const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));
/** Ein Schritt auf das Ziel zu. Antwortet, ob noch Weg übrig ist. */
const move = (
  value: Vector,
  speed: Vector,
  target: Vector,
  pace: number,
  beats: number,
) => {
  const { force, keep } = approach(pace, beats);
  for (const axis of ["x", "y"] as const) {
    speed[axis] = (speed[axis] + (target[axis] - value[axis]) * force) * keep;
    value[axis] += speed[axis] * beats;
  }
  return (
    Math.abs(speed.x) + Math.abs(speed.y) > 0.01 ||
    Math.hypot(target.x - value.x, target.y - value.y) > 0.05
  );
};

export function startEye(
  eye: SVGSVGElement,
  stage: HTMLElement,
  { calm, changed, free }: Options,
) {
  const part = (name: string) =>
    eye.querySelector<SVGElement>(`[data-${name}]`);
  const iris = part("iris");
  const pupil = part("pupil");
  const belowLid = part("below-lid");
  const handle = part("handle");
  const lids = [...eye.querySelectorAll<SVGPathElement>("[data-lid]")].map(
    (path) => ({
      path,
      outline: path.getAttribute("d") ?? "",
      /** Wie weit dieser Teil mitgeht, wenn sich das Lid schließt */
      share: Number(path.dataset.lid),
    }),
  );

  // Oberer Rand der Augenöffnung, vom linken bis zum rechten Augenwinkel
  const opening = [
    ...(part("opening")?.getAttribute("d") ?? "").matchAll(
      /[ML]([\d.-]+) ([\d.-]+)/g,
    ),
  ].map(([, x, y]) => ({ x: Number(x), y: Number(y) }));
  const corner = opening.reduce(
    (best, point, index) => (point.x > (opening[best]?.x ?? 0) ? index : best),
    0,
  );
  const upper = opening.slice(0, corner + 1);
  /** Weg des Lids an der Stelle x, bis das Auge geschlossen ist */
  const closingWay = (x: number) => {
    const next = upper.findIndex((point) => point.x >= x);
    const from = upper[next - 1];
    const to = upper[next];
    const start = upper[0];
    const end = upper[upper.length - 1];
    if (!from || !to || !start || !end) return 0;
    const y = from.y + ((to.y - from.y) * (x - from.x)) / (to.x - from.x || 1);
    const along = (x - start.x) / (end.x - start.x);
    return Math.max(
      0,
      start.y + (end.y - start.y) * along + 34 * Math.sin(along * Math.PI) - y,
    );
  };

  const rest = { x: 0, y: 0, width: 0, shown: 0 };
  const pointer = { x: 0, y: 0, known: false };
  const gaze = { value: { x: 0, y: 0 }, speed: { x: 0, y: 0 } };
  const tug = { value: { x: 0, y: 0 }, speed: { x: 0, y: 0 } };
  /** Verschoben von Hand, home: letzter freier Platz */
  const moved = {
    value: { x: 0, y: 0 },
    speed: { x: 0, y: 0 },
    home: { x: 0, y: 0 },
  };
  let grip: Vector | null = null;
  let caught = false;
  /** Wann die Maus das Auge verlassen hat. Danach will es noch einen Moment mit. */
  let leftAt = 0;
  let blinkStart = 0;
  let timer = 0;
  let frame = 0;
  let last = 0;
  let drawnLid = NaN;

  const area = (): Ellipse => ({
    x: rest.x + moved.value.x + tug.value.x,
    y: rest.y + moved.value.y + tug.value.y,
    rx: rest.width * 0.56 * rest.shown,
    ry: (rest.width / eyeRatio) * 0.58 * rest.shown,
  });

  /** closed: 0 offen, 1 geschlossen */
  const drawLid = (closed: number) => {
    if (Math.abs(closed - drawnLid) < 0.002) return;
    drawnLid = closed;
    for (const { path, outline, share } of lids)
      path.setAttribute(
        "d",
        outline.replace(
          /([ML])([\d.-]+) ([\d.-]+)/g,
          (_, command: string, x: string, y: string) =>
            `${command}${x} ${(Number(y) + closingWay(Number(x)) * closed * share).toFixed(1)}`,
        ),
      );
    const edge = upper
      .map(({ x, y }) => `${x} ${(y + closingWay(x) * closed).toFixed(1)}`)
      .join("L");
    belowLid?.setAttribute("d", `M${edge}L440 400L0 400Z`);
  };

  const draw = (now: number) => {
    const beats = beatsSince(last, now);
    last = now;
    let moving = false;
    const before = area();
    const size = { width: rest.width, height: rest.width / eyeRatio };

    // Mitkommen: Wer über das Auge gefahren ist, zieht es ein kleines Stück mit.
    const toPointer = {
      x: pointer.x - (rest.x + moved.value.x),
      y: pointer.y - (rest.y + moved.value.y),
    };
    const away = Math.hypot(
      toPointer.x / (size.width / 2 || 1),
      toPointer.y / (size.height / 2 || 1),
    );
    if (away < 1) {
      caught = pointer.known && !grip;
      leftAt = now;
    } else if (now - leftAt > 240 || !pointer.known) caught = false;
    const distance = Math.hypot(toPointer.x, toPointer.y) || 1;
    const pull = caught ? Math.min(distance * 0.2, size.width * 0.14) : 0;
    if (caught && away >= 1) moving = true;
    const tugTarget = {
      x: (toPointer.x / distance) * pull,
      y: (toPointer.y / distance) * pull,
    };
    moving = move(tug.value, tug.speed, tugTarget, 0.26, beats) || moving;

    if (grip) {
      moved.value.x = clamp(
        pointer.x - grip.x,
        size.width * 0.4 - rest.x,
        stage.offsetWidth - size.width * 0.4 - rest.x,
      );
      moved.value.y = clamp(
        pointer.y - grip.y,
        size.height * 0.4 - rest.y,
        stage.offsetHeight - size.height * 0.4 - rest.y,
      );
    } else
      moving =
        move(moved.value, moved.speed, moved.home, 0.18, beats) || moving;

    const look = pointer.known && !grip ? toPointer : { x: 0, y: 0 };
    const far = Math.hypot(look.x, look.y) + size.width * 0.45 || 1;
    moving =
      move(
        gaze.value,
        gaze.speed,
        { x: look.x / far, y: look.y / far },
        0.24,
        beats,
      ) || moving;
    const { x, y } = gaze.value;
    const shiftX = x * 62;
    const shiftY = y * (y > 0 ? 26 : 12);
    iris?.setAttribute(
      "transform",
      `translate(${shiftX.toFixed(2)} ${shiftY.toFixed(2)})`,
    );
    pupil?.setAttribute(
      "transform",
      `translate(${(shiftX * 1.2).toFixed(2)} ${(shiftY * 1.35).toFixed(2)})`,
    );

    const blink = clamp((now - blinkStart) / 260, 0, 1);
    if (blink < 1) moving = true;
    // Das Lid folgt dem Blick nach unten. In der Hand reißt das Auge sich auf.
    const open = clamp(grip ? -0.08 : y * 0.16, -0.08, 0.2);
    drawLid(open + (1 - open) * Math.sin(blink * Math.PI) * 0.98);

    const now2 = area();
    eye.style.width = `${size.width}px`;
    eye.style.visibility = rest.shown > 0.02 ? "visible" : "hidden";
    eye.style.transform = `translate(${now2.x - size.width / 2}px, ${now2.y - size.height / 2}px) scale(${rest.shown})`;
    if (Math.abs(now2.x - before.x) + Math.abs(now2.y - before.y) > 0.02)
      changed();
    frame = moving && !calm ? requestAnimationFrame(draw) : 0;
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const look = (event: PointerEvent) => {
    const box = stage.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    pointer.known = true;
    wake();
  };
  const lose = () => {
    pointer.known = false;
    wake();
  };
  const grab = (event: PointerEvent) => {
    if (event.button || event.pointerType === "touch") return;
    event.preventDefault();
    look(event);
    moved.value.x += tug.value.x;
    moved.value.y += tug.value.y;
    tug.value = { x: 0, y: 0 };
    grip = { x: pointer.x - moved.value.x, y: pointer.y - moved.value.y };
    handle?.setPointerCapture(event.pointerId);
  };
  const release = () => {
    if (!grip) return;
    grip = null;
    moved.speed = { x: 0, y: 0 };
    // Auf Text bleibt das Auge nicht liegen, es gleitet an den letzten freien Platz zurück.
    if (free(area())) moved.home = { ...moved.value };
    wake();
  };
  const blinkLater = () => {
    timer = window.setTimeout(
      () => {
        blinkStart = performance.now();
        wake();
        blinkLater();
      },
      2600 + Math.random() * 4200,
    );
  };

  if (!calm) {
    addEventListener("pointermove", look);
    document.documentElement.addEventListener("pointerleave", lose);
    handle?.addEventListener("pointerdown", grab);
    handle?.addEventListener("pointerup", release);
    handle?.addEventListener("pointercancel", release);
    blinkLater();
  }

  return {
    area,
    /** Neuer Platz, Größe und Sichtbarkeit (0 bis 1). Ist das Auge verschwunden, vergisst es, wohin es geschoben wurde. */
    place: (x: number, y: number, width: number, shown: number) => {
      if (
        rest.x === x &&
        rest.y === y &&
        rest.width === width &&
        rest.shown === shown
      )
        return;
      Object.assign(rest, { x, y, width, shown });
      if (shown < 0.02) {
        moved.value = { x: 0, y: 0 };
        moved.home = { x: 0, y: 0 };
        grip = null;
      }
      wake();
    },
    stop: () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      removeEventListener("pointermove", look);
      document.documentElement.removeEventListener("pointerleave", lose);
      handle?.removeEventListener("pointerdown", grab);
      handle?.removeEventListener("pointerup", release);
      handle?.removeEventListener("pointercancel", release);
    },
  };
}
