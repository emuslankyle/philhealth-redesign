import type { TransparencyItem } from './types';

export const transparencyIntro = {
  heading: {
    en: 'PhilHealth Transparency Seal',
    fil: 'PhilHealth Transparency Seal',
  },
  summary: {
    en: 'Per project scope, official Transparency disclosures remain hosted directly on philhealth.gov.ph. Use the verified links below to open official agency mandates, budgets, procurement plans, and financial reports.',
    fil: 'Alinsunod sa saklaw ng proyekto, ang mga opisyal na dokumento ng Transparensiya ay direktang nakalagay sa philhealth.gov.ph. Gamitin ang mga link sa ibaba upang buksan ang opisyal na mga ulat.',
  },
};

export const transparencyItems: TransparencyItem[] = [
  {
    id: 'tr-seal',
    title: { en: 'Agency Transparency Seal & Mandate', fil: 'Transparency Seal at Mandato ng Ahensya' },
    summary: {
      en: 'PhilHealth’s official mandate, functions, and list of officials.',
      fil: 'Opisyal na mandato, tungkulin, at listahan ng mga opisyal ng PhilHealth.',
    },
    url: 'https://www.philhealth.gov.ph/about_us/transparency/',
  },
  {
    id: 'tr-budget',
    title: { en: 'Approved Corporate Operating Budget & Financial Reports', fil: 'Inaprubahang Badyet at Mga Ulat Pinansyal' },
    summary: {
      en: 'Annual corporate operating budgets, financial statements, and fund utilization disclosures.',
      fil: 'Taunang badyet, ulat pinansyal, at paggamit ng pondo.',
    },
    url: 'https://www.philhealth.gov.ph/about_us/transparency/',
  },
  {
    id: 'tr-procurement',
    title: { en: 'Annual Procurement Plan (APP) & Bidding Notices', fil: 'Annual Procurement Plan (APP) at Bidding Notices' },
    summary: {
      en: 'Public procurement schedules, invitations to bid, and contract awards.',
      fil: 'Mga plano sa pagbili, imbitasyon sa bidding, at kontrata.',
    },
    url: 'https://www.philhealth.gov.ph/about_us/transparency/',
  },
  {
    id: 'tr-charter',
    title: { en: 'Citizen’s Charter (Ease of Doing Business)', fil: 'Citizen’s Charter (Ease of Doing Business)' },
    summary: {
      en: 'Service standards, processing timelines, and member feedback channels under R.A. 11032.',
      fil: 'Mga pamantayan ng serbisyo at oras ng pagproseso sa ilalim ng R.A. 11032.',
    },
    url: 'https://www.philhealth.gov.ph/about_us/transparency/',
  },
];
