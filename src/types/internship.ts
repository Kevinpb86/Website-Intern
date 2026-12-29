export type TrackCategory =
  | 'Semua'
  | 'IT'
  | 'Marketing'
  | 'HR'
  | 'Operations & Finance';

export interface InternshipPosition {
  id: string;
  title: string;
  track: Exclude<TrackCategory, 'Semua'>;
  workMode: '100% WFH (Remote)';
  duration: string;
  rolesIncluded: string;
  allowance: string;
  summary: string;
  skills: string[];
  responsibilities: string[];
  requirements: string[];
  tools: string[];
}

export interface ProgramBenefit {
  id: string;
  title: string;
  description: string;
  highlight: string;
  statValue?: string;
  statUnit?: string;
  iconName: 'Users' | 'Rocket' | 'Wallet' | 'Laptop' | 'Award' | 'TrendingUp';
}

export interface SelectionStage {
  step: string;
  title: string;
  period: string;
  description: string;
  note: string;
}

export interface AlumniStory {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  university: string;
  roleThen: string;
  roleNow: string;
  batch: string;
  quote: string;
}

export interface InternProject {
  id: string;
  title: string;
  category: string;
  internRole: string;
  summary: string;
  impact: string;
  stack: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
