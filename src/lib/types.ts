// Directory types
export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface Link {
  id: string;
  name: string;
  url: string;
  categoryId: string;
  order: number;
}

export interface DirectoryData {
  categories: Category[];
  links: Link[];
}

// Work Breakdown types
export type ActivityStatus = 'upcoming' | 'in-progress' | 'complete';

export interface WorkBreakdownItem {
  id: string;
  activity: string;
  pointPerson: string;
  domain: string;
  startDate: string;
  endDate: string;
  status: ActivityStatus;
}

// Now-Next-Later types
export type Phase = 'now' | 'next' | 'later';

export interface NowNextLaterItem {
  id: string;
  activity: string;
  pointPerson: string;
  domain: string;
  phase: Phase;
  startDate: string;
  endDate: string;
}

// Priorities types
export interface MemberPriority {
  member: string;
  avatar: string;
  themes: string[];
  currentFocus: string;
  nextUp: string;
}

// Filter types
export interface RoadmapFilters {
  domain: string | null;
  person: string | null;
}
