import { aboutHistory, agencyInfoPills, enablingLaws, governancePills, publicationCards } from './aboutUs';
import { benefitPackages } from './benefits';
import { downloadForms } from './downloads';
import { homeInfoCards, homeShortcutPills } from './home';
import { memberCategories } from './members';
import { onlineServices } from './onlineServices';
import { collectingBanks, partnerGroups } from './partners';
import type { SearchEntry } from './types';

export const searchIndex: SearchEntry[] = [
  ...benefitPackages.map((item) => ({
    id: `benefit-${item.id}`,
    title: item.title,
    category: { en: 'Benefits', fil: 'Mga Benepisyo' },
    keywords: `${item.title.en} ${item.title.fil} ${item.summary.en} ${item.summary.fil} benefits package hospital outpatient inpatient yakap`,
    route: '/benefits',
    quickView: item.quickView,
  })),
  ...memberCategories.map((item) => ({
    id: `member-${item.id}`,
    title: item.title,
    category: { en: 'Members', fil: 'Mga Miyembro' },
    keywords: `${item.title.en} ${item.title.fil} ${item.summary.en} ${item.summary.fil} senior citizen 60+ osca pbef ofw pwd`,
    route: '/members',
    quickView: item.quickView,
  })),
  ...collectingBanks.map((bank) => ({
    id: `bank-${bank.id}`,
    title: { en: bank.name, fil: bank.name },
    category: { en: 'Collecting Partners', fil: 'Mga Bangko' },
    keywords: `${bank.name} ${bank.channel} ${bank.shortNote.en} bank pay contribution over-the-counter overseas`,
    route: '/partners/collecting',
    quickView: bank.quickView,
  })),
  ...partnerGroups.map((group) => ({
    id: `partner-${group.id}`,
    title: group.title,
    category: { en: 'Partners', fil: 'Mga Katuwang' },
    keywords: `${group.title.en} ${group.title.fil} ${group.summary.en}`,
    route: group.routeTo ?? '/partners',
    quickView: group.quickView,
  })),
  ...onlineServices.map((svc) => ({
    id: `svc-${svc.id}`,
    title: svc.title,
    category: { en: 'Online Services', fil: 'Serbisyong Online' },
    keywords: `${svc.title.en} ${svc.title.fil} ${svc.summary.en} ${svc.group} portal spa eprs`,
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
  ...homeInfoCards.map((card) => ({
    id: `home-${card.id}`,
    title: card.title,
    category: { en: 'Guides', fil: 'Mga Gabay' },
    keywords: `${card.title.en} ${card.title.fil} ${card.summary.en} senior osca pbef hospital`,
    route: '/',
    quickView: card.quickView,
  })),
  ...homeShortcutPills.map((pill) => ({
    id: `pill-${pill.id}`,
    title: pill.title,
    category: { en: 'Home Shortcuts', fil: 'Mabilisang Link' },
    keywords: `${pill.title.en} ${pill.subtitle?.en ?? ''} nhdr ease of doing business unclaimed refunds`,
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
    keywords: `${pub.title.en} annual report strategic plan studies`,
    route: '/about',
    quickView: pub.quickView,
  })),
  ...enablingLaws.map((law) => ({
    id: `law-${law.id}`,
    title: law.title,
    category: { en: 'Enabling Laws', fil: 'Mga Batas' },
    keywords: `${law.title.en} ${law.title.fil} ra 7875 9241 10606 11223 11228 uhc`,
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
