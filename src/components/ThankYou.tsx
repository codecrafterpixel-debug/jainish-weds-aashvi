import type { CSSProperties } from 'react';
import { FOOTER_CREDIT, MEDIA } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';

const GLITTER: CSSProperties[] = [
  [20.5, 67.2, 0],
  [23.4, 68.1, 0.7],
  [21.8, 69.2, 1.5],
  [24.6, 66.9, 2.2],
  [19.4, 68.6, 2.9],
  [78, 67.1, 1.1],
  [84, 67.8, 2.5],
  [50, 67.4, 1.9],
].map(([x, y, d]) => ({ '--x': `${x}%`, '--y': `${y}%`, '--d': `${d}s` } as CSSProperties));

const BIRDS: CSSProperties[] = [
  [57.6, 26, -4, 13],
  [58.8, 31, -15, 10],
  [58.2, 31, -15.6, 9],
  [57.1, 36, -25, 11],
].map(
  ([y, t, d, s]) =>
    ({ '--y': `${y}%`, '--t': `${t}s`, '--d': `${d}s`, '--s': `${s}px` }) as CSSProperties
);

const PETALS: CSSProperties[] = [
  [10, 17, 0, 40],
  [26, 21, -7, -30],
  [44, 19, -12, 50],
  [62, 18, -4, -40],
  [78, 16, -9, 30],
  [90, 20, -14, -55],
  [34, 22, -17, 60],
  [70, 23, -2, -25],
].map(
  ([x, t, d, drift], idx) =>
    ({
      '--x': `${x}%`,
      '--t': `${t}s`,
      '--d': `${d}s`,
      '--drift': `${drift}px`,
      '--sway': `${drift > 0 ? 20 : -20}px`,
      '--petal': idx % 3 ? '#f2a9bd' : '#fbe3ea',
    }) as CSSProperties
);

function BirdSvg() {
  return (
    <svg viewBox="0 0 24 10" aria-hidden="true">
      <path d="M1 6.5Q6 1.2 12 6.2Q18 1.2 23 6.5" />
    </svg>
  );
}

export function ThankYou() {
  const { copy } = useLanguage();
  return (
    <section
      className="thankyou-portrait"
      id="thank-you"
      aria-labelledby="thank-you-heading"
    >
      <div className="ty-scene" aria-hidden="true">
        <div className="ty-stage">
          <img
            className="thankyou-photo"
            src={MEDIA.thankYouBg}
            alt=""
            width="941"
            height="1672"
            loading="lazy"
            decoding="async"
          />
          <span className="ty-rays">
            <i />
          </span>
          <span className="ty-sun" />
          <span className="ty-mist">
            <i />
            <i />
          </span>
          <span className="ty-lake">
            <i />
            <i />
          </span>
          <span className="ty-glitter">
            {GLITTER.map((style, i) => (
              <i key={i} style={style} />
            ))}
          </span>
          <span className="ty-birds">
            {BIRDS.map((style, i) => (
              <span key={i} className="ty-bird" style={style}>
                <span>
                  <BirdSvg />
                </span>
              </span>
            ))}
          </span>
        </div>
      </div>

      <img
        className="thankyou-floral-crown"
        src={MEDIA.thankYouCrown}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <span className="ty-petals" aria-hidden="true">
        {PETALS.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </span>

      <div className="thankyou-content">
        <header className="thankyou-photo-heading">
          <h2 id="thank-you-heading">{copy.thankYouHeading}</h2>
          <span aria-hidden="true" />
        </header>
        <p className="thankyou-photo-closing">
          {copy.thankYouLines[0]}
          <br />
          {copy.thankYouLines[1]}
          <br />
          {copy.thankYouLines[2]}
        </p>
        <div className="thankyou-family">
          <p className="thankyou-family-kicker">{copy.awaitingPresence}</p>
          <h3>{copy.familyTitle}</h3>
          <p className="thankyou-family-name">
            <em>&amp;</em> {copy.everyHeart}
          </p>
          <span className="thankyou-family-rule" aria-hidden="true" />
          <p className="thankyou-family-kicker">{copy.invitedBy}</p>
          <p className="thankyou-host-name">
            <span style={{ display: 'block' }}>{copy.hostParents[0]}</span>
            <span style={{ display: 'block' }}>&amp; {copy.hostParents[1]}</span>
          </p>
        </div>
      </div>

      {FOOTER_CREDIT && (
        <p className="thankyou-credit">
          <a href={FOOTER_CREDIT.href} target="_blank" rel="noopener noreferrer">
            <span>{FOOTER_CREDIT.label}</span> <strong>{FOOTER_CREDIT.brand}</strong>
          </a>
        </p>
      )}
    </section>
  );
}
