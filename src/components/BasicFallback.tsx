import { formatLongDate, ORDERED_COUPLE, VISIBLE_EVENTS } from '../config/weddingConfig';
import { getMapsUrl } from '../utils/calendar';

export function BasicFallback({ onRetry }: { onRetry: () => void }) {
  return (
    <main className="basic-invitation">
      <div className="basic-invitation-inner">
        <p className="basic-invitation-kicker">Wedding invitation</p>
        <h1>
          {ORDERED_COUPLE[0].displayName} <span>&amp;</span> {ORDERED_COUPLE[1].displayName}
        </h1>
        <p>Together with our families, we invite you to celebrate with us.</p>
        {VISIBLE_EVENTS.map((ev) => (
          <section key={ev.id} aria-labelledby={`basic-${ev.id}`}>
            <h2 id={`basic-${ev.id}`}>{ev.title.replaceAll('\n', ' ')}</h2>
            <p>
              <strong>{formatLongDate(ev.start)}</strong>
              <br />
              {ev.time}
            </p>
            <h3>{ev.venue.name}</h3>
            <address>{ev.venue.address}</address>
            {ev.schedule.length > 1 && (
              <ul>
                {ev.schedule.map((item) => (
                  <li key={item.title}>
                    {item.title}: {item.time}
                  </li>
                ))}
              </ul>
            )}
            <a href={getMapsUrl(ev.venue)} target="_blank" rel="noopener noreferrer">
              View venue on map
            </a>
          </section>
        ))}
        <button type="button" onClick={onRetry}>
          Retry full invitation
        </button>
      </div>
    </main>
  );
}
