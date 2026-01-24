import directoryData from '@/data/directory.json';
import workBreakdownData from '@/data/work-breakdown.json';
import nowNextLaterData from '@/data/now-next-later.json';
import prioritiesData from '@/data/priorities.json';
import type {
  DirectoryData,
  WorkBreakdownItem,
  NowNextLaterItem,
  MemberPriority,
} from './types';

// Directory data
export function getDirectory(): DirectoryData {
  return directoryData as DirectoryData;
}

// Work Breakdown data
export function getWorkBreakdown(): WorkBreakdownItem[] {
  return workBreakdownData as WorkBreakdownItem[];
}

// Now-Next-Later data
export function getNowNextLater(): NowNextLaterItem[] {
  return nowNextLaterData as NowNextLaterItem[];
}

// Priorities data
export function getPriorities(): MemberPriority[] {
  return prioritiesData as MemberPriority[];
}

// Filtered work breakdown
export function getFilteredWorkBreakdown(
  domain: string | null,
  person: string | null
): WorkBreakdownItem[] {
  let items = getWorkBreakdown();

  if (domain) {
    items = items.filter((item) => item.domain === domain);
  }

  if (person) {
    items = items.filter((item) => item.pointPerson === person);
  }

  return items;
}

// Filtered now-next-later
export function getFilteredNowNextLater(
  domain: string | null,
  person: string | null
): NowNextLaterItem[] {
  let items = getNowNextLater();

  if (domain) {
    items = items.filter((item) => item.domain === domain);
  }

  if (person) {
    items = items.filter((item) => item.pointPerson === person);
  }

  return items;
}
