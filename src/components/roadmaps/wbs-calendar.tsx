'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { startOfMonth, endOfMonth } from 'date-fns';
import {
  getDaysInMonth,
  formatMonthYear,
  getNextMonth,
  getPrevMonth,
  getDayOfMonth,
  checkIsToday,
  getTimelinePosition,
} from '@/lib/utils';
import { TimelineBar } from './timeline-bar';
import type { WorkBreakdownItem } from '@/lib/types';
import { Card } from '@/components/ui/card';

interface WBSCalendarProps {
  items: WorkBreakdownItem[];
}

export function WBSCalendar({ items }: WBSCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = getDaysInMonth(currentDate);

  // Calculate timeline positions for visible items
  const visibleItems = items
    .map((item, index) => {
      const position = getTimelinePosition(item.startDate, item.endDate, monthStart, monthEnd);
      if (!position) return null;
      return { item, position, row: index };
    })
    .filter(Boolean) as { item: WorkBreakdownItem; position: { left: number; width: number }; row: number }[];

  // Assign rows to avoid overlapping
  const assignedItems = visibleItems.map((vi, idx) => ({
    ...vi,
    row: idx,
  }));

  const totalRows = Math.max(assignedItems.length, 1);

  return (
    <Card className="p-0 overflow-hidden">
      {/* Month Navigation */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-olive-200 bg-olive-50">
        <button
          onClick={() => setCurrentDate(getPrevMonth(currentDate))}
          className="p-1 hover:bg-olive-100 rounded transition-colors text-olive-600"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h3 className="font-semibold text-olive-700">{formatMonthYear(currentDate)}</h3>
        <button
          onClick={() => setCurrentDate(getNextMonth(currentDate))}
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
              checkIsToday(day) ? 'bg-olive-200 text-olive-600 font-medium' : 'text-olive-400'
            }`}
          >
            {getDayOfMonth(day)}
          </div>
        ))}
      </div>

      {/* Timeline Area */}
      <div
        className="relative px-2"
        style={{ height: `${totalRows * 32 + 16}px`, minHeight: '100px' }}
      >
        {/* Today line */}
        {days.some((day) => checkIsToday(day)) && (
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-olive-500 opacity-50"
            style={{
              left: `${((days.findIndex((d) => checkIsToday(d)) + 0.5) / days.length) * 100}%`,
            }}
          />
        )}

        {/* Timeline bars */}
        {assignedItems.map(({ item, position, row }) => (
          <TimelineBar
            key={item.id}
            item={item}
            left={position.left}
            width={position.width}
            row={row}
          />
        ))}

        {/* Empty state */}
        {assignedItems.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center text-olive-500 text-sm"
          >
            No activities scheduled for this month
          </motion.p>
        )}
      </div>
    </Card>
  );
}
