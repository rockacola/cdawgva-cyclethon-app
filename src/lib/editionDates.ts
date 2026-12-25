// Formats an edition's event dates for display. Dates are plain YYYY-MM-DD
// calendar days, so they are formatted in UTC and never shift by timezone.
export interface EventDates {
  end: string;
  start: string;
}

export function formatEventDates(dates: EventDates, locale: 'EN' | 'JA'): string {
  const format = (iso: string): string =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale === 'JA' ? 'ja-JP' : 'en-US', {
      dateStyle: 'medium',
      timeZone: 'UTC',
    });
  return dates.start === dates.end
    ? format(dates.start)
    : `${format(dates.start)} - ${format(dates.end)}`;
}
