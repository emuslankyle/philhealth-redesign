import type { OnlineServiceItem } from './types';

export const onlineServices: OnlineServiceItem[] = [
  // MEMBERSHIP
  {
    id: 'member-portal',
    group: 'membership',
    iconKey: 'users',
    title: {
      en: 'Member Portal',
      fil: 'Member Portal',
    },
    summary: {
      en: 'Secure self-service portal for registered PhilHealth members.',
      fil: 'Ligtas na online portal para sa mga rehistradong miyembro ng PhilHealth.',
    },
    bullets: [
      {
        en: 'Access your PhilHealth records, contributions, and MDR online.',
        fil: 'Tingnan ang iyong rekord, mga kontribusyon, at MDR online.',
      },
      {
        en: 'Online payment of premium contribution',
        fil: 'Online na pagbabayad ng kontribusyon',
      },
      {
        en: 'View or print MDR',
        fil: 'Tingnan o i-print ang MDR',
      },
      {
        en: 'Select your YAKAP Clinic',
        fil: 'Piliin ang iyong YAKAP Clinic',
      },
    ],
    actions: [
      {
        label: { en: 'Register/Login', fil: 'Magrehistro/Mag-login' },
        href: 'https://memberinquiry.philhealth.gov.ph/member',
        variant: 'primary',
      },
    ],
    quickView: {
      id: 'qv-member-portal',
      title: { en: 'PhilHealth Member Portal', fil: 'PhilHealth Member Portal' },
      summary: {
        en: 'Secure self-service portal for registered PhilHealth members to check records anytime without visiting an office.',
        fil: 'Ligtas na online portal para sa mga miyembro upang masuri ang kanilang record kahit kailan.',
      },
      sections: [
        {
          heading: { en: 'What You Can Do', fil: 'Mga Magagawa Mo' },
          items: [
            { en: 'Access your PhilHealth records, contributions, and MDR online.', fil: 'Tingnan ang iyong rekord, mga kontribusyon, at MDR online.' },
            { en: 'Pay monthly or quarterly premium contributions online.', fil: 'Magbayad ng buwanan o quarterly na kontribusyon online.' },
            { en: 'View or print your Member Data Record (MDR) and select your YAKAP Clinic.', fil: 'Tingnan o i-print ang MDR at piliin ang iyong YAKAP Clinic.' },
          ],
        },
      ],
      officialUrl: 'https://memberinquiry.philhealth.gov.ph/member',
      officialLabel: { en: 'Register/Login on Member Portal', fil: 'Buksan ang Member Portal' },
    },
  },
  {
    id: 'eges',
    group: 'membership',
    iconKey: 'monitor',
    title: {
      en: 'Electronic Group Enrollment System',
      fil: 'Electronic Group Enrollment System',
    },
    summary: {
      en: 'Facilitates registration and billing of organized groups.',
      fil: 'Tumutulong sa pagpaparehistro at pag-bill ng mga organisadong grupo.',
    },
    advisoryNote: {
      en: 'Official PhilHealth Notice: Login link currently directs to the April 17, 2026 eGroup Deactivation Advisory on philhealth.gov.ph.',
      fil: 'Opisyal na Abiso: Ang link ng Login ay nakakabit sa April 17, 2026 eGroup Deactivation Advisory sa philhealth.gov.ph.',
    },
    actions: [
      {
        label: { en: 'Login', fil: 'Mag-login' },
        href: 'https://www.philhealth.gov.ph/eAdvisory/20260417_EGROUP-DEACTIVATION-ADVISORY.pdf',
        variant: 'primary',
      },
    ],
    quickView: {
      id: 'qv-eges',
      title: { en: 'Electronic Group Enrollment System (eGES)', fil: 'Electronic Group Enrollment System (eGES)' },
      summary: {
        en: 'Facilitates registration and billing of organized groups. Per official PhilHealth Services directory, see the April 17, 2026 eGroup Deactivation Advisory.',
        fil: 'Tumutulong sa pagpaparehistro at pag-bill ng mga organisadong grupo. Tingnan ang opisyal na April 17, 2026 eGroup Deactivation Advisory.',
      },
      sections: [
        {
          heading: { en: 'Official Advisory', fil: 'Opisyal na Abiso' },
          items: [
            {
              en: 'View the official eGroup Deactivation Advisory PDF hosted on philhealth.gov.ph.',
              fil: 'Basahin ang opisyal na eGroup Deactivation Advisory PDF sa philhealth.gov.ph.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/eAdvisory/20260417_EGROUP-DEACTIVATION-ADVISORY.pdf',
      officialLabel: { en: 'Open Official Advisory (PDF)', fil: 'Buksan ang Opisyal na Abiso (PDF)' },
    },
  },

  // BENEFITS
  {
    id: 'case-rates-search',
    group: 'benefits',
    iconKey: 'search',
    title: {
      en: 'Case Rates Search',
      fil: 'Case Rates Search',
    },
    summary: {
      en: 'Provides members with information on PhilHealth benefit packages.',
      fil: 'Nagbibigay sa mga miyembro ng impormasyon tungkol sa mga pakete ng benepisyo ng PhilHealth.',
    },
    actions: [
      {
        label: { en: 'Begin Search', fil: 'Simulan ang Paghahanap (Begin Search)' },
        href: 'https://www.philhealth.gov.ph/services/acr/',
        variant: 'primary',
      },
    ],
    quickView: {
      id: 'qv-acr',
      title: { en: 'All Case Rates (ACR) Search', fil: 'All Case Rates (ACR) Search' },
      summary: {
        en: 'Search official medical and surgical case rate amounts, facility fees, and professional fee allocations.',
        fil: 'Hanapin ang opisyal na halaga ng case rate para sa mga medikal at surgical na kondisyon.',
      },
      sections: [
        {
          heading: { en: 'How to Search', fil: 'Paano Maghanap' },
          items: [
            {
              en: 'Enter an ICD-10 code, RVS procedure code, or condition name on the official Case Rates Search page.',
              fil: 'Ilagay ang ICD-10 code, RVS procedure code, o pangalan ng sakit sa opisyal na Case Rates Search.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/services/acr/',
      officialLabel: { en: 'Begin Search on philhealth.gov.ph', fil: 'Simulan ang Paghahanap' },
    },
  },
  {
    id: 'claims-eligibility',
    group: 'benefits',
    iconKey: 'claims',
    title: {
      en: 'Claims Eligibility Checking',
      fil: 'Claims Eligibility Checking',
    },
    summary: {
      en: 'Enables providers to ascertain the benefit availment eligibility of members.',
      fil: 'Nagbibigay-daan sa mga pasilidad na tiyakin ang pagiging kwalipikado ng miyembro sa benepisyo.',
    },
    actions: [
      {
        label: { en: 'Login', fil: 'Mag-login' },
        href: 'https://cec.philhealth.gov.ph/',
        variant: 'primary',
      },
    ],
    quickView: {
      id: 'qv-cec',
      title: { en: 'Claims Eligibility Checking (CEC)', fil: 'Claims Eligibility Checking (CEC)' },
      summary: {
        en: 'Online eligibility verification portal used by accredited hospitals and clinics to confirm member entitlement and generate PBEF.',
        fil: 'Portal para sa mga akreditadong ospital at klinika upang suriin ang benepisyo at makagawa ng PBEF.',
      },
      sections: [
        {
          heading: { en: 'Intended Users', fil: 'Para Kanino Ito' },
          items: [
            {
              en: 'Accredited Health Care Institutions (HCIs) and billing personnel.',
              fil: 'Mga akreditadong ospital, klinika, at kawani ng billing.',
            },
          ],
        },
      ],
      officialUrl: 'https://cec.philhealth.gov.ph/',
      officialLabel: { en: 'Login to CEC Portal', fil: 'Mag-login sa CEC Portal' },
    },
  },

  // CONTRIBUTION
  {
    id: 'eprs',
    group: 'contribution',
    iconKey: 'remittance',
    title: {
      en: 'Electronic Premium Remittance System',
      fil: 'Electronic Premium Remittance System (EPRS)',
    },
    summary: {
      en: 'Enables employers to remit their premium contributions online.',
      fil: 'Nagbibigay-daan sa mga employer na magbayad ng buwanang kontribusyon online.',
    },
    actions: [
      {
        label: { en: 'Login', fil: 'Mag-login' },
        href: 'https://eprs01.philhealth.gov.ph/',
        variant: 'primary',
      },
      {
        label: { en: 'ePOAF', fil: 'ePOAF' },
        href: 'https://epoaf.philhealth.gov.ph/employer/',
        variant: 'outline',
      },
    ],
    quickView: {
      id: 'qv-eprs',
      title: { en: 'Electronic Premium Remittance System (EPRS)', fil: 'Electronic Premium Remittance System (EPRS)' },
      summary: {
        en: 'Streamlines monthly premium reporting and billing statement generation for registered government and private employers.',
        fil: 'Pinapadali ang buwanang pag-uulat at pagbabayad ng kontribusyon ng mga employer.',
      },
      sections: [
        {
          heading: { en: 'Employer Steps', fil: 'Mga Hakbang ng Employer' },
          items: [
            { en: '1. Log in using your Employer Number (PEN) and authorized credentials.', fil: '1. Mag-log in gamit ang iyong Employer Number (PEN).' },
            { en: '2. Update active, newly hired, or separated employees for the billing month.', fil: '2. I-update ang listahan ng mga aktibo at bagong empleyado.' },
            { en: '3. Generate the Statement of Premium Account (SPA) for payment.', fil: '3. Gumawa ng Statement of Premium Account (SPA) para sa pagbabayad.' },
          ],
        },
      ],
      officialUrl: 'https://eprs01.philhealth.gov.ph/',
      officialLabel: { en: 'Login to EPRS', fil: 'Mag-login sa EPRS' },
    },
  },

  // COLLECTION
  {
    id: 'ecrs',
    group: 'collection',
    iconKey: 'mobile',
    title: {
      en: 'Electronic Collection Reporting System',
      fil: 'Electronic Collection Reporting System',
    },
    summary: {
      en: 'Enables PhilHealth accredited collecting agents to submit daily RF2 reports online.',
      fil: 'Nagbibigay-daan sa mga akreditadong collecting agent na magsumite ng arawang RF2 report online.',
    },
    actions: [
      {
        label: { en: 'Login', fil: 'Mag-login' },
        href: 'https://ecrs.philhealth.gov.ph/',
        variant: 'primary',
      },
    ],
    quickView: {
      id: 'qv-ecrs',
      title: { en: 'Electronic Collection Reporting System (eCRS)', fil: 'Electronic Collection Reporting System (eCRS)' },
      summary: {
        en: 'Used by accredited banks and collecting agents to transmit verified PhilHealth payment collections and daily RF2 reports.',
        fil: 'Ginagamit ng mga akreditadong bangko at ahente upang ipasa ang mga beripikadong bayad at RF2 report.',
      },
      sections: [
        {
          heading: { en: 'Intended Users', fil: 'Para Kanino Ito' },
          items: [
            { en: 'Authorized treasury and operations staff of PhilHealth Collecting Partners.', fil: 'Mga awtorisadong kawani ng PhilHealth Collecting Partners.' },
          ],
        },
      ],
      officialUrl: 'https://ecrs.philhealth.gov.ph/',
      officialLabel: { en: 'Login to eCRS', fil: 'Mag-login sa eCRS' },
    },
  },
  {
    id: 'spa-generator',
    group: 'collection',
    iconKey: 'spa',
    title: {
      en: 'SPA Generator',
      fil: 'SPA Generator',
    },
    summary: {
      en: 'Generate Statement of Premium Account (SPA) before paying at collecting partners.',
      fil: 'Gumawa ng Statement of Premium Account (SPA) bago magbayad sa mga collecting partner.',
    },
    actions: [
      {
        label: { en: 'Open App', fil: 'Buksan ang App' },
        href: 'https://spagen.philhealth.gov.ph/',
        variant: 'primary',
      },
      {
        label: {
          en: 'Step-by-Step Procedure (PDF)',
          fil: 'Hakbang-hakbang na Gabay (PDF)',
        },
        href: 'https://www.philhealth.gov.ph/services/spagen/STEP-BY-STEP-SPAGEN-PROCEDURE.pdf',
        variant: 'outline',
      },
    ],
    quickView: {
      id: 'qv-spa',
      title: { en: 'Statement of Premium Account (SPA) Generator', fil: 'Statement of Premium Account (SPA) Generator' },
      summary: {
        en: 'Creates an official QR-coded billing reference so your payment at accredited Collecting Partners is posted accurately.',
        fil: 'Gumagawa ng opisyal na QR-coded billing reference upang maitala nang tama ang iyong bayad sa bangko.',
      },
      sections: [
        {
          heading: { en: 'What You Need', fil: 'Mga Kailangan' },
          items: [
            { en: 'Your 12-digit PhilHealth Identification Number (PIN) or Employer PEN.', fil: 'Ang iyong 12-digit PhilHealth PIN o Employer PEN.' },
            { en: 'Selected coverage months you wish to pay.', fil: 'Mga buwan ng kontribusyon na babayaran.' },
          ],
        },
      ],
      officialUrl: 'https://spagen.philhealth.gov.ph/',
      officialLabel: { en: 'Open SPA Generator App', fil: 'Buksan ang SPA Generator' },
    },
  },

  // ACCREDITATION
  {
    id: 'health-facilities',
    group: 'accreditation',
    iconKey: 'hospital',
    title: {
      en: 'Health Facilities',
      fil: 'Mga Pasilidad Pangkalusugan (Health Facilities)',
    },
    summary: {
      en: 'Shows the complete list of HFs including accreditation status and online facility portal access.',
      fil: 'Ipinapakita ang kumpletong listahan ng mga ospital at klinika kasama ang katayuan ng akreditasyon.',
    },
    actions: [
      {
        label: { en: 'Register/Login', fil: 'Magrehistro/Mag-login' },
        href: 'https://ihcp.philhealth.gov.ph/',
        variant: 'primary',
      },
      {
        label: { en: 'How to Register', fil: 'Paano Magparehistro' },
        href: 'https://www.philhealth.gov.ph/services/hci/',
        variant: 'outline',
      },
    ],
    quickView: {
      id: 'qv-hf-portal',
      title: { en: 'Health Facilities Portal (IHCP)', fil: 'Health Facilities Portal (IHCP)' },
      summary: {
        en: 'Online portal for accredited Health Care Institutions to view accreditation status and submit applications.',
        fil: 'Online portal para sa mga akreditadong ospital at klinika upang tingnan ang akreditasyon.',
      },
      sections: [
        {
          heading: { en: 'Related Links', fil: 'Mga Kaugnay na Link' },
          items: [
            { en: 'Portal Login: https://ihcp.philhealth.gov.ph/', fil: 'Portal Login: https://ihcp.philhealth.gov.ph/' },
            { en: 'How to Register Guide: https://www.philhealth.gov.ph/services/hci/', fil: 'Gabay sa Pagpaparehistro: https://www.philhealth.gov.ph/services/hci/' },
          ],
        },
      ],
      officialUrl: 'https://ihcp.philhealth.gov.ph/',
      officialLabel: { en: 'Open IHCP Portal', fil: 'Buksan ang IHCP Portal' },
    },
  },
  {
    id: 'health-care-professionals',
    group: 'accreditation',
    iconKey: 'stethoscope',
    title: {
      en: 'Health Care Professionals',
      fil: 'Mga Propesyonal sa Kalusugan',
    },
    summary: {
      en: 'Online portal for PhilHealth-accredited physicians and health care professionals.',
      fil: 'Online portal para sa mga akreditadong doktor at propesyonal sa kalusugan.',
    },
    bullets: [
      { en: 'Check their accreditation status', fil: 'Suriin ang katayuan ng akreditasyon' },
      { en: 'Check their claims status', fil: 'Suriin ang katayuan ng mga claim' },
      { en: 'Generate their electronic accreditation ID', fil: 'Gumawa ng electronic accreditation ID' },
    ],
    actions: [
      {
        label: { en: 'Register/Login', fil: 'Magrehistro/Mag-login' },
        href: 'https://partners.philhealth.gov.ph/portal',
        variant: 'primary',
      },
      {
        label: { en: 'How to Register', fil: 'Paano Magparehistro' },
        href: 'https://drive.google.com/file/d/1VVCmF9b5CPs4ooPBO7swHIhlVK5PrNkT/view',
        variant: 'outline',
      },
    ],
    quickView: {
      id: 'qv-hcprof-portal',
      title: { en: 'Health Care Professionals Portal', fil: 'Health Care Professionals Portal' },
      summary: {
        en: 'Enables health care professionals to check accreditation status, check claims status, and generate their electronic accreditation ID.',
        fil: 'Nagbibigay-daan sa mga doktor na tingnan ang akreditasyon, claims status, at electronic accreditation ID.',
      },
      sections: [
        {
          heading: { en: 'Official Registration Links', fil: 'Opisyal na Link' },
          items: [
            { en: 'Register/Login: https://partners.philhealth.gov.ph/portal', fil: 'Register/Login: https://partners.philhealth.gov.ph/portal' },
            { en: 'Registration Guide: official link published on philhealth.gov.ph/services/', fil: 'Gabay sa Pagpaparehistro: opisyal na link sa philhealth.gov.ph/services/' },
          ],
        },
      ],
      officialUrl: 'https://partners.philhealth.gov.ph/portal',
      officialLabel: { en: 'Open Partners Portal', fil: 'Buksan ang Partners Portal' },
    },
  },
];
