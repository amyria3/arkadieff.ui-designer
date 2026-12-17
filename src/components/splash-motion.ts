/**
 * Grafik der Splash-Seite: „I translate human nature into concepts“.
 * Links liegen die Punkte ungeordnet, nach rechts ordnen sie sich zum Raster.
 * Die Punkte folgen den einzelnen Textzeilen und nicht dem Rahmen des Textblocks.
 * Das erste Scrollen stößt die Bewegung an, dann läuft sie zu Ende: Die Seite hält kurz an,
 * der Leitsatz verschwindet und der Name steigt an seine Stelle. Die Punkte weichen aus und sammeln sich darunter,
 * direkt unter dem Namen erscheinen nacheinander die Stichpunkte, die Buttons rücken hinterher.
 * Alle Maße sind Pixel auf der Bühne.
 */

import { eyeRatio, startEye } from "./eye-motion";
import { approach, beatsSince } from "./motion";

type Area = { left: number; right: number; top: number; bottom: number };

type Point = {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  side: number;
  delay: number;
  size: number;
  scale: number;
  vx: number;
  vy: number;
};

/** Ab diesem Anteil der Breite steht das Raster. Höher heißt: Das Chaos reicht weiter nach rechts. */
const orderedFrom = 1.02;
/** So lange dauert der Aufstieg des Namens, in Millisekunden */
const riseTime = 1500;
/** Bis zu diesem Vielfachen seiner Größe verdrängt das Auge die Punkte. */
const eyeReach = 1.9;
const clamp = (t: number) => Math.min(1, Math.max(0, t));
const smooth = (t: number) => clamp(t) ** 2 * (3 - 2 * clamp(t));
/** Feste Zufallsfolge, damit das Bild bei jedem Laden gleich aussieht */
const randomizer = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

/** Abstand eines Punktes zum Rand einer Fläche, innerhalb 0. An den Ecken entsteht so eine Rundung. */
const distanceTo = (area: Area, x: number, y: number) =>
  Math.hypot(
    Math.max(area.left - x, 0, x - area.right),
    Math.max(area.top - y, 0, y - area.bottom),
  );

/** Schmale Ritze zwischen zwei Zeilen: Dort stünden nur einzelne Punkte, deshalb bleibt sie frei. */
const gapBetween = (upper: Area, lower: Area, size: number): Area[] => {
  const left = Math.max(upper.left, lower.left);
  const right = Math.min(upper.right, lower.right);
  const height = lower.top - upper.bottom;
  return height >= 0 && height < size && right > left
    ? [{ left, right, top: upper.bottom, bottom: lower.top }]
    : [];
};
const withGaps = (areas: Area[], size: number) => [
  ...areas,
  ...areas.flatMap((upper) =>
    areas.flatMap((lower) => gapBetween(upper, lower, size)),
  ),
];
const lift = (area: Area, by: number): Area => ({
  ...area,
  top: area.top - by,
  bottom: area.bottom - by,
});

export function startSplash(stage: HTMLElement): () => void {
  const canvas = stage.querySelector("canvas");
  const context = canvas?.getContext("2d");
  const screen = stage.closest<HTMLElement>("header");
  const track = screen?.parentElement;
  if (!canvas || !context || !screen || !track) return () => {};

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const begin = performance.now();
  const pointer = { x: -9999, y: -9999 };
  /** Name und Rolle: Ausgangslage, Höhe samt Abstand, Weg nach oben, Textzeilen */
  const title = { top: 0, bottom: 0, height: 0, rise: 0, lines: [] as Area[] };
  let points: Point[] = [];
  /** Stichpunkte in der Ausgangslage, reach: Unterkante der Zeile, gemessen ab dem Namen */
  let rows: { item: HTMLElement; line: Area; reach: number; part: number }[] =
    [];
  /** Leitsatz: verschwindet, bevor der Name an seine Stelle rückt */
  const idea = { item: null as HTMLElement | null, areas: [] as Area[] };
  /** Buttons: Ausgangslage, Abstand zum Text darüber, Weg nach oben */
  const actions = {
    area: { left: 0, right: 0, top: 0, bottom: 0 },
    space: 0,
    rise: 0,
  };
  /** Auge in der Mitte der Punkte: Platz vor und nach der Bewegung */
  const eyePlaces = {
    before: { x: 0, y: 0, width: 0 },
    after: { x: 0, y: 0, width: 0 },
  };
  /** Wo gerade Text und Buttons stehen */
  let occupied: Area[] = [];
  /** Grenzen des Punktfelds. Wer darüber hinausgeschoben wird, verschwindet, statt sich am Rand zu stauen. */
  let field: Area = { left: 0, right: 0, top: 0, bottom: 0 };
  let width = 0;
  let height = 0;
  let margin = 0;
  /** Abstand der Punkte zum Text */
  let gap = 0;
  let step = 0;
  let frame = 0;
  let last = begin;
  /** Stand der Bewegung, 0 bis 1 */
  let clock = 0;
  let color = "";

  /** Ist die Seite angestoßen? Ab dann läuft die Bewegung bis zum Ende, ganz oben wieder zurück. */
  const started = () => {
    if (calm || track.offsetHeight <= screen.offsetHeight) return false;
    const overhang = Math.max(0, screen.offsetHeight - innerHeight);
    return -track.getBoundingClientRect().top - overhang > 4;
  };

  const arrange = () => {
    // Das Punktfeld ist höher als die Bühne: Es reicht bis auf den Grund des nächsten Abschnitts.
    if (canvas.offsetWidth === width && canvas.offsetHeight === height) return;
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    const ratio = Math.min(2, devicePixelRatio);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    color = getComputedStyle(canvas).color;
    // Passt die Seite nicht ins Fenster, hält sie erst an, wenn ihr unteres Ende sichtbar ist.
    track.style.setProperty(
      "--stop",
      `${Math.min(0, innerHeight - screen.offsetHeight)}px`,
    );

    // Alles in der Ausgangslage messen
    stage.style.setProperty("--rise", "0px");
    stage.style.setProperty("--follow", "0px");
    const items = [
      ...stage.querySelectorAll<HTMLElement>("[data-strengths] li"),
    ];
    for (const item of items) item.removeAttribute("style");
    const box = stage.getBoundingClientRect();
    const place = (rect: DOMRect): Area => ({
      left: rect.left - box.left,
      right: rect.right - box.left,
      top: rect.top - box.top,
      bottom: rect.bottom - box.top,
    });
    const measure = (selector: string) =>
      place((stage.querySelector(selector) ?? stage).getBoundingClientRect());
    /** Jede Textzeile einzeln, vom höchsten bis zum tiefsten Buchstaben */
    const measureLines = (selector: string) => {
      const lines: Area[] = [];
      const texts = document.createTreeWalker(
        stage.querySelector(selector) ?? stage,
        NodeFilter.SHOW_TEXT,
      );
      const range = document.createRange();
      for (let text = texts.nextNode(); text; text = texts.nextNode()) {
        const style = getComputedStyle(text.parentElement ?? stage);
        context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const glyphs = context.measureText(text.textContent ?? "");
        range.selectNodeContents(text);
        for (const rect of range.getClientRects()) {
          if (rect.width < 1) continue;
          const line = place(rect);
          line.top +=
            glyphs.fontBoundingBoxAscent - glyphs.actualBoundingBoxAscent;
          line.bottom -=
            glyphs.fontBoundingBoxDescent - glyphs.actualBoundingBoxDescent;
          lines.push(line);
        }
      }
      return lines;
    };
    idea.item = stage.querySelector("[data-idea]");
    idea.item?.removeAttribute("style");
    const start = measure("[data-idea]");
    const name = measure("[data-title]");
    const list = measure("[data-strengths]");
    margin = start.left;
    step = Math.max(13, width * 0.0135);
    gap = step * 1.1;
    const left = margin;
    const right = width - margin;
    /** Passen neben einen Text nur noch wenige Punktreihen, bleibt der Streifen bis zum Rand frei. */
    const toEdge = (area: Area): Area =>
      right - area.right < gap + step * 3 ? { ...area, right } : area;
    title.top = name.top;
    title.bottom = name.bottom;
    title.height = name.bottom - name.top;
    title.lines = measureLines("[data-title]").map(toEdge);
    // Am Ende steht der Name auf der Höhe des Leitsatzes, gemessen an den Buchstaben.
    const ideaLines = measureLines("[data-idea]").map(toEdge);
    title.rise = Math.max(
      0,
      (title.lines[0]?.top ?? 0) - (ideaLines[0]?.top ?? 0),
    );

    // Der Strich vor dem Text gehört zur Zeile.
    const strengths = measureLines("[data-strengths]").map((line) =>
      toEdge({ ...line, left: list.left }),
    );
    rows = items.flatMap((item, index) => {
      const line = strengths[index];
      const reach = item.getBoundingClientRect().bottom - box.top - name.bottom;
      return line ? [{ item, line, reach, part: 0 }] : [];
    });

    const buttons = [...stage.querySelectorAll("[data-actions] > *")].map(
      (item) => place(item.getBoundingClientRect()),
    );
    actions.area = toEdge({
      left: Math.min(...buttons.map((button) => button.left)),
      right: Math.max(...buttons.map((button) => button.right)),
      top: Math.min(...buttons.map((button) => button.top)),
      bottom: Math.max(...buttons.map((button) => button.bottom)),
    });
    // Am Ende haben die Buttons zum letzten Stichpunkt denselben Abstand wie anfangs zur Rolle.
    actions.space = actions.area.top - name.bottom;
    actions.rise = title.rise - (list.bottom - name.bottom);

    // Das Punktfeld füllt die ganze Bühne und spart den Text aus.
    idea.areas = withGaps(ideaLines, step * 4);
    // Ohne Bewegung steht alles still, dann bleibt jeder Text frei. Sonst sind nur die Zeilen neben Name und Rolle
    // fest ausgespart, allem anderen weichen die Punkte beim Zeichnen aus.
    const still = calm
      ? withGaps(
          [...ideaLines, ...title.lines, ...strengths, actions.area],
          step * 4,
        )
      : [];
    const beside = withGaps(title.lines, step * 4);

    const top = Math.min(...ideaLines.map((line) => line.top));
    const bottom = height;
    const floor = actions.area.bottom;

    // Das Auge sitzt anfangs zwischen Leitsatz und Name, danach neben den Stichpunkten oder unter den Buttons,
    // je nachdem, wo mehr Platz ist. Passt es nirgends, bleibt es weg.
    const fit = (area: Area) => {
      const eyeHeight = Math.min(
        190,
        0.47 * (area.bottom - area.top),
        (0.4 * (area.right - area.left)) / eyeRatio,
      );
      return {
        x: (area.left + area.right) / 2,
        y: (area.top + area.bottom) / 2,
        width: eyeHeight >= 58 ? eyeHeight * eyeRatio : 0,
      };
    };
    field = { left, right, top, bottom };
    const above = { left, right, top, bottom: title.lines[0]?.top ?? bottom };
    const beforeEye = fit(above);
    const ideaEnd = Math.max(...ideaLines.map((line) => line.right)) + gap;
    const listEnd = Math.max(list.left, ...strengths.map((line) => line.right));
    const nameEnd = (title.lines.at(-2)?.bottom ?? 0) - title.rise;
    const besideList = fit({
      left: listEnd,
      right,
      top: nameEnd,
      bottom: floor,
    });
    const belowActions = fit({
      left,
      right,
      top: floor - actions.rise,
      bottom: floor,
    });
    eyePlaces.before =
      beforeEye.x - beforeEye.width * 0.56 > ideaEnd
        ? beforeEye
        : fit({
            ...above,
            top: Math.max(...ideaLines.map((line) => line.bottom)),
          });
    eyePlaces.after =
      besideList.width >= belowActions.width ? besideList : belowActions;
    // An beiden Plätzen ist es ungefähr gleich groß.
    if (eyePlaces.before.width)
      eyePlaces.after.width = Math.min(
        eyePlaces.after.width,
        eyePlaces.before.width * 1.1,
      );
    const eyeSpot = {
      ...eyePlaces.before,
      rx: eyePlaces.before.width * 0.56,
      ry: (eyePlaces.before.width / eyeRatio) * 0.58,
    };
    const covered = (x: number, y: number) =>
      (calm &&
        eye &&
        eyeSpot.width &&
        Math.hypot((x - eyeSpot.x) / eyeSpot.rx, (y - eyeSpot.y) / eyeSpot.ry) <
          1) ||
      [...still, ...(y >= title.top && y < title.bottom ? beside : [])].some(
        (area) => distanceTo(area, x, y) < gap,
      );

    const random = randomizer(7);
    // Zum nächsten Abschnitt hin fransen die Punkte aus: mal weiter, mal kürzer, nach unten kleiner und lockerer.
    const fray = randomizer(11);
    const edge = stage.offsetHeight - step;
    const fringe = (x: number) =>
      0.62 +
      0.24 * Math.sin(x / (step * 3.1)) +
      0.2 * Math.sin(x / (step * 1.3) + 2);
    points = [];
    for (let x = right; x >= left; x -= step)
      for (let y = bottom; y >= top; y -= step) {
        const order = clamp((x - left) / (right - left) / orderedFrom);
        const disorder = (1 - order) ** 1.15;
        const angle = random() * Math.PI * 2;
        const reach = random() * disorder * step * 3.4;
        const dot = step * 0.1 * (1 + random() * disorder * 1.9);
        // Was links, oben oder unten über den Rand des Feldes ragt, wird zurückgespiegelt.
        const inside = (value: number) =>
          margin + dot + Math.abs(value - margin - dot);
        const depth = clamp((y - edge) / (bottom - edge));
        const loose = () => (fray() - 0.5) * depth * step * 1.1;
        const homeX = Math.min(
          right,
          inside(x + Math.cos(angle) * reach + loose()),
        );
        const lowest = bottom - dot;
        const homeY =
          top +
          Math.abs(
            lowest -
              Math.abs(lowest - (y + Math.sin(angle) * reach + loose())) -
              top,
          );
        const torn = depth > fringe(x) * (0.5 + fray() * 0.9);
        if (torn || covered(homeX, homeY)) continue;
        points.push({
          homeX,
          homeY,
          x: calm
            ? homeX
            : Math.min(right, inside(homeX + (random() - 0.5) * width * 0.3)),
          y: calm ? homeY : homeY + (random() - 0.5) * height * 0.5,
          side: random() - 0.5,
          delay: order * 500,
          size: dot * (1 - 0.3 * depth),
          scale: 1,
          vx: 0,
          vy: 0,
        });
      }
  };

  const render = (now: number) => {
    arrange();
    const elapsed = calm ? Infinity : now - begin;
    const beats = beatsSince(last, now);
    const { force, keep } = approach(0.19, beats);
    last = now;
    const target = started() ? 1 : 0;
    clock = clamp(clock + ((target ? beats : -beats) * 1000) / 60 / riseTime);
    const progress = smooth(clock);
    const rise = title.rise * progress;
    const top = title.top - rise;
    const follow = actions.rise * progress;
    stage.style.setProperty("--rise", `${-rise}px`);
    stage.style.setProperty("--follow", `${-follow}px`);

    /** Wie weit etwas auf Höhe y dem Namen schon nach unten ausgewichen ist, 0 bis 1. Am Ende sind alle vorbei. */
    const passed = (y: number, reach: number) =>
      y < title.top
        ? smooth(
            (y -
              top +
              Math.min(rise, reach * 0.4) +
              reach * smooth((progress - 0.5) * 2)) /
              reach,
          )
        : 0;

    // Zwischen Name und Buttons öffnet sich beim Scrollen Platz. Eine Zeile erscheint, sobald sie hineinpasst.
    const space = actions.space + rise - follow;
    const visible = title.lines.slice(-1).map((line) => lift(line, rise));
    const clearings = withGaps(title.lines, step * 4).map((area) => ({
      area: lift(area, rise),
      size: gap,
    }));
    if (!calm) {
      const left = 1 - smooth(clock / 0.4);
      if (idea.item) {
        idea.item.style.opacity = String(left);
        idea.item.style.transform = `translateY(${-0.6 * (1 - left)}em)`;
      }
      if (left)
        for (const area of idea.areas)
          clearings.push({ area, size: gap * left });

      for (const row of rows) {
        row.part = smooth(
          (space - row.reach - actions.space * 0.35) / (actions.space * 0.65),
        );
        row.item.style.transform = `translateY(${0.6 * (1 - row.part)}em)`;
        row.item.style.opacity = String(row.part);
        if (!row.part) continue;
        const line = lift(row.line, rise);
        for (const area of [
          line,
          ...visible.flatMap((upper) => gapBetween(upper, line, step * 4)),
        ])
          clearings.push({ area, size: gap * row.part });
        visible.push(line);
      }
      const buttons = lift(actions.area, follow);
      for (const area of [
        buttons,
        ...visible.flatMap((upper) => gapBetween(upper, buttons, step * 4)),
      ])
        clearings.push({ area, size: gap });
      occupied = [
        ...(left ? idea.areas : []),
        ...visible,
        ...title.lines.map((line) => lift(line, rise)),
        buttons,
      ];
    }

    // Während der Name vorbeizieht, schließt sich das Auge und taucht an seinem neuen Platz wieder auf.
    const spot = clock < 0.5 ? eyePlaces.before : eyePlaces.after;
    const shown = 1 - smooth(clock / 0.25) + smooth((clock - 0.75) / 0.25);
    eye?.place(spot.x, spot.y, spot.width, spot.width ? shown : 0);
    const hole = eye?.area();

    context.clearRect(0, 0, width, height);
    context.fillStyle = color;
    let moving = !calm && (elapsed <= 1800 || clock !== target);
    for (const point of points) {
      // Punkte neben dem Namen steigen mit ihm auf, alle darüber machen ihm Platz.
      const beside = point.homeY >= title.top && point.homeY < title.bottom;
      if (!calm && elapsed > point.delay) {
        const way = passed(point.homeY, title.height * 0.6);
        const homeY = point.homeY + (beside ? -rise : way * title.height);
        const dodge = Math.sin(way * Math.PI) * point.side * title.height * 0.9;
        const goal = { x: point.homeX + dodge, y: homeY };
        if (hole && hole.rx > 1) {
          // Rund um das Auge rücken die Punkte nach außen, je näher, desto weiter.
          const x = (goal.x - hole.x) / hole.rx;
          const y = (goal.y - hole.y) / hole.ry;
          const near = Math.hypot(x, y) || 0.01;
          if (near < eyeReach) {
            const factor = (1 + (near * (eyeReach - 1)) / eyeReach) / near;
            goal.x = hole.x + x * factor * hole.rx;
            goal.y = hole.y + y * factor * hole.ry;
          }
        }
        const awayX = goal.x - pointer.x;
        const awayY = goal.y - pointer.y;
        const distance = Math.hypot(awayX, awayY) || 1;
        const push = Math.max(0, 1 - distance / 130) ** 2 * 46;
        point.vx =
          (point.vx + (goal.x + (awayX / distance) * push - point.x) * force) *
          keep;
        point.vy =
          (point.vy + (goal.y + (awayY / distance) * push - point.y) * force) *
          keep;
        point.x += point.vx * beats;
        point.y += point.vy * beats;
        // Wer gerade am Namen vorbeimuss oder auf Stichpunkten und Buttons liegt, macht sich klein, damit der Text lesbar bleibt.
        const hidden =
          distanceTo(field, goal.x, goal.y) > 4 ||
          point.x < field.left + point.size - 1 ||
          point.x > field.right + 4 ||
          clearings.some(
            ({ area, size }) => distanceTo(area, point.x, point.y) < size,
          );
        point.scale += ((hidden ? 0 : 1) - point.scale) * (1 - 0.7 ** beats);
        if (
          Math.abs(point.vx) + Math.abs(point.vy) > 0.02 ||
          Math.abs((hidden ? 0 : 1) - point.scale) > 0.01
        )
          moving = true;
      } else if (!calm) moving = true;
      if (point.scale < 0.03) continue;
      context.beginPath();
      context.arc(point.x, point.y, point.size * point.scale, 0, Math.PI * 2);
      context.fill();
    }
    frame = moving ? requestAnimationFrame(render) : 0;
  };

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  const rearrange = () => {
    width = 0;
    wake();
  };
  const move = (event: PointerEvent) => {
    const box = stage.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    wake();
  };
  const leave = () => {
    pointer.x = pointer.y = -9999;
    wake();
  };
  const drawing = stage.querySelector<SVGSVGElement>("[data-eye]");
  const eye = drawing
    ? startEye(drawing, stage, {
        calm,
        changed: wake,
        free: ({ x, y, rx, ry }) =>
          !occupied.some(
            (area) =>
              area.left < x + rx * 0.85 &&
              area.right > x - rx * 0.85 &&
              area.top < y + ry * 0.8 &&
              area.bottom > y - ry * 0.8,
          ),
      })
    : null;
  const observer = new ResizeObserver(wake);
  observer.observe(stage);
  // Mit den echten Schriften verschieben sich die Textzeilen
  document.fonts.ready.then(rearrange);
  if (!calm) {
    addEventListener("scroll", wake, { passive: true });
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", leave);
  }
  wake();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    eye?.stop();
    removeEventListener("scroll", wake);
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerleave", leave);
  };
}
