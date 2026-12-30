export type TrackCategory =
  | 'Semua'
  | 'Marketing'
  | 'HR'
  | 'Operations'
  | 'Finance'
  | 'IT';

export type DepartmentTrack = Exclude<TrackCategory, 'Semua'>;

export interface DepartmentOverview {
  track: DepartmentTrack;
  label: string;
  description: string;
  roleCount: number;
  accentType: 'green' | 'blue';
}

export interface InternshipPosition {
  id: string;
  title: string;
  track: DepartmentTrack;
  workMode: '100% WFH (Remote)';
  duration: string;
  allowance: string;
  summary: string;
  youWillLearn: string[];
  responsibilities: string[];
  requirements: string[];
  featured?: boolean;
}

export interface ProgramBenefit {
  id: string;
  title: string;
  description: string;
  highlight: string;
  statValue?: string;
  statUnit?: string;
  iconName:
    | 'Users'
    | 'Rocket'
    | 'Wallet'
    | 'Laptop'
    | 'Award'
    | 'TrendingUp'
    | 'GraduationCap';
}

export type TimelineIconName =
  | 'RegistrationForm'
  | 'CvScreening'
  | 'AnnouncementStage1'
  | 'InterviewProcess'
  | 'FinalAnnouncement';

export interface SelectionStage {
  step: string;
  shortLabel: string;
  title: string;
  iconName: TimelineIconName;
  focusTag: string;
  tipLabel: string;
  description: string;
  note: string;
}

export interface AlumniStory {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  avatarUrl?: string;
  department: DepartmentTrack;
  university: string;
  roleThen: string;
  roleNow: string;
  quote: string;
}

export type ProjectIconName = 'Code2' | 'Clapperboard' | 'CalendarCheck2';

export interface InternProject {
  id: string;
  title: string;
  category: string;
  targetTrack: DepartmentTrack;
  iconName: ProjectIconName;
  internRole: string;
  summary: string;
  impact: string;
  stack: string[];
}

export type FaqIconName =
  | 'Sparkles'
  | 'Users'
  | 'Laptop'
  | 'Award'
  | 'GraduationCap'
  | 'Layers';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  iconName: FaqIconName;
}
