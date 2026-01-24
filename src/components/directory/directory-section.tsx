'use client';

import { motion } from 'framer-motion';
import type { DirectoryData } from '@/lib/types';
import { CategoryColumn } from './category-column';

interface DirectorySectionProps {
  data: DirectoryData;
}

export function DirectorySection({ data }: DirectorySectionProps) {
  const { categories, links } = data;
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.3 }}
    >
      <h2 className="text-xs font-semibold text-olive-600 uppercase tracking-wide mb-4">
        Directory
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedCategories.map((category, index) => (
          <CategoryColumn
            key={category.id}
            category={category}
            links={links.filter((link) => link.categoryId === category.id)}
            index={index}
          />
        ))}
      </div>
    </motion.section>
  );
}
