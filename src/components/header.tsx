'use client';

import { motion } from 'framer-motion';
import { format } from 'date-fns';

export function Header() {
  const today = format(new Date(), 'MMM d, yyyy');

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-center justify-between pb-8 border-b border-olive-200"
    >
      <div>
        <h1 className="text-2xl font-semibold text-olive-800">KBF Dashboard</h1>
        <p className="text-olive-500 mt-1">Thesis Project Hub</p>
      </div>
      <div className="text-right">
        <p className="text-xs text-olive-400 uppercase tracking-wide">Updated</p>
        <p className="text-sm text-olive-600 font-medium">{today}</p>
      </div>
    </motion.header>
  );
}
