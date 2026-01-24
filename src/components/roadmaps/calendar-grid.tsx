'use client';

import { motion } from 'framer-motion';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  isToday,
  parseISO,
  differenceInDays,
  max,
  min,
} from 'date-fns';
import { Tooltip } from '@/components/ui/tooltip';
import { getFirstName } from '@/lib/constants';

interface CalendarItem {
  id: string;
  activity: string;
  pointPerson: string;
  domain: string;
  startDate: string;
  endDate: string;
  color: string;
  metadata?: Record<string, string>;
}

interface CalendarGridProps {
  currentDate: Date;
  items: CalendarItem[];
}

interface PositionedEvent {
  item: CalendarItem;
  weekIndex: number;
  startCol: number;
  span: number;
  row: number;
  isStart: boolean;
  isEnd: boolean;
}

export function CalendarGrid({ currentDate, items }: CalendarGridProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const weeks: Date[][] = [];

  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Calculate positioned events for each week
  const getPositionedEvents = (): PositionedEvent[] => {
    const positioned: PositionedEvent[] = [];

    items.forEach((item) => {
      const itemStart = parseISO(item.startDate);
      const itemEnd = parseISO(item.endDate);

      if (itemEnd < calendarStart || itemStart > calendarEnd) return;

      weeks.forEach((week, weekIndex) => {
        const weekStart = week[0];
        const weekEnd = week[6];

        if (itemEnd < weekStart || itemStart > weekEnd) return;

        const visibleStart = max([itemStart, weekStart]);
        const visibleEnd = min([itemEnd, weekEnd]);

        const startCol = differenceInDays(visibleStart, weekStart);
        const span = differenceInDays(visibleEnd, visibleStart) + 1;

        positioned.push({
          item,
          weekIndex,
          startCol,
          span,
          row: 0,
          isStart: isSameDay(visibleStart, itemStart),
          isEnd: isSameDay(visibleEnd, itemEnd),
        });
      });
    });

    // Assign rows to avoid overlapping
    weeks.forEach((_, weekIndex) => {
      const weekEvents = positioned.filter((e) => e.weekIndex === weekIndex);
      const rows: number[] = [];

      weekEvents.sort((a, b) => {
        if (a.startCol !== b.startCol) return a.startCol - b.startCol;
        return b.span - a.span;
      });

      weekEvents.forEach((event) => {
        let foundRow = 0;
        while (true) {
          const conflict = weekEvents.some(
            (e) =>
              e.row === foundRow &&
              e !== event &&
              !(e.startCol + e.span <= event.startCol || event.startCol + event.span <= e.startCol)
          );
          if (!conflict) break;
          foundRow++;
        }
        event.row = foundRow;
        if (!rows.includes(foundRow)) rows.push(foundRow);
      });
    });

    return positioned;
  };

  const positionedEvents = getPositionedEvents();

  const maxRowsPerWeek = weeks.map((_, weekIndex) => {
    const weekEvents = positionedEvents.filter((e) => e.weekIndex === weekIndex);
    return weekEvents.length > 0 ? Math.max(...weekEvents.map((e) => e.row)) + 1 : 0;
  });

  return (
    <div className="border border-olive-200 rounded-lg overflow-hidden shadow-sm">
      {/* Week day headers */}
      <div className="grid grid-cols-7 bg-olive-100 border-b border-olive-200">
        {weekDays.map((day) => (
          <div
            key={day}
            className="py-2.5 text-center text-sm font-semibold text-olive-700 border-r border-olive-200 last:border-r-0"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar weeks */}
      <div className="bg-white">
        {weeks.map((week, weekIndex) => {
          const weekEvents = positionedEvents.filter((e) => e.weekIndex === weekIndex);
          const eventRows = maxRowsPerWeek[weekIndex];
          const eventsHeight = Math.max(eventRows * 26, 0);

          return (
            <div key={weekIndex} className="border-b border-olive-200 last:border-b-0">
              {/* Date numbers row */}
              <div className="grid grid-cols-7">
                {week.map((day) => {
                  const isCurrentMonth = isSameMonth(day, currentDate);
                  const isCurrentDay = isToday(day);

                  return (
                    <div
                      key={day.toISOString()}
                      className={`px-2 py-1.5 border-r border-olive-200 last:border-r-0 ${
                        isCurrentMonth ? 'bg-white' : 'bg-olive-50/30'
                      } ${isCurrentDay ? 'bg-olive-100/50' : ''}`}
                    >
                      <span
                        className={`text-sm w-7 h-7 flex items-center justify-center rounded-full font-medium ${
                          isCurrentDay
                            ? 'bg-olive-600 text-white'
                            : isCurrentMonth
                            ? 'text-olive-700'
                            : 'text-olive-300'
                        }`}
                      >
                        {format(day, 'd')}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Events area */}
              <div
                className="relative grid grid-cols-7"
                style={{ minHeight: eventsHeight > 0 ? `${eventsHeight + 8}px` : '20px' }}
              >
                {/* Grid lines for visual reference */}
                {week.map((day, dayIndex) => (
                  <div
                    key={day.toISOString()}
                    className={`border-r border-olive-100 last:border-r-0 ${
                      dayIndex < 6 ? '' : ''
                    }`}
                  />
                ))}

                {/* Event bars */}
                {weekEvents.map((event) => {
                  const leftPercent = (event.startCol / 7) * 100;
                  const widthPercent = (event.span / 7) * 100;

                  const tooltipContent = (
                    <div className="space-y-1.5 min-w-[200px]">
                      <p className="font-semibold">{event.item.activity}</p>
                      <div className="text-xs space-y-0.5 text-olive-200">
                        <p>{event.item.pointPerson}</p>
                        <p>{event.item.domain}</p>
                        <p>
                          {format(parseISO(event.item.startDate), 'MMM d')} – {format(parseISO(event.item.endDate), 'MMM d')}
                        </p>
                        {event.item.metadata?.phase && (
                          <p className="capitalize">Phase: {event.item.metadata.phase}</p>
                        )}
                        {event.item.metadata?.status && (
                          <p className="capitalize">Status: {event.item.metadata.status}</p>
                        )}
                      </div>
                    </div>
                  );

                  return (
                    <Tooltip key={`${event.item.id}-${weekIndex}`} content={tooltipContent}>
                      <motion.div
                        initial={{ opacity: 0, scaleX: 0.9 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        whileHover={{ y: -1, boxShadow: '0 3px 10px rgba(0,0,0,0.12)' }}
                        transition={{ duration: 0.15 }}
                        className={`absolute flex items-center cursor-pointer ${event.item.color} text-white text-xs font-medium shadow-sm ${
                          event.isStart && event.isEnd
                            ? 'rounded-md'
                            : event.isStart
                            ? 'rounded-l-md'
                            : event.isEnd
                            ? 'rounded-r-md'
                            : ''
                        }`}
                        style={{
                          left: `calc(${leftPercent}% + ${event.isStart ? 4 : 0}px)`,
                          width: `calc(${widthPercent}% - ${(event.isStart ? 4 : 0) + (event.isEnd ? 4 : 0)}px)`,
                          top: `${event.row * 26 + 4}px`,
                          height: '22px',
                        }}
                      >
                        <span className="truncate px-2">
                          {event.isStart && (
                            <>
                              {event.item.activity}
                              <span className="opacity-70 ml-1 hidden sm:inline">
                                · {getFirstName(event.item.pointPerson)}
                              </span>
                            </>
                          )}
                          {!event.isStart && (
                            <span className="opacity-60">{event.item.activity}</span>
                          )}
                        </span>
                      </motion.div>
                    </Tooltip>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
