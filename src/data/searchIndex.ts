import { aboutHistory, agencyInfoPills, enablingLaws, governancePills, publicationCards } from './aboutUs';
import { benefitPackages } from './benefits';
import { downloadForms } from './downloads';
import { homePartnerCards, homeQuickAccessCards, homeShortcutPills } from './home';
import { memberCategories } from './members';
import { onlineServices } from './onlineServices';
import { buildPartnerQuickView, collectingPartners, partnerGroups } from './partners';
import type { SearchEntry } from './types';

export const searchIndex: SearchEntry[] = [
  ...benefitPackages.map((item) => ({
    id: `benefit-${item.id}`,
    title: item.title,
    category: { en: 'Benefits', fil: 'Mga Benepisyo' },
    keywords: `${item.title.en} ${item.title.fil} ${item.summary.en} ${item.summary.fil} benefits package hospital outpatient inpatient yakap mental health`,
    route: '/benefits',
    quickView: item.quickView,
  })),
  ...memberCategories.map((item) => ({
    id: `member-${item.id}`,
    title: item.title,
    category: { en: 'Members', fil: 'Mga Miyembro' },
    keywords: `${item.title.en} ${item.title.fil} ${item.summary.en} ${item.summary.fil} senior citizen 60+ osca pbef ofw pwd solo parent kasambahay`,
    route: '/members',
    quickView: item.quickView,
  })),
  ...collectingPartners.map((partner) => ({
    id: `partner-bank-${partner.id}`,
    title: { en: partner.displayName, fil: partner.displayName },
    category: { en: 'Collecting Partners', fil: 'Mga Collecting Partner' },
    keywords: `${partner.name} ${partner.displayName} ${partner.region} ${partner.channel} ${partner.note ?? ''} bank pay contribution over-the-counter online overseas`,
    route: '/partners/collecting',
    quickView: buildPartnerQuickView(partner),
  })),
  ...partnerGroups.map((group) => ({
    id: `partner-${group.id}`,
    title: group.title,
    category: { en: 'Partners', fil: 'Mga Katuwang' },
    keywords: `${group.title.en} ${group.title.fil} ${group.summary.en}`,
    route: group.routeTo,
    quickView: group.quickView,
  })),
  ...onlineServices.map((svc) => ({
    id: `svc-${svc.id}`,
    title: svc.title,
    category: { en: 'Online Services', fil: 'Serbisyong Online' },
    keywords: `${svc.title.en} ${svc.title.fil} ${svc.summary.en} ${svc.group} portal spa eprs case rates cec accreditation`,
    route: '/online-services',
    quickView: svc.quickView,
  })),
  ...downloadForms.map((form) => ({
    id: `form-${form.id}`,
    title: form.title,
    category: { en: 'Downloads', fil: 'Mga Dokumento' },
    keywords: `${form.code} ${form.title.en} ${form.title.fil} ${form.summary.en} form pdf download`,
    route: '/downloads',
    quickView: form.quickView,
  })),
  ...[...homeQuickAccessCards, ...homePartnerCards].map((card) => ({
    id: `home-${card.id}`,
    title: card.title,
    category: { en: 'Home', fil: 'Tahanan' },
    keywords: `${card.title.en} ${card.title.fil} ${card.summary.en} directory portal emr hmo`,
    route: card.routeTo ?? '/',
    quickView: card.quickView,
  })),
  ...homeShortcutPills.map((pill) => ({
    id: `pill-${pill.id}`,
    title: pill.title,
    category: { en: 'Home Shortcuts', fil: 'Mabilisang Link' },
    keywords: `${pill.title.en} ${pill.subtitle?.en ?? ''} nhdr ease of doing business unclaimed refunds gad`,
    route: '/',
    quickView: pill.quickView,
  })),
  ...[...agencyInfoPills, ...governancePills].map((pill) => ({
    id: `about-${pill.id}`,
    title: pill.title,
    category: { en: 'About Us', fil: 'Tungkol sa Amin' },
    keywords: `${pill.title.en} ${pill.title.fil} about philhealth mandate vision iso`,
    route: '/about',
    quickView: pill.quickView,
  })),
  ...publicationCards.map((pub) => ({
    id: `pub-${pub.id}`,
    title: pub.title,
    category: { en: 'Publications', fil: 'Mga Lathalain' },
    keywords: `${pub.title.en} annual report rise 30 strategic plan studies`,
    route: '/about',
    quickView: pub.quickView,
  })),
  ...enablingLaws.map((law) => ({
    id: `law-${law.id}`,
    title: law.title,
    category: { en: 'Enabling Laws', fil: 'Mga Batas' },
    keywords: `${law.title.en} ${law.title.fil} ra 7875 9241 10606 11223 11228 uhc omnibus irr`,
    route: '/about',
    quickView: law.quickView,
  })),
  {
    id: 'about-maria',
    title: aboutHistory.heading,
    category: { en: 'About Us', fil: 'Tungkol sa Amin' },
    keywords: 'MARIA Project history Pasig City hotline (02) 866-225-88 ISSA ASSA PhilSSA',
    route: '/about',
  },
];
