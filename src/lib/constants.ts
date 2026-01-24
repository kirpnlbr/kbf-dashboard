export const TEAM_MEMBERS = [
  'Bianca Magat',
  'Kodi Magadia',
  'Finomena Chang',
  'Chantelle Anggala',
] as const;

export const DOMAINS = [
  'Testing/QA',
  'ERPNext',
  'Data',
  'Hardware',
  'Custom Analytics',
  'Training',
] as const;

export type TeamMember = (typeof TEAM_MEMBERS)[number];
export type Domain = (typeof DOMAINS)[number];

// Get first name for display
export function getFirstName(fullName: string): string {
  return fullName.split(' ')[0];
}

// Color mapping for members
export const MEMBER_COLORS: Record<string, string> = {
  'Bianca Magat': 'bg-olive-500',
  'Kodi Magadia': 'bg-olive-400',
  'Finomena Chang': 'bg-olive-600',
  'Chantelle Anggala': 'bg-olive-300',
};
