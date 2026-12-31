import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type TransitionEvent,
} from 'react';
import { CalendarDays, Clock3, MapPin } from 'lucide-react';
import { MEDIA, WEDDING_EVENT } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { openGoogleCalendar } from '../utils/calendar';

const step = (i: number): CSSProperties => ({ '--i': i } as CSSProperties);
const CURTAIN_DURATION_MS = 2800;

export function SaveTheDate({ onFullyOpened }: { onFullyOpened?: () => void }) {
  const { copy, fmtNum } = useLanguage();
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const fallbackTimerRef = useRef<number | undefined>(undefined);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const openedRef = useRef(false);
  const revealedRef = useRef(false);
  const sidesDoneRef = useRef(new Set<string>());
  const callbackRef = useRef(onFullyOpened);
  callbackRef.current = onFullyOpened;

  useEffect(() => () => window.clearTimeout(fallbackTimerRef.current), []);

  const markRevealed = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    window.clearTimeout(fallbackTimerRef.current);
    setRevealed(true);
    callbackRef.current?.();
  }, []);

  const triggerOpen = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setOpened(true);
    if (reduced) {
      markRevealed();
    } else {
      fallbackTimerRef.current = window.setTimeout(markRevealed, CURTAIN_DURATION_MS + 150);
    }
  }, [markRevealed]);

  const onCurtainEnd = (side: string, e: TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform' || !openedRef.current) {
      return;
    }
    sidesDoneRef.current.add(side);
    if (sidesDoneRef.current.size === 2) markRevealed();
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.35)) {
          triggerOpen();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerOpen]);

  return (
    <section
      ref={sectionRef}
      className="velvet-save"
      data-opened={opened ? 'true' : undefined}
      data-revealed={revealed ? 'true' : undefined}
      id="save-the-date"
      aria-labelledby="velvet-save-title"
    >
      <img
        className="vs-art"
        src={MEDIA.saveDateBg}
        alt=""
        width="941"
        height="1672"
        loading="lazy"
        decoding="async"
      />
      <div className="vs-copy" ref={copyRef} tabIndex={-1} aria-hidden={!opened}>
        <p className="vs-kicker" style={step(0)}>
          {copy.saveDateKicker}
        </p>
        <h2 id="velvet-save-title" className="vs-title" style={step(1)}>
          <span>{copy.saveDateTitleLine1}</span>
          <span>{copy.saveDateTitleLine2}</span>
        </h2>
        <p className="vs-couple" style={step(2)}>
          {copy.couple.groom.display} <em>&amp;</em> {copy.couple.bride.display}
        </p>
        <svg className="vs-infinity" style={step(3)} aria-hidden="true" viewBox="0 0 200 30" fill="none">
          <path d="M100 15C65-4 4-5 4 15s61 19 96 0c35-19 96-20 96 0s-61 19-96 0Z" />
        </svg>
        <div
          className="vs-plate"
          style={step(4)}
          aria-label={`${copy.saveDateDayYear}, ${copy.weddingDay} ${copy.saveDateMonth}`}
        >
          <div className="vs-native-card">
            <h3 className="vs-card-day">{fmtNum(WEDDING_EVENT.dayNumber)}</h3>
            <p className="vs-card-month">{copy.saveDateMonth}</p>
            <p className="vs-card-year">{copy.saveDateDayYear}</p>
          </div>
        </div>
        <div className="vs-after">
          <p className="vs-time">
            <Clock3 size={19} strokeWidth={1.5} aria-hidden="true" />
            {copy.saveDateFirstEvent}
          </p>
          <p className="vs-venue">
            <span className="vs-venue-title">
              <MapPin size={20} strokeWidth={1.7} aria-hidden="true" />
              {copy.venueName}
            </span>
            <span>{copy.saveDateVenueShort}</span>
          </p>
          <button
            type="button"
            className="vs-calendar"
            tabIndex={revealed ? 0 : -1}
            onClick={() => openGoogleCalendar([WEDDING_EVENT])}
          >
            <CalendarDays size={15} strokeWidth={1.5} aria-hidden="true" />
            {copy.addToCalendar}
          </button>
        </div>
      </div>

      <div
        className="vs-half vs-half-l"
        onTransitionEnd={(e) => onCurtainEnd('left', e)}
        aria-hidden="true"
      >
        <img src={MEDIA.curtainPanels} alt="" width="941" height="1672" decoding="async" />
      </div>
      <div
        className="vs-half vs-half-r"
        onTransitionEnd={(e) => onCurtainEnd('right', e)}
        aria-hidden="true"
      >
        <img src={MEDIA.curtainPanels} alt="" width="941" height="1672" decoding="async" />
      </div>
      <img
        className="vs-swag"
        src={MEDIA.saveDateBg}
        alt=""
        width="941"
        height="1672"
        decoding="async"
        aria-hidden="true"
      />
      {!opened && (
        <button
          type="button"
          className="vs-open"
          onClick={triggerOpen}
          aria-label="Open the curtain to see the date"
        >
          <img
            className="vs-open-calligraphy"
            src={MEDIA.tapToOpenCalligraphy}
            alt="Tap to Open"
            decoding="async"
          />
          <span className="vs-open-chevrons" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      )}
    </section>
  );
}
