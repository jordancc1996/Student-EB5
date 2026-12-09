import {
  Baby,
  Briefcase,
  Calendar,
  Clock,
  Compass,
  Dice5,
  DollarSign,
  FileCheck,
  GraduationCap,
  List,
  ListChecks,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';

export const navIcons = {
  Baby,
  Briefcase,
  Calendar,
  Clock,
  Compass,
  Dice5,
  DollarSign,
  FileCheck,
  GraduationCap,
  List,
  ListChecks,
  ShieldCheck,
  Users,
  Wallet,
} as const;

export type NavIconName = keyof typeof navIcons;

export interface NavLink {
  name: string;
  href: string;
  icon?: NavIconName;
}

export interface NavGroup {
  label: string;
  links: NavLink[];
}

export const homeLink: NavLink = { name: 'StudentEB5', href: '/' };

export const pathwayHub: NavLink = { name: 'Pathways', href: '/pathways' };
export const resourceHub: NavLink = { name: 'EB-5 Resources', href: '/resources' };
export const toolHub: NavLink = { name: 'Tools', href: '/eb5-investment-immigration-tools' };

export const mainLinks: NavLink[] = [
  { name: 'Research', href: '/research' },
  { name: 'News', href: '/news' },
  { name: toolHub.name, href: toolHub.href },
  { name: 'FAQ', href: '/faq' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

// New landing pages go in src/lib/pathwayRoutes.ts and surface via /pathways/view-all, not this list.
export const pathwayLinks: NavLink[] = [
  { name: 'Find Your EB-5 Path', href: pathwayHub.href, icon: 'Compass' },
  { name: 'International Students', href: '/pathways/f1-to-eb5-self-sponsored-green-card', icon: 'GraduationCap' },
  { name: 'H-1B Professionals', href: '/pathways/h1b-to-green-card', icon: 'Briefcase' },
  { name: 'Parents & Families', href: '/pathways/parents-and-families', icon: 'Users' },
  { name: 'View All Pathways', href: '/pathways/view-all', icon: 'List' },
];

export const resourceCategories: NavGroup[] = [
  {
    label: 'For Students',
    links: [
      { name: 'The F-1 Student Guide', href: '/eb5-green-card-international-students-playbook' },
      { name: 'Student Timeline (Step-by-Step)', href: '/pathways/f1-to-eb5-self-sponsored-green-card' },
    ],
  },
  {
    label: 'For Professionals',
    links: [
      { name: 'The H-1B to EB-5 Guide', href: resourceHub.href },
      { name: 'H-1B Processing Timeline', href: '/pathways/h1b-to-green-card' },
      { name: 'EB-5 Processing Times', href: '/eb5-processing-times' },
    ],
  },
  {
    label: 'Financial',
    links: [
      { name: 'Source of Funds Strategies', href: '/tools/source-of-funds-calculator' },
    ],
  },
];

export const toolCatalog = [
  { name: 'H-1B Lottery Calculator', footerName: 'H-1B Lottery Calculator', href: '/tools/h1b-lottery-odds-calculator', icon: 'Dice5', footerRank: 1 },
  { name: 'Tuition Savings Calculator', footerName: 'Tuition Savings Calculator', href: '/tools/tuition-calculator', icon: 'GraduationCap', footerRank: 3 },
  { name: 'Grandfathering Countdown', footerName: 'Grandfathering Countdown', href: '/tools/grandfathering-countdown', icon: 'Clock', footerRank: 4 },
  { name: 'OPT Calculator', footerName: 'OPT Calculator', href: '/tools/opt-calculator', icon: 'Calendar', footerRank: 5 },
  { name: 'H-1B Grace Period Calculator', footerName: 'H-1B grace period calculator', href: '/research/h1b-60-day-grace-period-layoff-guide', icon: 'Clock', footerRank: 2 },
  { name: 'EB-5 Feasibility Tool', footerName: 'EB-5 Feasibility Tool', href: '/tools/2026-eb5-investment-feasibility-calculator', icon: 'DollarSign', footerRank: 6 },
  { name: 'Source of Funds Calculator', footerName: 'Source of Funds Calculator', href: '/tools/source-of-funds-calculator', icon: 'Wallet', footerRank: 7 },
  { name: 'Concurrent Filing Checker', footerName: 'Concurrent Filing Checker', href: '/tools/eb5-concurrent-filing-eligibility', icon: 'FileCheck', footerRank: 8 },
  { name: 'CSPA Age Calculator', footerName: 'CSPA Age Calculator', href: '/tools/eb5-cspa-calculator', icon: 'Baby', footerRank: 9 },
  { name: 'Source of Funds Checklist', footerName: 'Source of Funds Checklist', href: '/tools/eb5-source-of-funds-checklist', icon: 'ListChecks', footerRank: 10 },
  { name: 'Regional Center Scorecard', footerName: 'Regional Center Scorecard', href: '/tools/eb5-regional-center-scorecard', icon: 'ShieldCheck', footerRank: 11 },
] as const satisfies readonly { name: string; footerName: string; href: string; icon: NavIconName; footerRank: number }[];

export const toolLinks: NavLink[] = toolCatalog.map((tool) => ({
  name: tool.name,
  href: tool.href,
  icon: tool.icon,
}));

export const footerToolLinks: NavLink[] = [...toolCatalog]
  .sort((a, b) => a.footerRank - b.footerRank)
  .map((tool) => ({ name: tool.footerName, href: tool.href }));

export const desktopBarBefore = mainLinks.filter((link) => link.name === 'Research' || link.name === 'News');
export const desktopBarAfter = mainLinks.filter((link) => link.name === 'About' || link.name === 'Contact');
