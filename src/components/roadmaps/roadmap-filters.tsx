'use client';

import { ToggleGroup } from '@/components/ui/toggle-group';
import { DOMAINS, TEAM_MEMBERS, getFirstName } from '@/lib/constants';

interface RoadmapFiltersProps {
  domain: string | null;
  person: string | null;
  onDomainChange: (domain: string | null) => void;
  onPersonChange: (person: string | null) => void;
}

export function RoadmapFilters({
  domain,
  person,
  onDomainChange,
  onPersonChange,
}: RoadmapFiltersProps) {
  const domainOptions = DOMAINS.map((d) => ({ id: d, label: d }));
  const personOptions = TEAM_MEMBERS.map((m) => ({ id: m, label: getFirstName(m) }));

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <ToggleGroup
        label="Domain"
        options={domainOptions}
        value={domain}
        onChange={onDomainChange}
      />
      <ToggleGroup
        label="Person"
        options={personOptions}
        value={person}
        onChange={onPersonChange}
      />
    </div>
  );
}
