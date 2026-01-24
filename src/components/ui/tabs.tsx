'use client';

import * as React from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { motion, AnimatePresence } from 'framer-motion';
interface TabsProps {
  tabs: { id: string; label: string }[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  children: React.ReactNode;
}

export function Tabs({ tabs, activeTab, onTabChange, children }: TabsProps) {
  return (
    <BaseTabs.Root value={activeTab} onValueChange={onTabChange}>
      <BaseTabs.List className="flex gap-1 bg-olive-100 rounded-lg p-1 w-fit">
        {tabs.map((tab) => (
          <BaseTabs.Tab
            key={tab.id}
            value={tab.id}
            className="relative px-4 py-2 text-sm font-medium rounded-md transition-colors text-olive-400 data-[selected]:text-olive-600 outline-none focus-visible:ring-2 focus-visible:ring-olive-500"
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-white rounded-md shadow-sm"
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mt-4"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </BaseTabs.Root>
  );
}
