// Formats an edition's event dates for display, in the style of the 2026
// masthead ("Apr 5 – Apr 19, 2026"). Dates are plain YYYY-MM-DD calendar days,
// so they are read as UTC and never shift by timezone.
export interface EventDates {
  end: string;
  start: string;
}

interface Parts {
  day: number;
  month: number;
  year: number;
}

function parts(iso: string): Parts {
  const date = new Date(`${iso}T00:00:00Z`);
  return { day: date.getUTCDate(), month: date.getUTCMonth() + 1, year: date.getUTCFullYear() };
}

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function formatEventDates(dates: EventDates, locale: 'EN' | 'JA'): string {
  const start = parts(dates.start);
  const end = parts(dates.end);
  const sameYear = start.year === end.year;
  const sameDay = dates.start === dates.end;

  if (locale === 'JA') {
    const full = (p: Parts) => `${p.year}年${p.month}月${p.day}日`;
    if (sameDay) {
      return full(start);
    }
    return sameYear ? `${full(start)}〜${end.month}月${end.day}日` : `${full(start)}〜${full(end)}`;
  }

  const monthDay = (p: Parts) => `${MONTHS_EN[p.month - 1]} ${p.day}`;
  const full = (p: Parts) => `${monthDay(p)}, ${p.year}`;
  if (sameDay) {
    return full(start);
  }
  return sameYear ? `${monthDay(start)} – ${full(end)}` : `${full(start)} – ${full(end)}`;
}
