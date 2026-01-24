'use client';

import { motion } from 'framer-motion';
import type { Link } from '@/lib/types';

interface LinkItemProps {
  link: Link;
}

export function LinkItem({ link }: LinkItemProps) {
  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-2 py-1.5 text-olive-500 hover:text-olive-600 transition-colors"
      whileHover={{ x: 4 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
    >
      <motion.span
        className="text-olive-300 group-hover:text-olive-500 transition-colors"
        initial={{ opacity: 0.5 }}
        whileHover={{ opacity: 1 }}
      >
        &rarr;
      </motion.span>
      <span className="text-sm">{link.name}</span>
    </motion.a>
  );
}
