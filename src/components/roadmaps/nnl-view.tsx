'use client';

import { motion } from 'framer-motion';
import type { NowNextLaterItem, Phase } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { formatDateRange } from '@/lib/utils';
import { getFirstName } from '@/lib/constants';

interface NNLViewProps {
  items: NowNextLaterItem[];
}

const phaseConfig: Record<Phase, { label: string; color: string }> = {
  now: { label: 'Now', color: 'bg-olive-600' },
  next: { label: 'Next', color: 'bg-olive-500' },
  later: { label: 'Later', color: 'bg-olive-400' },
};

interface PhaseColumnProps {
  phase: Phase;
  items: NowNextLaterItem[];
  index: number;
}

function PhaseColumn({ phase, items, index }: PhaseColumnProps) {
  const config = phaseConfig[phase];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
      className="flex-1"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-2 h-2 rounded-full ${config.color}`} />
        <h3 className="font-semibold text-olive-700">{config.label}</h3>
        <span className="text-xs text-olive-500">({items.length})</span>
      </div>
      <div className="space-y-2">
        {items.map((item, itemIndex) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 + itemIndex * 0.04, duration: 0.2 }}
          >
            <Card className="p-3" hover>
              <h4 className="text-sm font-medium text-olive-700 mb-1">{item.activity}</h4>
              <div className="flex items-center gap-2 text-xs text-olive-500">
                <span>{getFirstName(item.pointPerson)}</span>
                <span>&middot;</span>
                <span>{item.domain}</span>
              </div>
              <p className="text-xs text-olive-400 mt-1">
                {formatDateRange(item.startDate, item.endDate)}
              </p>
            </Card>
          </motion.div>
        ))}
        {items.length === 0 && (
          <p className="text-sm text-olive-400 italic">No activities</p>
        )}
      </div>
    </motion.div>
  );
}

export function NNLView({ items }: NNLViewProps) {
  const phases: Phase[] = ['now', 'next', 'later'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {phases.map((phase, index) => (
        <PhaseColumn
          key={phase}
          phase={phase}
          items={items.filter((item) => item.phase === phase)}
          index={index}
        />
      ))}
    </div>
  );
}
