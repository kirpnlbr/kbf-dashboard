'use client';

import { motion } from 'framer-motion';
import type { MemberPriority } from '@/lib/types';
import { MemberCard } from './member-card';

interface PrioritiesSectionProps {
  priorities: MemberPriority[];
}

export function PrioritiesSection({ priorities }: PrioritiesSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.3 }}
    >
      <h2 className="text-xs font-semibold text-olive-600 uppercase tracking-wide mb-4">
        Priorities
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {priorities.map((priority, index) => (
          <MemberCard key={priority.member} priority={priority} index={index} />
        ))}
      </div>
    </motion.section>
  );
}
