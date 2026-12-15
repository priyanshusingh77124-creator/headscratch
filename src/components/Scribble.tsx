/** Builds a pen line whose loops shrink as it moves right, until it runs straight. */
function tanglePath(width: number, height: number, loops: number, tangleEnd: number): string {
  const mid = height / 2;
  const steps = loops * 40;
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * loops * Math.PI * 2;
    const wobble = 0.72 + 0.28 * Math.sin(angle * 0.37 + 1);
    const radius = (mid - 6) * Math.pow(1 - t, 0.8) * wobble;
    const x = mid + (tangleEnd - mid) * Math.pow(t, 1.35) + radius * Math.cos(angle * 1.03);
    const y = mid + radius * Math.sin(angle + 0.8 * Math.sin(angle * 0.21));
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${points.join("L")}L${width} ${mid}`;
}

const wide = tanglePath(1200, 230, 13, 760);
const narrow = tanglePath(360, 130, 9, 250);

const line = {
  className: "scribble",
  pathLength: 1,
  fill: "none",
  stroke: "var(--color-ink)",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** The page's signature: a tangle that straightens into a line. Decorative. */
export function Scribble() {
  return (
    <div aria-hidden="true">
      <svg viewBox="0 0 1200 230" className="hidden w-full sm:block">
        <path d={wide} strokeWidth="4" {...line} />
      </svg>
      <svg viewBox="0 0 360 130" className="w-full sm:hidden">
        <path d={narrow} strokeWidth="2.75" {...line} />
      </svg>
    </div>
  );
}
