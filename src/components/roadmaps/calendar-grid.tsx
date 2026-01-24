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

  // Get items for a specific day
  const getItemsForDay = (day: Date) => {
    return items.filter((item) => {
      const start = parseISO(item.startDate);
      const end = parseISO(item.endDate);
      return day >= start && day <= end;
    });
  };

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="border border-olive-200 rounded-lg overflow-hidden shadow-sm">
      {/* Week day headers */}
      <div className="grid grid-cols-7 bg-olive-100 border-b border-olive-200">
        {weekDays.map((day) => (
          <div
            key={day}
            className="py-3 text-center text-sm font-semibold text-olive-700 border-r border-olive-200 last:border-r-0"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="bg-white">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7 border-b border-olive-200 last:border-b-0">
            {week.map((day) => {
              const dayItems = getItemsForDay(day);
              const isCurrentMonth = isSameMonth(day, currentDate);
              const isCurrentDay = isToday(day);

              return (
                <div
                  key={day.toISOString()}
                  className={`min-h-[140px] p-2 border-r border-olive-200 last:border-r-0 ${
                    isCurrentMonth ? 'bg-white' : 'bg-olive-50/50'
                  } ${isCurrentDay ? 'bg-olive-50' : ''}`}
                >
                  {/* Date number */}
                  <div className="flex justify-between items-start mb-2">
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
                    {dayItems.length > 0 && (
                      <span className="text-[10px] text-olive-400 bg-olive-100 px-1.5 py-0.5 rounded">
                        {dayItems.length}
                      </span>
                    )}
                  </div>

                  {/* Items for this day */}
                  <div className="space-y-1 overflow-hidden">
                    {dayItems.slice(0, 4).map((item) => {
                      const isStart = isSameDay(parseISO(item.startDate), day);
                      const isEnd = isSameDay(parseISO(item.endDate), day);

                      const tooltipContent = (
                        <div className="space-y-1.5 min-w-[180px]">
                          <p className="font-semibold text-sm">{item.activity}</p>
                          <div className="text-xs space-y-0.5">
                            <p className="text-olive-200">{item.pointPerson}</p>
                            <p className="text-olive-200">{item.domain}</p>
                            <p className="text-olive-300">
                              {format(parseISO(item.startDate), 'MMM d')} - {format(parseISO(item.endDate), 'MMM d')}
                            </p>
                            {item.metadata?.phase && (
                              <p className="text-olive-300 capitalize">Phase: {item.metadata.phase}</p>
                            )}
                            {item.metadata?.status && (
                              <p className="text-olive-300 capitalize">Status: {item.metadata.status}</p>
                            )}
                          </div>
                        </div>
                      );

                      return (
                        <Tooltip key={item.id} content={tooltipContent}>
                          <motion.div
                            initial={{ opacity: 0, y: 2 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.01, y: -1 }}
                            transition={{ duration: 0.15 }}
                            className={`${item.color} text-white text-xs px-2 py-1.5 cursor-pointer shadow-sm ${
                              isStart && isEnd
                                ? 'rounded-md'
                                : isStart
                                ? 'rounded-l-md -mr-2'
                                : isEnd
                                ? 'rounded-r-md -ml-2'
                                : '-mx-2'
                            }`}
                          >
                            {isStart ? (
                              <div className="truncate">
                                <span className="font-medium">{item.activity}</span>
                                <span className="opacity-75 ml-1">· {getFirstName(item.pointPerson)}</span>
                              </div>
                            ) : (
                              <div className="truncate opacity-75">{item.activity}</div>
                            )}
                          </motion.div>
                        </Tooltip>
                      );
                    })}
                    {dayItems.length > 4 && (
                      <p className="text-xs text-olive-500 font-medium pl-1 pt-0.5">
                        +{dayItems.length - 4} more
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
