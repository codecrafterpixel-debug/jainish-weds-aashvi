import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react';
import { MEDIA, WEDDING_EVENT } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { Motes } from './Motes';

function calcRemaining(targetIso: string, now = Date.now()) {
  const secs = Math.max(0, Math.floor((new Date(targetIso).getTime() - now) / 1000));
  return {
    expired: secs === 0,
    days: Math.floor(secs / 86400),
    hours: Math.floor(secs / 3600) % 24,
    minutes: Math.floor(secs / 60) % 60,
    seconds: secs % 60,
  };
}

function useCountdown(targetIso: string) {
  const [state, setState] = useState(() => calcRemaining(targetIso));
  useEffect(() => {
    const id = setInterval(() => setState(calcRemaining(targetIso)), 1000);
    return () => clearInterval(id);
  }, [targetIso]);
  return state;
}

const posStyle = ([left, top, width]: number[]): CSSProperties => ({
  left: `${left}%`,
  top: `${top}%`,
  width: `${width}%`,
});

const LANTERN_BOX = [43.52, 0, 12.961, 22.674];
const ARCH_LAYERS: [string, number[], number, number][] = [
  ['vines-l', [4.281, 11.39, 40.785, 34.225], 343, 640],
  ['vines-r', [55.172, 10.642, 40.547, 33.583], 341, 628],
  ['drape-l', [0, 0, 43.757, 47.861], 368, 895],
  ['drape-r', [56.243, 0, 43.757, 47.861], 368, 895],
];

const FLAMES: CSSProperties[] = [
  [10.6, 66.1, 0],
  [16.4, 66.1, 0.45],
  [81.6, 66.1, 0.2],
  [87.4, 66.1, 0.7],
].map(([x, y, d]) => ({ '--x': `${x}%`, '--y': `${y}%`, '--d': `${-d}s` } as CSSProperties));

const PETALS: CSSProperties[] = [
  [22, 13, -2, 30],
  [34, 16, -9, -25],
  [70, 14, -5, -30],
  [80, 17, -12, 35],
  [14, 15, -14, 25],
  [58, 18, -7, -20],
].map(
  ([x, t, d, drift], idx) =>
    ({
      '--x': `${x}%`,
      '--t': `${t}s`,
      '--d': `${d}s`,
      '--drift': `${drift}px`,
      '--sway': `${drift > 0 ? 16 : -16}px`,
      '--petal': idx % 2 ? '#d42c6e' : '#e8558c',
    }) as CSSProperties
);

const UNITS: [keyof ReturnType<typeof calcRemaining>, string][] = [
  ['days', 'Days'],
  ['hours', 'Hours'],
  ['minutes', 'Minutes'],
  ['seconds', 'Seconds'],
];

export function PortraitHero() {
  const { copy, fmtNum } = useLanguage();
  const hasStart = Boolean(WEDDING_EVENT.start);
  const remaining = useCountdown(WEDDING_EVENT.start || '2100-01-01T18:00:00+05:30');

  function handleScroll(e: MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById('message');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    }
  }

  const renderLayer = ([name, box, w, h]: [string, number[], number, number]) => (
    <img
      key={name}
      className={`ph-layer ph-${name}`}
      style={posStyle(box)}
      src={MEDIA.heroArchLayer(name)}
      alt=""
      width={w}
      height={h}
      fetchPriority="high"
    />
  );

  return (
    <header className="portrait-hero" id="invitation">
      <div
        className="ph-scene"
        role="img"
        aria-label="A carved ivory archway with sage silk drapes, jasmine garlands, bougainvillea and a brass lantern, opening onto a sunlit marble courtyard with chhatris"
      >
        <div className="ph-stage">
          <img
            className="portrait-hero-art"
            src={MEDIA.heroArchBase}
            alt=""
            width="841"
            height="1870"
            fetchPriority="high"
          />
          <span className="ph-rays">
            <i />
          </span>
          <span className="ph-flames">
            {FLAMES.map((style, i) => (
              <i key={i} style={style} />
            ))}
          </span>
          {ARCH_LAYERS.slice(0, 2).map(renderLayer)}
          <span className="ph-layer ph-lantern" style={posStyle(LANTERN_BOX)}>
            <img
              src={MEDIA.heroArchLantern}
              alt=""
              width="109"
              height="424"
              fetchPriority="high"
            />
            <i className="ph-lantern-glow" />
          </span>
          {ARCH_LAYERS.slice(2).map(renderLayer)}
          <span className="ph-petals">
            {PETALS.map((style, i) => (
              <i key={i} style={style} />
            ))}
          </span>
        </div>
      </div>

      <div className="portrait-hero-wash" aria-hidden="true" />
      <Motes count={5} />

      <div className="portrait-hero-copy">
        <img
          className="portrait-hero-logo"
          src={MEDIA.monogram}
          alt={MEDIA.monogramAlt}
          width="859"
          height="816"
          fetchPriority="high"
          decoding="async"
        />
        <h1 id="hero-heading" tabIndex={-1}>
          <span>{copy.couple.groom.display}</span>
          <em>&amp;</em>
          <span>{copy.couple.bride.display}</span>
        </h1>
      </div>

      <div className="portrait-hero-bottom">
        <div className="portrait-hero-countdown">
          {hasStart ? (
            remaining.expired ? (
              <p className="portrait-hero-count-label">{copy.countdownBegun}</p>
            ) : (
              <>
                <p className="portrait-hero-count-label">{copy.countdownLabel}</p>
                <div
                  className="portrait-hero-units"
                  role="timer"
                  aria-label={`${remaining.days} days, ${remaining.hours} hours and ${remaining.minutes} minutes`}
                >
                  {UNITS.map(([key]) => (
                    <div key={key}>
                      <span>{fmtNum(String(remaining[key]).padStart(2, '0'))}</span>
                      <small>{copy.countdownUnits[key as keyof typeof copy.countdownUnits]}</small>
                    </div>
                  ))}
                </div>
              </>
            )
          ) : (
            <>
              <p className="portrait-hero-count-label">{copy.countdownLabel}</p>
              <div className="portrait-hero-units" aria-label="Wedding date to be announced">
                {UNITS.map(([key]) => (
                  <div key={key}>
                    <span>—</span>
                    <small>{copy.countdownUnits[key as keyof typeof copy.countdownUnits]}</small>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <a className="portrait-hero-scroll" href="#message" onClick={handleScroll}>
          {copy.scrollNow}
          <span className="hero-chevrons" aria-hidden="true">
            <i />
            <i />
          </span>
        </a>
      </div>
    </header>
  );
}
