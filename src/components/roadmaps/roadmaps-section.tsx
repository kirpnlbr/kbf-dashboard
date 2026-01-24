'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs } from '@/components/ui/tabs';
import { RoadmapFilters } from './roadmap-filters';
import { WBSCalendar } from './wbs-calendar';
import { NNLView } from './nnl-view';
import { TableView } from './table-view';
import { getFilteredWorkBreakdown, getFilteredNowNextLater } from '@/lib/data';

const tabs = [
  { id: 'wbs', label: 'Work Breakdown' },
  { id: 'nnl', label: 'Now-Next-Later' },
  { id: 'table', label: 'Table' },
];

export function RoadmapsSection() {
  const [activeTab, setActiveTab] = useState('wbs');
  const [domain, setDomain] = useState<string | null>(null);
  const [person, setPerson] = useState<string | null>(null);

  const wbsItems = getFilteredWorkBreakdown(domain, person);
  const nnlItems = getFilteredNowNextLater(domain, person);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.3 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <h2 className="text-xs font-semibold text-olive-600 uppercase tracking-wide">Roadmaps</h2>
        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          <></>
        </Tabs>
      </div>

      <RoadmapFilters
        domain={domain}
        person={person}
        onDomainChange={setDomain}
        onPersonChange={setPerson}
      />

      {activeTab === 'wbs' && <WBSCalendar items={wbsItems} />}
      {activeTab === 'nnl' && <NNLView items={nnlItems} />}
      {activeTab === 'table' && <TableView items={wbsItems} />}
    </motion.section>
  );
}
