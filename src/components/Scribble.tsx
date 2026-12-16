type Shape = { width: number; height: number; loops: number; tangleEnd: number; settles?: boolean };

/**
 * Builds a pen line whose loops shrink as it moves right, until it runs straight off the page.
 * It straightens at mid height, or along the bottom edge when it settles.
 */
function tanglePath({ width, height, loops, tangleEnd, settles }: Shape): string {
  const mid = height / 2;
  const steps = loops * 40;
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * loops * Math.PI * 2;
    const wobble = 0.72 + 0.28 * Math.sin(angle * 0.37 + 1);
    const radius = (mid - 6) * Math.pow(1 - t, 0.8) * wobble;
    const drop = settles ? mid * Math.pow(t, 1.6) : 0;
    const x = mid + (tangleEnd - mid) * Math.pow(t, 1.35) + radius * Math.cos(angle * 1.03);
    const y = mid + drop + radius * Math.sin(angle + 0.8 * Math.sin(angle * 0.21));
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  // When it settles, the line it lands on takes over. Otherwise it runs past the side of any screen.
  return `M${points.join("L")}L${settles ? `${tangleEnd + 20} ${height}` : `${width * 2} ${mid}`}`;
}

const line = {
  className: "scribble",
  pathLength: 1,
  fill: "none",
  stroke: "var(--color-ink)",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const shapes = [
  { className: "block translate-y-[1.5px] sm:hidden", strokeWidth: 2.75, width: 360, height: 112, loops: 9, tangleEnd: 270, settles: true },
  { className: "hidden translate-y-[1.5px] sm:block lg:hidden", strokeWidth: 3, width: 720, height: 170, loops: 12, tangleEnd: 520, settles: true },
  { className: "hidden lg:block", strokeWidth: 3.5, width: 1200, height: 230, loops: 10, tangleEnd: 480 },
];

/** The page's signature: a tangle that straightens into a line. Decorative. */
export function Scribble() {
  return (
    <div aria-hidden="true">
      {shapes.map(({ className, strokeWidth, ...shape }) => (
        <svg key={className} viewBox={`0 0 ${shape.width} ${shape.height}`} className={`w-full overflow-visible ${className}`}>
          <path d={tanglePath(shape)} strokeWidth={strokeWidth} {...line} />
        </svg>
      ))}
    </div>
  );
}
