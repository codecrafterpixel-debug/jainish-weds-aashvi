import { COUPLE_DISPLAY, Venue, WeddingEvent } from '../config/weddingConfig';

const toGoogleCalStamp = (iso: string) =>
  new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const plusThreeHours = (iso: string) =>
  new Date(new Date(iso).getTime() + 10800 * 1000).toISOString();

export function getMapsUrl(venue: Venue): string {
  return (
    venue.mapsUrl ||
    'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent([venue.name, venue.address].filter(Boolean).join(', '))
  );
}

export function getGoogleCalendarUrl(events: WeddingEvent[]): string {
  if (!events.length) return 'https://calendar.google.com/calendar/u/0/r';

  const sorted = [...events].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()
  );
  const first = sorted[0];
  const last = sorted.at(-1)!;
  const multiple = sorted.length > 1;
  const title = multiple
    ? `${COUPLE_DISPLAY} — Wedding Celebrations`
    : `${COUPLE_DISPLAY} — ${first.title.replace(/\n/g, ' ')}`;

  if (!multiple && (!first.start || first.time.toLowerCase().includes('confirmed'))) {
    const startDay = first.date.replace(/-/g, '');
    const endDay = new Date(new Date(first.date + 'T00:00:00Z').getTime() + 86400000)
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, '');
    return (
      'https://calendar.google.com/calendar/render?' +
      new URLSearchParams({
        action: 'TEMPLATE',
        text: title,
        dates: `${startDay}/${endDay}`,
        details: first.title.replace(/\n/g, ' '),
        ctz: 'Asia/Kolkata',
      }).toString()
    );
  }

  const details = sorted
    .map((ev) =>
      [
        `${ev.title.replace(/\n/g, ' ')} — ${ev.time}`,
        ev.schedule
          .map(
            (item) =>
              `${item.title.replace(/\n/g, ' ')}: ${item.time}${
                item.detail ? ` — ${item.detail}` : ''
              }`
          )
          .join('\n'),
        [ev.venue.name, ev.venue.address].filter(Boolean).join(', '),
      ].join('\n')
    )
    .join('\n\n');

  const endIso = last.end || plusThreeHours(last.start);
  return (
    'https://calendar.google.com/calendar/render?' +
    new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: `${toGoogleCalStamp(first.start)}/${toGoogleCalStamp(endIso)}`,
      details,
      location: multiple
        ? 'See celebration details'
        : [first.venue.name, first.venue.address].filter(Boolean).join(', '),
      ctz: 'Asia/Kolkata',
    }).toString()
  );
}

export function openGoogleCalendar(events: WeddingEvent[]) {
  window.open(getGoogleCalendarUrl(events), '_blank', 'noopener,noreferrer');
}
