import { useEffect, useRef } from 'react';
import { CalendarHeart, MapPin } from 'lucide-react';
import { MEDIA, VISIBLE_EVENTS } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { getMapsUrl, openGoogleCalendar } from '../utils/calendar';
import { BookFlutter } from './BookFlutter';

const AMP_WORDS = new Set(['ke', 'ki', 'ka', '&']);

function FormattedTitle({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, li) => (
        <span key={li} className="title-line">
          {line.split(' ').map((word, wi) => (
            <span key={wi}>
              {wi ? ' ' : ''}
              {AMP_WORDS.has(word.toLowerCase()) ? <em className="title-amp">{word}</em> : word}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

const PRE_WEDDING_EVENTS = VISIBLE_EVENTS.filter((e) => e.id !== 'wedding');

export function Celebrations() {
  const { copy, fmtNum } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.dataset.enhanced = 'true';
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('event-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.3 }
    );
    el.querySelectorAll('.celebration-step').forEach((step) => observer.observe(step));
    return () => {
      observer.disconnect();
      delete el.dataset.enhanced;
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const steps = [...el.querySelectorAll('.celebration-step')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      steps.forEach((s) => s.classList.add('page-open'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('page-open');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.55 }
    );
    steps.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="celebration-venue"
      id="wedding-functions"
      aria-labelledby="celebration-heading"
    >
      <div className="celebration-fixed-stage">
        <img
          className="celebration-art"
          src={MEDIA.celebrationsBg}
          alt=""
          width="768"
          height="2048"
          loading="lazy"
        />
      </div>
      <div className="celebration-timeline">
        <div className="celebration-heading">
          <h2 id="celebration-heading">
            {copy.celebrationsPrefix} <em>{copy.celebrationsEm}</em>
          </h2>
          <span className="celebration-heading-rule" aria-hidden="true" />
        </div>
        {PRE_WEDDING_EVENTS.map((ev, idx) => {
          const evCopy = copy.events[ev.id];
          return (
            <article
              key={ev.id}
              className={`celebration-step${idx === 0 ? ' celebration-opening-step event-revealed' : ''}`}
              aria-labelledby={`event-${ev.id}`}
            >
              <div className="celebration-event-card rastogi-card">
                <BookFlutter />
                <p className="celebration-number">
                  {fmtNum(`0${idx + 1}`)} <span>/ {fmtNum(`0${PRE_WEDDING_EVENTS.length}`)}</span>
                </p>
                <h3 id={`event-${ev.id}`}>
                  <FormattedTitle text={evCopy ? evCopy.title : ev.title} />
                  {ev.subtitle && <small>{ev.subtitle}</small>}
                </h3>
                {ev.date && (
                  <p className="celebration-date">
                    <time dateTime={ev.date}>{evCopy ? evCopy.dateLabel : ev.date}</time>
                  </p>
                )}
                {evCopy && evCopy.schedule.length > 1 ? (
                  <ul className="celebration-schedule">
                    {evCopy.schedule.map((item) => (
                      <li key={item.title}>
                        <span>{item.title}</span>
                        <b>{item.time}</b>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="celebration-event-time">{evCopy ? evCopy.time : ev.time}</p>
                )}
                <span className="celebration-card-rule" aria-hidden="true" />
                <p className="celebration-venue-name">{copy.venueName}</p>
                <address>
                  {copy.venueAddressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
                <div className="celebration-actions">
                  <button
                    type="button"
                    className="celebration-directions celebration-save"
                    onClick={() => openGoogleCalendar([ev])}
                  >
                    <CalendarHeart size={14} aria-hidden="true" />
                    {copy.saveTheDateBtn}
                  </button>
                  <a
                    className="celebration-directions"
                    href={getMapsUrl(ev.venue)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MapPin size={14} aria-hidden="true" />
                    {copy.getDirectionsBtn}
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
