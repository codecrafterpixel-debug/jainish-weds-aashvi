import type { CSSProperties } from 'react';

interface MotesProps {
  count?: number;
  tone?: 'light' | 'warm';
}

export function Motes({ count = 10, tone = 'light' }: MotesProps) {
  const items = Array.from({ length: count }, (_, i) => ({
    x: (i * 37 + 11) % 100,
    d: -((i * 1.9) % 10),
    t: 10 + ((i * 13) % 8),
    s: 2 + ((i * 7) % 3),
    drift: (i % 2 ? 1 : -1) * (8 + ((i * 5) % 14)),
  }));

  return (
    <span className={`motes motes-${tone}`} aria-hidden="true">
      {items.map((m, idx) => (
        <i
          key={idx}
          style={
            {
              '--x': `${m.x}%`,
              '--d': `${m.d}s`,
              '--t': `${m.t}s`,
              '--s': `${m.s}px`,
              '--drift': `${m.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}
