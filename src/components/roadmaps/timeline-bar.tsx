'use client';

import { motion } from 'framer-motion';
import { Tooltip } from '@/components/ui/tooltip';
import { formatDateRange, cn } from '@/lib/utils';
import { getFirstName } from '@/lib/constants';
import type { WorkBreakdownItem } from '@/lib/types';

interface TimelineBarProps {
  item: WorkBreakdownItem;
  left: number;
  width: number;
  row: number;
}

const statusColors: Record<string, string> = {
  upcoming: 'bg-status-upcoming',
  'in-progress': 'bg-status-inProgress',
  complete: 'bg-status-complete',
};

export function TimelineBar({ item, left, width, row }: TimelineBarProps) {
  const tooltipContent = (
    <div className="space-y-1">
      <p className="font-medium">{item.activity}</p>
      <p className="text-olive-200">{getFirstName(item.pointPerson)}</p>
      <p className="text-olive-200">{formatDateRange(item.startDate, item.endDate)}</p>
      <p className="text-olive-200 capitalize">{item.domain}</p>
    </div>
  );

  return (
    <Tooltip content={tooltipContent}>
      <motion.div
        className={cn(
          'absolute h-6 rounded-md cursor-pointer transition-shadow',
          statusColors[item.status] || 'bg-olive-400'
        )}
        style={{
          left: `${left}%`,
          width: `${Math.max(width, 2)}%`,
          top: `${row * 32 + 8}px`,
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
}
