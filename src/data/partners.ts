import collectingPartnersJson from './collectingPartners.json';
import type { CollectingPartnerRecord, LocalizedText, PartnerGroup, QuickViewContent } from './types';

export const collectingPartners: CollectingPartnerRecord[] =
  collectingPartnersJson as CollectingPartnerRecord[];

export const localCollectingPartners: CollectingPartnerRecord[] =
  collectingPartners.filter((partner) => partner.region === 'local');

export const overseasCollectingPartners: CollectingPartnerRecord[] =
  collectingPartners.filter((partner) => partner.region === 'overseas');

export const partnerGroups: PartnerGroup[] = [
  {
    id: 'healthcare-providers',
    iconKey: 'hcp',
    title: { en: 'Healthcare Providers', fil: 'Mga Healthcare Provider' },
    summary: {
      en: 'We forge partnerships with only the best in the industry to fulfill our mandate of providing all Filipinos with accessible, available, acceptable, and affordable health care services that will lead to better health outcomes and improved quality of life.',
      fil: 'Nakikipagtulungan kami sa mga akreditadong ospital, klinika, at doktor upang matiyak na ang bawat Pilipino ay may akses sa abot-kaya at de-kalidad na serbisyong pangkalusugan.',
    },
    actionLabel: { en: 'See details', fil: 'Tingnan ang detalye' },
    routeTo: '/partners/healthcare-providers',
  },
  {
    id: 'employers',
    iconKey: 'employers',
    title: { en: 'Employers', fil: 'Mga Employer' },
    summary: {
      en: 'We partner with employers in the government and private sectors to ensure that all their employees are provided with social health insurance coverage as mandated by law.',
      fil: 'Nakikipagtulungan kami sa mga employer sa gobyerno at pribadong sektor upang matiyak na ang lahat ng empleyado ay may segurong pangkalusugan ayon sa batas.',
    },
    actionLabel: { en: 'See details', fil: 'Tingnan ang detalye' },
    routeTo: '/partners/employers',
  },
  {
    id: 'service-providers',
    iconKey: 'service-providers',
    title: { en: 'Service Providers', fil: 'Mga Service Provider' },
    summary: {
      en: 'We are moving towards electronic transactions and to help us achieve our goal, we have entered into partnerships with Health IT Providers for our e-claims and related processes.',
      fil: 'Nakikipagtulungan kami sa mga sertipikadong Health IT Provider para sa eClaims, YAKAP integration, at mas mabilis na elektronikong transaksyon.',
    },
    actionLabel: { en: 'See details', fil: 'Tingnan ang detalye' },
    routeTo: '/partners/service-providers',
  },
  {
    id: 'collecting-partners',
    iconKey: 'collecting',
    title: { en: 'Collecting Partners', fil: 'Mga Collecting Partner' },
    summary: {
      en: 'We have tapped the services and networks of bank and non-bank institutions to make premium remittance more convenient for our members and employers. View all Local and Overseas collecting partners and payment channels.',
      fil: 'Nakipag-ugnayan kami sa mga bangko at payment partner sa loob at labas ng bansa upang mapadali ang pagbabayad ng kontribusyon ng mga miyembro at employer.',
    },
    actionLabel: { en: 'See details', fil: 'Tingnan ang detalye' },
    routeTo: '/partners/collecting',
  },
];

export interface PartnerSubSection {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  links: Array<{ label: LocalizedText; href: string; external?: boolean }>;
}

export const healthcareProvidersData = {
  title: { en: 'Healthcare Providers', fil: 'Mga Healthcare Provider' },
  intro: {
    en: 'Institutional and professional health care providers are accredited by PhilHealth so members can access covered medical services through qualified facilities and doctors nationwide.',
    fil: 'Ina-akredita ng PhilHealth ang mga ospital, klinika, at doktor upang makatanggap ng sakop na serbisyong medikal ang mga miyembro sa buong bansa.',
  },
  officialUrl: 'https://www.philhealth.gov.ph/partners/providers/',
  sections: [
    {
      id: 'health-facilities',
      title: { en: 'Health Facilities', fil: 'Mga Pasilidad Pangkalusugan (Health Facilities)' },
      description: {
        en: 'Institutional health care providers (hospitals, infirmaries, birthing homes, YAKAP clinics, and dialysis centers) are accredited so members can access covered medical services.',
        fil: 'Mga akreditadong ospital, klinika ng YAKAP, birthing home, at dialysis center kung saan magagamit ang benepisyo ng PhilHealth.',
      },
      links: [
        {
          label: { en: 'Process of Accreditation', fil: 'Proseso ng Akreditasyon' },
          href: 'https://www.philhealth.gov.ph/partners/providers/facilities/process.php',
          external: true,
        },
        {
          label: { en: 'Status of Accreditation', fil: 'Katayuan ng Akreditasyon' },
          href: 'https://www.philhealth.gov.ph/partners/providers/facilities/status.php',
          external: true,
        },
        {
          label: { en: 'Accredited Health Facilities Directory', fil: 'Listahan ng Akreditadong Pasilidad' },
          href: 'https://www.philhealth.gov.ph/partners/providers/facilities/accredited/',
          external: true,
        },
        {
          label: { en: 'Contracted Health Facilities (Z Benefits & Specialized Care)', fil: 'Mga Kontratadong Pasilidad' },
          href: 'https://www.philhealth.gov.ph/partners/providers/facilities/contracted/',
          external: true,
        },
        {
          label: { en: 'Malasakit Centers List (PDF)', fil: 'Listahan ng Malasakit Centers (PDF)' },
          href: 'https://www.philhealth.gov.ph/partners/providers/MALASAKIT_122021.pdf',
          external: true,
        },
      ],
    },
    {
      id: 'hc-professionals',
      title: { en: 'Health Care Professionals', fil: 'Mga Propesyonal sa Kalusugan' },
      description: {
        en: 'Professional health care providers are accredited to support quality medical treatment and management across fields of practice.',
        fil: 'Mga akreditadong doktor at propesyonal sa medisina na nagbibigay ng de-kalidad na pangangalaga.',
      },
      links: [
        {
          label: { en: 'Process of Accreditation', fil: 'Proseso ng Akreditasyon' },
          href: 'https://www.philhealth.gov.ph/partners/providers/professional/process.php',
          external: true,
        },
        {
          label: { en: 'Documentary Requirements (PC 2023-0024 PDF)', fil: 'Mga Kailangang Dokumento (PDF)' },
          href: 'https://www.philhealth.gov.ph/downloads/accreditation/AnnexA_DocumentaryRequirements_HCProf_PC2023-0024.pdf',
          external: true,
        },
        {
          label: { en: 'Accredited Health Care Professionals', fil: 'Listahan ng Akreditadong Doktor' },
          href: 'https://www.philhealth.gov.ph/partners/providers/professional/accredited/',
          external: true,
        },
      ],
    },
    {
      id: 'qa-corner',
      title: { en: 'Quality Assurance Corner', fil: 'Quality Assurance Corner' },
      description: {
        en: 'Reference materials for quality assurance policies, Benchbook standards, and Quality Assurance Committee information.',
        fil: 'Mga sanggunian para sa kalidad ng serbisyo, Benchbook, at mga polisiya ng Quality Assurance.',
      },
      links: [
        {
          label: { en: 'Quality Assurance Corner', fil: 'Quality Assurance Corner' },
          href: 'https://www.philhealth.gov.ph/partners/providers/qac/',
          external: true,
        },
        {
          label: { en: 'PhilHealth Benchbook', fil: 'PhilHealth Benchbook' },
          href: 'https://www.philhealth.gov.ph/partners/providers/benchbook/',
          external: true,
        },
      ],
    },
  ] satisfies PartnerSubSection[],
};

export const employersData = {
  title: { en: 'Employers', fil: 'Mga Employer' },
  intro: {
    en: 'We partner with employers in the government and private sectors to ensure that all employees are registered and remitted monthly as mandated by law.',
    fil: 'Nakikipagtulungan kami sa mga employer sa gobyerno at pribadong sektor para sa tamang pagpaparehistro at pagbabayad ng hulog ng mga empleyado.',
  },
  officialUrl: 'https://www.philhealth.gov.ph/partners/employers/',
  sections: [
    {
      id: 'emp-registration',
      title: { en: 'Employer Registration & Data Amendment', fil: 'Pagpaparehistro at Pag-update ng Datos ng Employer' },
      description: {
        en: 'Step-by-step procedures and documentary requirements for registering an employer (ER1 / ER2) and amending employer records.',
        fil: 'Mga hakbang at dokumentong kailangan sa pagpaparehistro ng kumpanya (ER1 / ER2) at pagbabago ng datos.',
      },
      links: [
        {
          label: { en: 'Employer Registration Guide', fil: 'Gabay sa Pagpaparehistro ng Employer' },
          href: 'https://www.philhealth.gov.ph/partners/employers/registration.php',
          external: true,
        },
        {
          label: { en: 'Amending Employer Data', fil: 'Pagbabago ng Datos ng Employer' },
          href: 'https://www.philhealth.gov.ph/partners/employers/amendment.php',
          external: true,
        },
      ],
    },
    {
      id: 'emp-remittance',
      title: { en: 'Premium Remittance & EPRS / ePOAF', fil: 'Pagbabayad ng Kontribusyon at EPRS / ePOAF' },
      description: {
        en: 'Remit monthly employee contributions online via the Electronic Premium Remittance System (EPRS) and submit your electronic PhilHealth Online Access Form (ePOAF).',
        fil: 'Magbayad ng buwanang kontribusyon online gamit ang EPRS at magsumite ng ePOAF.',
      },
      links: [
        {
          label: { en: 'Login to EPRS (Electronic Premium Remittance System)', fil: 'Mag-login sa EPRS' },
          href: 'https://eprs01.philhealth.gov.ph/',
          external: true,
        },
        {
          label: { en: 'Open ePOAF (Online Access Form)', fil: 'Buksan ang ePOAF' },
          href: 'https://epoaf.philhealth.gov.ph/employer/',
          external: true,
        },
        {
          label: { en: 'Payment and Reporting Guide', fil: 'Gabay sa Pagbabayad at Pag-uulat' },
          href: 'https://www.philhealth.gov.ph/partners/employers/report.php',
          external: true,
        },
        {
          label: { en: 'Premium Contribution Table (PDF)', fil: 'Talaan ng Kontribusyon (PDF)' },
          href: 'https://www.philhealth.gov.ph/partners/employers/ContributionTable_v2.pdf',
          external: true,
        },
      ],
    },
    {
      id: 'emp-availment',
      title: { en: 'Facilitating Benefit Availment', fil: 'Pagtulong sa Paggamit ng Benepisyo' },
      description: {
        en: 'Resources for employers helping employees prepare Claim Form 1 and remittance proofs for smooth hospital benefit availment.',
        fil: 'Gabay para sa mga employer sa paghahanda ng Claim Form 1 at patunay ng hulog ng empleyado.',
      },
      links: [
        {
          label: { en: 'Facilitating Benefit Availment', fil: 'Gabay sa Benefit Availment' },
          href: 'https://www.philhealth.gov.ph/partners/employers/availment.php',
          external: true,
        },
      ],
    },
  ] satisfies PartnerSubSection[],
};

export const serviceProvidersData = {
  title: { en: 'Service Providers (EMR & Health IT Partners)', fil: 'Mga Service Provider (EMR at Health IT Partners)' },
  intro: {
    en: 'PhilHealth partners with certified Health Information Technology Providers (HITPs) and Electronic Medical Record (EMR) Service Providers for eClaims and YAKAP system integration.',
    fil: 'Nakikipagtulungan ang PhilHealth sa mga sertipikadong Health IT Provider at EMR Service Provider para sa eClaims at YAKAP system integration.',
  },
  officialUrl: 'https://www.philhealth.gov.ph/partners/emr/',
  categories: [
    {
      id: 'emr-both',
      name: { en: 'eClaims and YAKAP Certified Providers', fil: 'Mga Sertipikadong Provider para sa eClaims at YAKAP' },
      count: 14,
      examples: [
        'Bathala Associates Organization, Inc. (AMAGI)',
        'BIZBOX INC.',
        'CEREBRO DIAGNOSTIC SYSTEM',
        'City Government of Baguio',
        'Comlogik',
        'Communitas InfoTech Inc.',
        'Enov8tive Technology Solutions Inc.',
        'Medical Mission Group Hospital and Health Services Cooperative of the Philippines Federation',
        'Microcircuits Corporation',
        'PROVINCIAL GOVERNMENT OF LEYTE',
        'SEGWORKS TECHNOLOGIES CORPORATION',
        'STASH PH PINAS INC.',
        'Stash PH Pinas Inc. - YAKAP',
        'WIRELESS ACCESS FOR HEALTH (WAH)',
      ],
    },
    {
      id: 'emr-eclaims',
      name: { en: 'eClaims Certified Providers', fil: 'Mga Sertipikadong Provider para sa eClaims' },
      count: 41,
      examples: [
        '1Document Corporation',
        'B. Braun Avitum Philippines, Inc.',
        'BAM SOFTWARE SOLUTIONS',
        'CHONG HUA HOSPITAL MANDAUE',
        'DOH iClinicSys',
        'Exist Software Labs, Inc.',
        'MEDILINK NETWORK, INC.',
        'MedMatrix eHealth Solutions Inc.',
        'Philippine Heart Center',
        'THE MEDICAL CITY',
      ],
    },
    {
      id: 'emr-yakap',
      name: { en: 'YAKAP Certified Providers', fil: 'Mga Sertipikadong Provider para sa YAKAP' },
      count: 35,
      examples: [
        '1Life Philippines, Inc.',
        'Asclepius Solutions Corporation',
        'Axolute Technology OPC',
        'CareSpan Asia Inc.',
        'City Government of Muntinlupa (with Uplink Integrated Solution Inc.)',
        'Department Of Health - iHOMIS',
        'DigiHealth Specialist, Inc.',
        'mWELL HealthSuite',
        'SeriousMD (LeapFroggr Inc)',
        'Tantum Quantum Headquarters, Inc.',
      ],
    },
  ],
};

export function buildPartnerQuickView(partner: CollectingPartnerRecord): QuickViewContent {
  const channelLabelEn =
    partner.channel === 'overseas'
      ? 'Overseas collection'
      : partner.channel === 'over-the-counter'
        ? 'Over-the-counter collection'
        : 'Online / electronic collection';
  const channelLabelFil =
    partner.channel === 'overseas'
      ? 'Pagbabayad mula sa abroad'
      : partner.channel === 'over-the-counter'
        ? 'Pagbabayad over-the-counter'
        : 'Online / elektronikong pagbabayad';

  const resolvedUrl = partner.branchListUrl ?? partner.officialUrl;
  const isPdf = resolvedUrl.toLowerCase().endsWith('.pdf');

  return {
    id: `qv-partner-${partner.id}`,
    title: { en: partner.displayName, fil: partner.displayName },
    subtitle: { en: channelLabelEn, fil: channelLabelFil },
    summary: {
      en: `${partner.name} is an accredited PhilHealth Collecting Partner (${channelLabelEn.toLowerCase()}).`,
      fil: `Ang ${partner.name} ay opisyal na PhilHealth Collecting Partner (${channelLabelFil.toLowerCase()}).`,
    },
    labeledFields: [
      {
        label: { en: 'Channel', fil: 'Paraan ng Pagbabayad' },
        value: { en: channelLabelEn, fil: channelLabelFil },
      },
      {
        label: { en: 'Pre-Validation (SPA)', fil: 'Pre-Validation (SPA)' },
        value: partner.preValidation
          ? {
              en: 'Yes (*). Uses the pre-validation system. Generate your Statement of Premium Account (SPA) first via the SPA Generator or Member Portal and present its QR code before paying.',
              fil: 'Oo (*). Gumagamit ng pre-validation system. Gumawa muna ng SPA sa SPA Generator o Member Portal at ipakita ang QR code nito bago magbayad.',
            }
          : {
              en: 'Prepare your 12-digit PhilHealth Identification Number (PIN) or Employer Number (PEN) and Statement of Premium Account (SPA) if applicable.',
              fil: 'Ihanda ang iyong 12-digit PhilHealth PIN o Employer PEN at Statement of Premium Account (SPA) kung kinakailangan.',
            },
      },
      ...(partner.note
        ? [
            {
              label: { en: 'Note', fil: 'Paalala' },
              value: { en: partner.note, fil: partner.note },
            },
          ]
        : []),
    ],
    sections: [],
    officialUrl: resolvedUrl,
    officialLabel: isPdf
      ? {
          en: 'Open Official Branch List (PDF)',
          fil: 'Buksan ang Opisyal na Listahan (PDF)',
        }
      : {
          en: 'View Official Partner Directory on philhealth.gov.ph',
          fil: 'Tingnan sa philhealth.gov.ph',
        },
  };
}
