import styles from "./shelf.module.css";

const columns = 8;
const size = 60;
const pitch = 72;

/** Oberkanten der vier Reihen. Zwischen der zweiten und dritten liegt der Gang. */
const rows = [0, pitch, 264, 264 + pitch] as const;

/** Der freie Platz, den die letzte Kiste findet */
const free = { column: 6, row: 1 } as const;

const aisle = 198;
const target = {
  x: free.column * pitch + size / 2,
  y: rows[free.row] + size / 2,
};

/** Abstraktes Regal von oben: Jede Kiste hat ihren Platz, die letzte fährt auf kürzestem Weg zu ihrem. */
export function Shelf({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${columns * pitch - (pitch - size)} ${rows[3] + size}`}
      className={className}
      role="img"
      aria-label="Shelves from above. Every box is in its place, and the last one takes a clear path to the only free spot."
    >
      {rows.map((y, row) =>
        Array.from({ length: columns }, (_, column) =>
          row === free.row && column === free.column ? null : (
            <rect
              key={`${row}-${column}`}
              x={column * pitch}
              y={y}
              width={size}
              height={size}
              rx="2"
              className={styles.box}
            />
          ),
        ),
      )}
      <path
        d={`M0 ${aisle}H${target.x}V${target.y}`}
        pathLength="1"
        className={styles.path}
      />
      <rect
        x={target.x - size / 2}
        y={target.y - size / 2}
        width={size}
        height={size}
        rx="2"
        className={styles.last}
      />
    </svg>
  );
}
