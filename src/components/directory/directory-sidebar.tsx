'use client';

import { motion } from 'framer-motion';
import type { DirectoryData } from '@/lib/types';
import { LinkItem } from './link-item';

interface DirectorySidebarProps {
  data: DirectoryData;
}

export function DirectorySidebar({ data }: DirectorySidebarProps) {
  const { categories, links } = data;
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);

  return (
    <motion.section
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1, duration: 0.3 }}
    >
      <h2 className="text-xs font-semibold text-olive-600 uppercase tracking-wide mb-6">
        Directory
      </h2>

      <div className="space-y-6">
        {sortedCategories.map((category, index) => {
          const categoryLinks = links
            .filter((link) => link.categoryId === category.id)
            .sort((a, b) => a.order - b.order);

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05, duration: 0.25 }}
            >
              <h3 className="font-semibold text-olive-700 text-sm mb-2">
                {category.name}
              </h3>
              <div className="flex flex-col gap-0.5 pl-1">
                {categoryLinks.map((link) => (
                  <LinkItem key={link.id} link={link} />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
