'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false, ...props }: CardProps) {
  return (
    <motion.div
      className={cn(
        'bg-olive-100 rounded-lg border border-olive-200 p-4',
        hover && 'cursor-pointer',
        className
      )}
      whileHover={hover ? { y: -2, boxShadow: '0 4px 12px rgba(125, 138, 106, 0.15)' } : undefined}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
