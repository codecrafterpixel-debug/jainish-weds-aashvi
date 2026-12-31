import type { CSSProperties } from 'react';
import {
  CalendarHeart,
  Flame,
  MapPin,
  Music,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import { MEDIA, WEDDING_EVENT } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { getMapsUrl, openGoogleCalendar } from '../utils/calendar';
import { BookFlutter } from './BookFlutter';

const step = (i: number): CSSProperties => ({ '--i': i } as CSSProperties);

const MOMENT_ICONS: Record<string, LucideIcon> = {
  'Var Yatra': Music,
  વરયાત્રા: Music,
  Ghudchadi: Music,
  'Arrival of Baraat': Music,
  Dinner: UtensilsCrossed,
  'Bhojan Samarambh': UtensilsCrossed,
  'ભોજન સમારંભ': UtensilsCrossed,
  'Hast Melap': Flame,
  'હસ્ત મેળાપ': Flame,
  Phere: Flame,
  Doli: Sparkles,
};

export function WeddingStage() {
  const { copy } = useLanguage();
  const wedCopy = copy.events.wedding;

  return (
    <section className="wedding-stage" id="wedding-day" aria-labelledby="wedding-stage-title">
      <img
        className="ws-art"
        src={MEDIA.celebrationsBg}
        alt=""
        width="941"
        height="1671"
        loading="lazy"
        decoding="async"
      />
      <div className="ws-panel">
        <BookFlutter />
        <img
          className="ws-card-art"
          src={MEDIA.weddingCardArt}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <p className="ws-blessing fx" style={step(0)} lang="gu">
          {copy.blessing}
        </p>
        <h2 id="wedding-stage-title" className="ws-title fx" style={step(1)}>
          {copy.weddingPrefix} <em>{copy.weddingEm}</em>
        </h2>
        <p
          className="ws-date ws-dateline fx"
          style={step(2)}
          aria-label={`${copy.weddingDay} ${copy.weddingMonth} ${copy.weddingYear}`}
        >
          <span aria-hidden="true">{copy.weddingMonth}</span>
          <b aria-hidden="true">{copy.weddingDay}</b>
          <span aria-hidden="true">{copy.weddingYear}</span>
        </p>
        <ul className="ws-moments ws-tiles">
          {wedCopy.schedule.map((item, idx) => {
            const Icon = MOMENT_ICONS[item.title] ?? Flame;
            return (
              <li key={item.title} className="fx" style={step(4 + idx)}>
                <i className="ws-tile-icon" aria-hidden="true">
                  <Icon size={15} strokeWidth={1.5} />
                </i>
                <span>{item.title}</span>
                <b>{item.time}</b>
              </li>
            );
          })}
        </ul>
        <span className="ws-rule fx" style={step(7)} aria-hidden="true">
          <i />✦<i />
        </span>
        <p className="ws-venue fx" style={step(8)}>
          {copy.venueName}
        </p>
        <address className="ws-address fx" style={step(9)}>
          {copy.venueAddressLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
        <div className="ws-actions fx" style={step(10)}>
          <button
            type="button"
            className="ws-save"
            onClick={() => openGoogleCalendar([WEDDING_EVENT])}
          >
            <CalendarHeart size={15} strokeWidth={1.6} aria-hidden="true" />
            {copy.saveTheDateBtn}
          </button>
          <a
            className="ws-directions"
            href={getMapsUrl(WEDDING_EVENT.venue)}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
            {copy.getDirectionsBtn}
          </a>
        </div>
      </div>
    </section>
  );
}
