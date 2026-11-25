export type Language = 'en' | 'fil';
export type FontScale = 'compact' | 'default' | 'large';

export interface LocalizedText {
  en: string;
  fil: string;
}

export interface QuickViewSection {
  heading: LocalizedText;
  items: LocalizedText[];
}

export interface QuickViewContent {
  id: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  summary: LocalizedText;
  sections: QuickViewSection[];
  officialUrl?: string;
  officialLabel?: LocalizedText;
}

export interface CarouselSlide {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  badge: LocalizedText;
  actionLabel: LocalizedText;
  routeTo?: string;
  quickView?: QuickViewContent;
}

export interface HomeInfoCard {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  actionLabel: LocalizedText;
  quickView: QuickViewContent;
}

export interface HomeShortcutPill {
  id: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  quickView: QuickViewContent;
}

export interface BenefitPackage {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  quickView: QuickViewContent;
}

export interface MemberCategory {
  id: string;
  group: 'direct' | 'indirect';
  title: LocalizedText;
  summary: LocalizedText;
  highlighted?: boolean;
  highlightBadge?: LocalizedText;
  quickView: QuickViewContent;
}

export interface PartnerGroup {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  actionLabel: LocalizedText;
  routeTo?: string;
  quickView?: QuickViewContent;
}

export interface CollectingBank {
  id: string;
  channel: 'local' | 'overseas';
  name: string;
  logoPath: string;
  logoWidth: number;
  logoHeight: number;
  shortNote: LocalizedText;
  quickView: QuickViewContent;
}

export interface OnlineServiceItem {
  id: string;
  group: 'membership' | 'contribution' | 'collection';
  title: LocalizedText;
  summary: LocalizedText;
  iconKey: 'users' | 'monitor' | 'remittance' | 'mobile' | 'spa';
  quickView: QuickViewContent;
}

export interface DownloadFormItem {
  id: string;
  code: string;
  category: 'member' | 'claim' | 'employer';
  title: LocalizedText;
  summary: LocalizedText;
  pdfUrl: string;
  quickView: QuickViewContent;
}

export interface AboutPillItem {
  id: string;
  title: LocalizedText;
  quickView: QuickViewContent;
}

export interface EnablingLawItem {
  id: string;
  title: LocalizedText;
  quickView: QuickViewContent;
}

export interface TransparencyItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  url: string;
}

export interface SearchEntry {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  keywords: string;
  route: string;
  quickView?: QuickViewContent;
}
