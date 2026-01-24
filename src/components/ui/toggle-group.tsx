'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ToggleGroupProps {
  options: { id: string; label: string }[];
  value: string | null;
  onChange: (value: string | null) => void;
  label: string;
}

export function ToggleGroup({ options, value, onChange, label }: ToggleGroupProps) {
  const allOptions = [{ id: 'all', label: 'All' }, ...options];

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-olive-400 uppercase tracking-wide">{label}</span>
      <div className="flex flex-wrap gap-1">
        {allOptions.map((option) => {
          const isSelected = option.id === 'all' ? value === null : value === option.id;
          return (
            <button
              key={option.id}
              onClick={() => onChange(option.id === 'all' ? null : option.id)}
              className={cn(
                'relative px-3 py-1.5 text-sm rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-olive-500',
                isSelected ? 'text-white' : 'text-olive-500 hover:text-olive-600 bg-olive-100'
              )}
            >
              {isSelected && (
                <motion.div
                  layoutId={`toggle-${label}`}
                  className="absolute inset-0 bg-olive-500 rounded-full"
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                />
              )}
              <span className="relative z-10">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
