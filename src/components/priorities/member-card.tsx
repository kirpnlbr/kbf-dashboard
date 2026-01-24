'use client';

import { motion } from 'framer-motion';
import type { MemberPriority } from '@/lib/types';
import { Card } from '@/components/ui/card';

interface MemberCardProps {
  priority: MemberPriority;
  index: number;
}

export function MemberCard({ priority, index }: MemberCardProps) {
  const initials = priority.member
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
    >
      <Card hover className="h-full">
        {/* Header with Avatar */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-olive-500 flex items-center justify-center text-white font-medium text-sm">
            {initials}
          </div>
          <h3 className="font-semibold text-olive-700 uppercase text-sm tracking-wide">
            {priority.member}
          </h3>
        </div>

        {/* Themes */}
        <div className="mb-4">
          <p className="text-xs text-olive-500 uppercase tracking-wide mb-2">Themes</p>
          <div className="flex flex-wrap gap-1">
            {priority.themes.map((theme) => (
              <span
                key={theme}
                className="inline-block px-2 py-1 bg-olive-200 text-olive-700 text-xs rounded-full"
              >
                {theme}
              </span>
            ))}
          </div>
        </div>

        {/* Current Focus */}
        <div className="mb-3">
          <p className="text-xs text-olive-500 uppercase tracking-wide mb-1">Now Focusing On</p>
          <p className="text-sm text-olive-700">{priority.currentFocus}</p>
        </div>

        {/* Next Up */}
        <div>
          <p className="text-xs text-olive-500 uppercase tracking-wide mb-1">Next Up</p>
          <p className="text-sm text-olive-600">{priority.nextUp}</p>
        </div>
      </Card>
    </motion.div>
  );
}
