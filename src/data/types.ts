export type Language = 'en' | 'fil';
export type FontScale = 'compact' | 'default' | 'large';

export interface LocalizedText {
  en: string;
  fil: string;
}

export interface DefinedListItem {
  term?: LocalizedText;
  detail: LocalizedText;
}

export interface QuickViewSection {
  heading: LocalizedText;
  items: Array<LocalizedText | DefinedListItem>;
}

export interface QuickViewLabeledField {
  label: LocalizedText;
  value: LocalizedText;
}

export interface QuickViewContent {
  id: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  summary: LocalizedText;
  labeledFields?: QuickViewLabeledField[];
  sections: QuickViewSection[];
  footnote?: LocalizedText;
  officialUrl?: string;
  officialLabel?: LocalizedText;
}

export interface CarouselSlide {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  badge: LocalizedText;
  actionLabel: LocalizedText;
  imageSrc?: string;
  imageAlt?: LocalizedText;
  imageWidth?: number;
  imageHeight?: number;
  routeTo?: string;
  officialUrl?: string;
  quickView?: QuickViewContent;
}

export interface HomeInfoCard {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  bullets?: LocalizedText[];
  imageSrc?: string;
  imageAlt?: LocalizedText;
  imageWidth?: number;
  imageHeight?: number;
  actionLabel: LocalizedText;
  routeTo?: string;
  officialUrl?: string;
  quickView: QuickViewContent;
}

export interface HomeShortcutPill {
  id: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  imageSrc?: string;
  imageAlt?: LocalizedText;
  imageWidth?: number;
  imageHeight?: number;
  officialUrl?: string;
  quickView: QuickViewContent;
}

export interface HomeSealItem {
  id: string;
  title: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
  imageWidth: number;
  imageHeight: number;
  officialUrl: string;
}

export interface BenefitPackage {
  id: string;
  iconKey: 'outpatient' | 'inpatient' | 'z-benefits' | 'sdg' | 'mental-health' | 'yakap';
  imageSrc: string;
  imageAlt: LocalizedText;
  imageWidth: number;
  imageHeight: number;
  title: LocalizedText;
  summary: LocalizedText;
  quickView: QuickViewContent;
}

export interface MemberCategory {
  id: string;
  group: 'direct' | 'indirect';
  iconKey:
    | 'employees'
    | 'self-earning'
    | 'kasambahay'
    | 'lifetime'
    | 'ofw'
    | 'indigents'
    | '4ps'
    | 'senior'
    | 'pwd'
    | 'solo-parent'
    | 'children';
  imageSrc: string;
  imageAlt: LocalizedText;
  imageWidth: number;
  imageHeight: number;
  title: LocalizedText;
  subtitle?: LocalizedText;
  summary: LocalizedText;
  highlighted?: boolean;
  highlightBadge?: LocalizedText;
  quickView: QuickViewContent;
}

export interface PartnerGroup {
  id: string;
  iconKey: 'hcp' | 'employers' | 'service-providers' | 'collecting';
  title: LocalizedText;
  summary: LocalizedText;
  actionLabel: LocalizedText;
  routeTo: string;
  quickView?: QuickViewContent;
}

export interface CollectingPartnerRecord {
  id: string;
  name: string;
  displayName: string;
  region: 'local' | 'overseas';
  channel: 'over-the-counter' | 'online' | 'overseas';
  preValidation: boolean;
  note: string | null;
  logo: string | null;
  logoWidth?: number;
  logoHeight?: number;
  logoSurface?: string;
  iconType?: 'government';
  logoSource: string;
  officialUrl: string;
  branchListUrl?: string;
}

export interface OnlineServiceAction {
  label: LocalizedText;
  href: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export interface OnlineServiceItem {
  id: string;
  group: 'membership' | 'benefits' | 'contribution' | 'collection' | 'accreditation';
  title: LocalizedText;
  summary: LocalizedText;
  bullets?: LocalizedText[];
  advisoryNote?: LocalizedText;
  iconKey: 'users' | 'monitor' | 'remittance' | 'mobile' | 'spa' | 'search' | 'claims' | 'hospital' | 'stethoscope';
  actions: OnlineServiceAction[];
  quickView: QuickViewContent;
}

export interface DownloadFormItem {
  id: string;
  code: string;
  category: 'member' | 'claim' | 'employer' | 'payment' | 'accreditation' | 'special';
  fileType: 'PDF' | 'DOCX';
  fileSize: string;
  title: LocalizedText;
  summary: LocalizedText;
  pdfUrl: string;
  quickView: QuickViewContent;
}

export interface AboutPillItem {
  id: string;
  title: LocalizedText;
  officialUrl: string;
  quickView: QuickViewContent;
}

export interface EnablingLawItem {
  id: string;
  title: LocalizedText;
  officialUrl: string;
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
