export type GuideCategory =
  | 'Windows & PC'
  | 'Wi-Fi & Network'
  | 'Mobile Devices'
  | 'Hardware & Browsers';

export type DifficultyLevel = 'Beginner' | 'Intermediate';

export type GuideStatus = 'published' | 'draft';

export interface Author {
  id: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
}

export interface GuideStep {
  title: string;
  summary: string;
  details: string;
  command?: string;
  commandNote?: string;
}

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Guide {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  seoDescription: string;
  category: GuideCategory;
  difficulty: DifficultyLevel;
  appliesTo: string;
  publishedDate: string;
  updatedDate: string;
  readTime: string;
  authorId: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
  status?: GuideStatus;
  quickSymptoms: string[];
  introParagraphs: string[];
  beforeYouStart: string[];
  steps: GuideStep[];
  errorTable?: GuideTable;
  preventionTips: string[];
  faqs: FaqItem[];
}

export interface AdSlotSettings {
  masterEnabled: boolean;
  leaderboard: boolean;
  inArticle: boolean;
  rectangle: boolean;
}

export interface SiteSettings {
  siteTitle: string;
  defaultMetaTitle: string;
  defaultMetaDescription: string;
  customDomain: string;
  publisherId: string;
  supportEmail: string;
  homeInitialCount: number;
  announcementEnabled: boolean;
  announcementText: string;
  adSlots: AdSlotSettings;
  manualChecks: Record<string, boolean>;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface SubscriberRecord {
  email: string;
  subscribedAt: string;
}

export type PageRoute =
  | { page: 'home' }
  | { page: 'guide'; slug: string }
  | { page: 'guides'; category?: GuideCategory | 'All' }
  | { page: 'finder' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'privacy' }
  | { page: 'terms' }
  | { page: 'disclaimer' }
  | { page: 'sitemap' }
  | { page: 'admin'; tab?: AdminTab };

export type AdminTab =
  | 'overview'
  | 'guides'
  | 'adsense'
  | 'seo'
  | 'inbox'
  | 'checklist';
