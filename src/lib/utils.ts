import {
  format,
  parseISO,
  differenceInDays,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  addMonths,
  subMonths,
} from 'date-fns';

// Format date for display
export function formatDate(dateString: string): string {
  return format(parseISO(dateString), 'MMM d');
}

// Format date range
export function formatDateRange(startDate: string, endDate: string): string {
  const start = parseISO(startDate);
  const end = parseISO(endDate);

  if (isSameMonth(start, end)) {
    return `${format(start, 'MMM d')} - ${format(end, 'd')}`;
  }

  return `${format(start, 'MMM d')} - ${format(end, 'MMM d')}`;
}

// Get duration in days
export function getDurationDays(startDate: string, endDate: string): number {
  return differenceInDays(parseISO(endDate), parseISO(startDate)) + 1;
}

// Get days in month for calendar
export function getDaysInMonth(date: Date): Date[] {
  return eachDayOfInterval({
    start: startOfMonth(date),
    end: endOfMonth(date),
  });
}

// Get month navigation
export function getNextMonth(date: Date): Date {
  return addMonths(date, 1);
}

export function getPrevMonth(date: Date): Date {
  return subMonths(date, 1);
}

// Format month for header
export function formatMonthYear(date: Date): string {
  return format(date, 'MMMM yyyy');
}

// Check if date is today
export function checkIsToday(date: Date): boolean {
  return isToday(date);
}

// Get day of month
export function getDayOfMonth(date: Date): number {
  return parseInt(format(date, 'd'), 10);
}

// Get day of week (0-6, Sunday-Saturday)
export function getDayOfWeek(date: Date): number {
  return date.getDay();
}

// Calculate position and width for timeline bars
export function getTimelinePosition(
  startDate: string,
  endDate: string,
  monthStart: Date,
  monthEnd: Date
): { left: number; width: number } | null {
  const itemStart = parseISO(startDate);
  const itemEnd = parseISO(endDate);

  // Check if item is visible in this month
  if (itemEnd < monthStart || itemStart > monthEnd) {
    return null;
  }

  const totalDays = differenceInDays(monthEnd, monthStart) + 1;

  // Calculate start position
  const visibleStart = itemStart < monthStart ? monthStart : itemStart;
  const startDay = differenceInDays(visibleStart, monthStart);
  const left = (startDay / totalDays) * 100;

  // Calculate width
  const visibleEnd = itemEnd > monthEnd ? monthEnd : itemEnd;
  const duration = differenceInDays(visibleEnd, visibleStart) + 1;
  const width = (duration / totalDays) * 100;

  return { left, width };
}

// Classname utility
export function cn(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
