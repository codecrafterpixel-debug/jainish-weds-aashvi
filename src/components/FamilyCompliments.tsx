import type { CSSProperties } from 'react';
import { MEDIA } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { Motes } from './Motes';

const step = (i: number): CSSProperties => ({ '--i': i } as CSSProperties);

const SCENE_LAYERS: [string, string][] = [
  ['wall', '/fc-scene-wall-v1.webp'],
  ['low-l', '/fc-scene-low-l-v1.webp'],
  ['low-r', '/fc-scene-low-r-v1.webp'],
  ['top-l', '/fc-scene-top-l-v1.webp'],
  ['top-r', '/fc-scene-top-r-v1.webp'],
  ['parasol', '/fc-scene-parasol-v1.webp'],
];

const PETALS: CSSProperties[] = [
  [8, 15, 0, 40],
  [22, 18, -6, -30],
  [30, 16, -11, 55],
  [70, 17, -3, -45],
  [80, 14, -8, 30],
  [90, 19, -13, -60],
  [14, 20, -16, 70],
].map(
  ([x, t, d, drift], idx) =>
    ({
      '--x': `${x}%`,
      '--t': `${t}s`,
      '--d': `${d}s`,
      '--drift': `${drift}px`,
      '--sway': `${drift > 0 ? 18 : -18}px`,
      '--petal': idx % 3 ? '#d93a74' : '#f7ead2',
    }) as CSSProperties
);

export function FamilyCompliments() {
  const { copy } = useLanguage();
  const [elder1, elder2] = copy.elders;

  return (
    <section
      className="family-compliments"
      id="compliments"
      aria-labelledby="compliments-title"
    >
      <div className="fc-scene" aria-hidden="true">
        <picture className="fc-mobile-art">
          <source media="(pointer:coarse)" srcSet={MEDIA.complimentsMobileBg} />
          <img
            src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
            alt=""
            width="942"
            height="1670"
            loading="lazy"
            decoding="async"
          />
        </picture>
        {SCENE_LAYERS.map(([key, src]) => (
          <img
            key={key}
            className={`fc-art fc-${key}`}
            src={src}
            alt=""
            width="942"
            height="1670"
            loading="lazy"
            decoding="async"
          />
        ))}
        <span className="fc-rays" />
        <span className="fc-petals">
          {PETALS.map((style, i) => (
            <i key={i} style={style} />
          ))}
        </span>
      </div>

      <Motes count={7} tone="warm" />
      <span className="fc-light" aria-hidden="true" />

      <div className="fc-copy">
        <p className="fc-kicker fx" style={step(0)}>
          {copy.complimentsKicker}
        </p>
        <p className="fc-elders fx" style={step(1)}>
          <span>{elder1}</span>
          <span>{elder2}</span>
        </p>
        <span className="fc-rule" aria-hidden="true">
          <i />✦<i />
        </span>
        <h2 id="compliments-title" className="fc-title fx" style={step(3)}>
          {copy.complimentsTitleBefore}
          <em>{copy.complimentsTitleEm}</em>
          {copy.complimentsTitleAfter}
        </h2>
        <ul className="fc-list">
          {copy.complimentsList.map(([left, right], idx) => (
            <li key={left} className="fx" style={step(4 + idx)}>
              <span className="fc-pair-line">{left}</span>
              <span className="fc-pair-line">
                <em>&amp;</em> {right}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
