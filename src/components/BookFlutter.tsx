import { useId, type CSSProperties } from 'react';

function PaperButterfly({ className }: { className: string }) {
  const id = useId().replace(/:/g, '');
  const upperGrad = `url(#bfu${id})`;
  const lowerGrad = `url(#bfl${id})`;

  const wing = (
    <>
      <path
        className="bf-paper"
        style={{ fill: upperGrad }}
        d="M30 22.6C26.4 12.4 17.6 5 8.6 5.6 4.4 5.9 3.6 10.2 6 13.8 9.6 19.2 18.4 22.6 30 23.2Z"
      />
      <path
        className="bf-paper"
        style={{ fill: lowerGrad }}
        d="M30 24.2C23.4 25.2 14.6 28.6 12.8 34.4 11.6 38.4 15 41.6 19.6 40.2 24.6 38.6 28.2 31.2 30 25Z"
      />
      <circle className="bf-punch" cx="10.4" cy="10.6" r="1.05" />
      <circle className="bf-punch" cx="17.6" cy="35.4" r=".8" />
    </>
  );

  return (
    <svg className={className} viewBox="0 0 60 48" aria-hidden="true">
      <defs>
        <linearGradient id={`bfu${id}`} x1="30" y1="23" x2="5" y2="7" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8c1630" />
          <stop offset=".22" stopColor="#c23552" />
          <stop offset="1" stopColor="#e2788a" />
        </linearGradient>
        <linearGradient id={`bfl${id}`} x1="30" y1="24" x2="13" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7d1229" />
          <stop offset=".3" stopColor="#ad2944" />
          <stop offset="1" stopColor="#d2617a" />
        </linearGradient>
      </defs>
      <g className="bf-wing bf-wing-l">{wing}</g>
      <g className="bf-wing bf-wing-r">
        <g transform="matrix(-1 0 0 1 60 0)">{wing}</g>
      </g>
    </svg>
  );
}

const TRAIL_POINTS: Record<'a' | 'b', [number, number, number][]> = {
  a: [
    [119, -193, 0.1],
    [87, -176, 0.2],
    [56, -159, 0.3],
    [48, -122, 0.42],
    [60, -82, 0.52],
    [54, -40, 0.66],
    [26, -24, 0.76],
    [7, -9, 0.88],
  ],
  b: [
    [-111, 99, 0.1],
    [-82, 78, 0.2],
    [-53, 57, 0.3],
    [-45, 20, 0.45],
    [-65, -10, 0.55],
    [-61, -24, 0.68],
    [-31, -14, 0.78],
    [-8, -5, 0.9],
  ],
};

const DUST_OFFSETS: [number, number, number, number][] = [
  [0, 0, 0, 0],
  [-6, 4, 0.03, 1],
  [7, -3, 0.05, 2],
];

function ButterflyTrail({ side }: { side: 'a' | 'b' }) {
  return (
    <span className={`bf-trail bf-trail-${side}`}>
      {TRAIL_POINTS[side].flatMap(([x, y, t], i) =>
        DUST_OFFSETS.map(([dx, dy, dt, kind], j) => (
          <i
            key={`${i}-${j}`}
            className={`bf-dust bf-dust-${kind}`}
            style={
              {
                '--x': `${x + dx}px`,
                '--y': `${y + dy}px`,
                '--t': t + dt,
                '--sway': `${(i + j) % 2 ? 6 : -6}px`,
                '--fall': `${34 + (((i * 7 + j * 11) % 5) * 8)}px`,
              } as CSSProperties
            }
          />
        ))
      )}
      <i
        className="bf-dust bf-dust-1 bf-twinkle"
        style={{ '--x': '-16px', '--y': '-10px' } as CSSProperties}
      />
      <i
        className="bf-dust bf-dust-2 bf-twinkle"
        style={{ '--x': '18px', '--y': '12px', '--tw': '2.4s' } as CSSProperties}
      />
    </span>
  );
}

const PETALS = [0, 1, 2, 3, 4, 5, 6];

export function BookFlutter() {
  return (
    <div className="book-flutter" aria-hidden="true">
      {PETALS.map((idx) => (
        <i key={idx} className="book-petal" />
      ))}
      <ButterflyTrail side="a" />
      <ButterflyTrail side="b" />
      <PaperButterfly className="book-butterfly bf-a" />
      <PaperButterfly className="book-butterfly bf-b" />
    </div>
  );
}
