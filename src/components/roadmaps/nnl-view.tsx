'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addWeeks,
  subWeeks,
  addMonths,
  subMonths,
  format,
  eachDayOfInterval,
  differenceInDays,
  parseISO,
  isToday,
} from 'date-fns';
import type { NowNextLaterItem, Phase } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Tooltip } from '@/components/ui/tooltip';
import { CalendarGrid } from './calendar-grid';
import { getFirstName } from '@/lib/constants';
import { formatDateRange } from '@/lib/utils';

interface NNLViewProps {
  items: NowNextLaterItem[];
}

type CalendarView = 'weekly' | 'monthly';
type DisplayMode = 'timeline' | 'calendar';

const phaseColors: Record<Phase, string> = {
  now: 'bg-olive-600',
  next: 'bg-olive-500',
  later: 'bg-olive-400',
};

const phaseLabels: Record<Phase, string> = {
  now: 'Now',
  next: 'Next',
  later: 'Later',
};

export function NNLView({ items }: NNLViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<CalendarView>('monthly');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('calendar');

  const isWeekly = view === 'weekly';

  // Calculate date range based on view
  const rangeStart = isWeekly
    ? startOfWeek(currentDate, { weekStartsOn: 1 })
    : startOfMonth(currentDate);
  const rangeEnd = isWeekly
    ? endOfWeek(currentDate, { weekStartsOn: 1 })
    : endOfMonth(currentDate);

  const days = eachDayOfInterval({ start: rangeStart, end: rangeEnd });

  // Navigation
  const goNext = () => {
    setCurrentDate(isWeekly ? addWeeks(currentDate, 1) : addMonths(currentDate, 1));
  };
  const goPrev = () => {
    setCurrentDate(isWeekly ? subWeeks(currentDate, 1) : subMonths(currentDate, 1));
  };

  // Format header
  const headerText = isWeekly
    ? `${format(rangeStart, 'MMM d')} - ${format(rangeEnd, 'MMM d, yyyy')}`
    : format(currentDate, 'MMMM yyyy');

  // Calculate timeline positions
  const getTimelinePosition = (startDate: string, endDate: string) => {
    const itemStart = parseISO(startDate);
    const itemEnd = parseISO(endDate);

    if (itemEnd < rangeStart || itemStart > rangeEnd) {
      return null;
    }

    const totalDays = differenceInDays(rangeEnd, rangeStart) + 1;
    const visibleStart = itemStart < rangeStart ? rangeStart : itemStart;
    const startDay = differenceInDays(visibleStart, rangeStart);
    const left = (startDay / totalDays) * 100;

    const visibleEnd = itemEnd > rangeEnd ? rangeEnd : itemEnd;
    const duration = differenceInDays(visibleEnd, visibleStart) + 1;
    const width = (duration / totalDays) * 100;

    return { left, width };
  };

  // Get visible items with positions
  const visibleItems = items
    .map((item, index) => {
      const position = getTimelinePosition(item.startDate, item.endDate);
      if (!position) return null;
      return { item, position, row: index };
    })
    .filter(Boolean) as { item: NowNextLaterItem; position: { left: number; width: number }; row: number }[];

  const totalRows = Math.max(visibleItems.length, 1);

  // Convert items for calendar grid
  const calendarItems = items.map((item) => ({
    id: item.id,
    activity: item.activity,
    pointPerson: item.pointPerson,
    domain: item.domain,
    startDate: item.startDate,
    endDate: item.endDate,
    color: phaseColors[item.phase],
    metadata: { phase: item.phase },
  }));

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Display mode toggle */}
        <div className="flex items-center gap-1 bg-olive-100 rounded-lg p-1">
          <button
            onClick={() => setDisplayMode('calendar')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
              displayMode === 'calendar'
                ? 'bg-white text-olive-700 shadow-sm'
                : 'text-olive-500 hover:text-olive-600'
            }`}
          >
            Calendar
          </button>
          <button
            onClick={() => setDisplayMode('timeline')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
              displayMode === 'timeline'
                ? 'bg-white text-olive-700 shadow-sm'
                : 'text-olive-500 hover:text-olive-600'
            }`}
          >
            Timeline
          </button>
        </div>

        {/* View toggle (only for timeline mode) */}
        {displayMode === 'timeline' && (
          <div className="flex items-center gap-1 bg-olive-100 rounded-lg p-1">
            <button
              onClick={() => setView('weekly')}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                view === 'weekly'
                  ? 'bg-white text-olive-700 shadow-sm'
                  : 'text-olive-500 hover:text-olive-600'
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setView('monthly')}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                view === 'monthly'
                  ? 'bg-white text-olive-700 shadow-sm'
                  : 'text-olive-500 hover:text-olive-600'
              }`}
            >
              Monthly
            </button>
          </div>
        )}

        {/* Phase Legend */}
        <div className="ml-auto flex items-center gap-4 text-xs">
          {(['now', 'next', 'later'] as Phase[]).map((phase) => (
            <div key={phase} className="flex items-center gap-1.5">
              <div className={`w-2.5 h-2.5 rounded-full ${phaseColors[phase]}`} />
              <span className="text-olive-600">{phaseLabels[phase]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar Grid View */}
      {displayMode === 'calendar' && (
        <div>
          {/* Navigation Header */}
          <div className="flex items-center justify-between px-4 py-3 mb-4">
            <button
              onClick={() => setCurrentDate(subMonths(currentDate, 1))}
              className="p-1 hover:bg-olive-100 rounded transition-colors text-olive-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h3 className="font-semibold text-olive-700 text-lg">{format(currentDate, 'MMMM yyyy')}</h3>
            <button
              onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              className="p-1 hover:bg-olive-100 rounded transition-colors text-olive-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <CalendarGrid currentDate={currentDate} items={calendarItems} />
        </div>
      )}

      {/* Timeline View */}
      {displayMode === 'timeline' && (
        <Card className="p-0 overflow-hidden">
          {/* Navigation Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-olive-200 bg-olive-50">
            <button
              onClick={goPrev}
              className="p-1 hover:bg-olive-100 rounded transition-colors text-olive-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h3 className="font-semibold text-olive-700">{headerText}</h3>
            <button
              onClick={goNext}
              className="p-1 hover:bg-olive-100 rounded transition-colors text-olive-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Day Headers */}
          <div className="flex border-b border-olive-200 bg-olive-50">
            {days.map((day) => (
              <div
                key={day.toISOString()}
                className={`flex-1 text-center py-2 text-xs ${
                  isToday(day)
                    ? 'bg-olive-200 text-olive-700 font-medium'
                    : 'text-olive-500'
                }`}
              >
                {isWeekly ? (
                  <div>
                    <div className="text-[10px] text-olive-400">{format(day, 'EEE')}</div>
                    <div>{format(day, 'd')}</div>
                  </div>
                ) : (
                  format(day, 'd')
                )}
              </div>
            ))}
          </div>

          {/* Timeline Area */}
          <div
            className="relative px-2"
            style={{ height: `${Math.max(totalRows * 36 + 24, 200)}px` }}
          >
            {/* Today line */}
            {days.some((day) => isToday(day)) && (
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-olive-500 opacity-50"
                style={{
                  left: `${((days.findIndex((d) => isToday(d)) + 0.5) / days.length) * 100}%`,
                }}
              />
            )}

            {/* Timeline bars */}
            {visibleItems.map(({ item, position, row }) => {
              const tooltipContent = (
                <div className="space-y-1">
                  <p className="font-medium">{item.activity}</p>
                  <p className="text-olive-200">{getFirstName(item.pointPerson)}</p>
                  <p className="text-olive-200">{formatDateRange(item.startDate, item.endDate)}</p>
                  <p className="text-olive-200">{item.domain}</p>
                  <p className="text-olive-300 capitalize">Phase: {item.phase}</p>
                </div>
              );

              return (
                <Tooltip key={item.id} content={tooltipContent}>
                  <motion.div
                    className={`absolute h-7 rounded-md cursor-pointer transition-shadow ${phaseColors[item.phase]}`}
                    style={{
                      left: `${position.left}%`,
                      width: `${Math.max(position.width, 2)}%`,
                      top: `${row * 36 + 8}px`,
                    }}
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: '0 2px 8px rgba(125, 138, 106, 0.3)',
                    }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  >
                    <span className="absolute inset-0 flex items-center px-2 text-xs text-white font-medium truncate">
                      {item.activity}
                    </span>
                  </motion.div>
                </Tooltip>
              );
            })}

            {/* Empty state */}
            {visibleItems.length === 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center text-olive-500 text-sm"
              >
                No activities scheduled for this {isWeekly ? 'week' : 'month'}
              </motion.p>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
