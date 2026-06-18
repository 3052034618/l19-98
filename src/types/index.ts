export type AlertLevel = 'urgent' | 'important' | 'normal' | 'notice';

export type DataSource = 'bbs' | 'video' | 'politics' | 'news';

export type TopicType =
  | 'water_electricity'
  | 'traffic'
  | 'campus_safety'
  | 'service_complaint'
  | 'environment'
  | 'health'
  | 'housing'
  | 'labor';

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterConfig {
  districts: FilterOption[];
  departments: FilterOption[];
  topics: FilterOption[];
}

export interface HourlyTrend {
  hour: string;
  count: number;
  heat: number;
}

export interface Comment {
  id: string;
  user: string;
  content: string;
  time: string;
  source: DataSource;
  likes: number;
}

export interface ForwardLink {
  id: string;
  platform: string;
  user: string;
  time: string;
  content: string;
  count: number;
}

export interface Alert {
  id: string;
  title: string;
  level: AlertLevel;
  topic: TopicType;
  topicLabel: string;
  district: string;
  department: string;
  firstTime: string;
  duration: string;
  mainDemand: string;
  location: string;
  locationDetail: string;
  heat: number;
  heatGrowth: number;
  totalCount: number;
  forwardCount: number;
  commentCount: number;
  sources: DataSource[];
  trend: HourlyTrend[];
  comments: Comment[];
  forwards: ForwardLink[];
  isPushed: boolean;
  pushTime?: string;
}

export interface Report {
  id: string;
  alertId?: string;
  title: string;
  level: AlertLevel;
  createTime: string;
  updateTime: string;
  sceneVerify: string;
  responsibleUnit: string;
  contactPerson: string;
  contactPhone: string;
  suggestedResponse: string;
  additionalNotes: string;
  status: 'draft' | 'submitted' | 'forwarded';
  forwardTargets: string[];
}

export interface DutyRecord {
  id: string;
  date: string;
  shift: string;
  alertCount: number;
  reportCount: number;
  processedCount: number;
}

export interface UserInfo {
  name: string;
  title: string;
  department: string;
  phone: string;
  avatar: string;
  dutyToday: DutyRecord;
}
