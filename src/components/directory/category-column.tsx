'use client';

import { motion } from 'framer-motion';
import type { Category, Link } from '@/lib/types';
import { LinkItem } from './link-item';
import { Card } from '@/components/ui/card';

interface CategoryColumnProps {
  category: Category;
  links: Link[];
  index: number;
}

export function CategoryColumn({ category, links, index }: CategoryColumnProps) {
  const sortedLinks = [...links].sort((a, b) => a.order - b.order);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
    >
      <Card className="h-full">
        <h3 className="font-semibold text-olive-700 mb-3">{category.name}</h3>
        <div className="border-t border-olive-200 pt-3">
          <div className="flex flex-col gap-1">
            {sortedLinks.map((link) => (
              <LinkItem key={link.id} link={link} />
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
