'use client';

import { motion } from 'framer-motion';
import type { WorkBreakdownItem } from '@/lib/types';
import { formatDateRange, cn } from '@/lib/utils';
import { getFirstName } from '@/lib/constants';

interface TableViewProps {
  items: WorkBreakdownItem[];
}

const statusStyles: Record<string, { bg: string; text: string }> = {
  upcoming: { bg: 'bg-olive-100', text: 'text-olive-400' },
  'in-progress': { bg: 'bg-olive-200', text: 'text-olive-600' },
  complete: { bg: 'bg-olive-600', text: 'text-white' },
};

export function TableView({ items }: TableViewProps) {
  if (items.length === 0) {
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-olive-500 text-sm text-center py-8"
      >
        No activities match the current filters
      </motion.p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-olive-200">
            <th className="text-left py-3 px-4 font-medium text-olive-500">Activity</th>
            <th className="text-left py-3 px-4 font-medium text-olive-500">Person</th>
            <th className="text-left py-3 px-4 font-medium text-olive-500">Domain</th>
            <th className="text-left py-3 px-4 font-medium text-olive-500">Dates</th>
            <th className="text-left py-3 px-4 font-medium text-olive-500">Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => {
            const style = statusStyles[item.status] || statusStyles.upcoming;
            return (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03, duration: 0.2 }}
                className="border-b border-olive-100 hover:bg-olive-50 transition-colors"
              >
                <td className="py-3 px-4 text-olive-700">{item.activity}</td>
                <td className="py-3 px-4 text-olive-600">{getFirstName(item.pointPerson)}</td>
                <td className="py-3 px-4 text-olive-500">{item.domain}</td>
                <td className="py-3 px-4 text-olive-500">
                  {formatDateRange(item.startDate, item.endDate)}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={cn(
                      'inline-block px-2 py-0.5 rounded-full text-xs capitalize',
                      style.bg,
                      style.text
                    )}
                  >
                    {item.status}
                  </span>
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
