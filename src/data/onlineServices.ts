import type { OnlineServiceItem } from './types';

export const onlineServices: OnlineServiceItem[] = [
  // MEMBERSHIP (2 items matching ONLINE SERVICES.png)
  {
    id: 'member-portal',
    group: 'membership',
    iconKey: 'users',
    title: {
      en: 'Member Portal',
      fil: 'Member Portal',
    },
    summary: {
      en: 'View your Member Data Record (MDR), verify your contribution history, check declared dependents, and select a YAKAP primary care clinic.',
      fil: 'Tingnan ang iyong Member Data Record (MDR), suriin ang talaan ng hulog, mga dependent, at pumili ng klinikang YAKAP.',
    },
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
            { en: 'Print or save your Member Data Record (MDR).', fil: 'Mag-print o mag-save ng Member Data Record (MDR).' },
            { en: 'Check posted monthly contributions and generate a payment reference (SPA).', fil: 'Suriin ang mga naitalang hulog at gumawa ng payment reference (SPA).' },
            { en: 'Register or update your accredited YAKAP Primary Care Provider.', fil: 'Magparehistro sa akreditadong YAKAP Primary Care Provider.' },
          ],
        },
      ],
      officialUrl: 'https://memberinquiry.philhealth.gov.ph/member/',
      officialLabel: { en: 'Open Member Portal on philhealth.gov.ph', fil: 'Buksan ang Member Portal' },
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
      en: 'Allows organized groups, LGUs, and accredited partners to enroll and manage group member rosters electronically.',
      fil: 'Para sa mga organisadong grupo, LGU, at katuwang na nagpapatala ng maramihang miyembro online.',
    },
    quickView: {
      id: 'qv-eges',
      title: { en: 'Electronic Group Enrollment System (eGES)', fil: 'Electronic Group Enrollment System (eGES)' },
      summary: {
        en: 'Web-based enrollment portal used by authorized group coordinators and local partners.',
        fil: 'Online na sistema ng pagpapatala para sa mga awtorisadong grupo at lokal na katuwang.',
      },
      sections: [
        {
          heading: { en: 'Before Logging In', fil: 'Bago Mag-log In' },
          items: [
            { en: 'Authorized group administrators require an active PhilHealth partner account.', fil: 'Kailangan ng awtorisadong account mula sa PhilHealth.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/services/',
    },
  },

  // CONTRIBUTION (1 item matching ONLINE SERVICES.png)
  {
    id: 'eprs',
    group: 'contribution',
    iconKey: 'remittance',
    title: {
      en: 'Electronic Premium Remittance System',
      fil: 'Electronic Premium Remittance System (EPRS)',
    },
    summary: {
      en: 'Online platform for government and private employers to prepare monthly remittance lists, update employee rosters, and generate SPAs.',
      fil: 'Online na sistema para sa mga employer upang maghanda ng buwanang remittance list at gumawa ng SPA.',
    },
    quickView: {
      id: 'qv-eprs',
      title: { en: 'Electronic Premium Remittance System (EPRS)', fil: 'Electronic Premium Remittance System (EPRS)' },
      summary: {
        en: 'Streamlines monthly premium reporting and billing statement generation for registered employers.',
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
      officialUrl: 'https://www.philhealth.gov.ph/services/',
    },
  },

  // COLLECTION (2 items matching ONLINE SERVICES.png)
  {
    id: 'ecrs',
    group: 'collection',
    iconKey: 'mobile',
    title: {
      en: 'Electronic Collection Reporting System',
      fil: 'Electronic Collection Reporting System',
    },
    summary: {
      en: 'Dedicated reporting portal for accredited Collecting Partners to submit and reconcile member premium collections.',
      fil: 'Portal para sa mga akreditadong Collecting Partner upang magsumite at mag-reconcile ng mga nakolektang bayad.',
    },
    quickView: {
      id: 'qv-ecrs',
      title: { en: 'Electronic Collection Reporting System (eCRS)', fil: 'Electronic Collection Reporting System (eCRS)' },
      summary: {
        en: 'Used by accredited banks and collecting agents to transmit verified PhilHealth payment collections.',
        fil: 'Ginagamit ng mga akreditadong bangko at ahente upang ipasa ang mga beripikadong bayad.',
      },
      sections: [
        {
          heading: { en: 'Intended Users', fil: 'Para Kanino Ito' },
          items: [
            { en: 'Authorized treasury and operations staff of PhilHealth Collecting Partners.', fil: 'Mga awtorisadong kawani ng PhilHealth Collecting Partners.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/services/',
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
      en: 'Generate a Statement of Premium Account (SPA) reference number before paying contributions at accredited partner banks.',
      fil: 'Gumawa ng Statement of Premium Account (SPA) reference number bago magbayad sa mga katuwang na bangko.',
    },
    quickView: {
      id: 'qv-spa',
      title: { en: 'Statement of Premium Account (SPA) Generator', fil: 'Statement of Premium Account (SPA) Generator' },
      summary: {
        en: 'Creates an official billing reference so your payment at LandBank, UnionBank, or other Collecting Partners is posted accurately.',
        fil: 'Gumagawa ng opisyal na billing reference upang maitala nang tama ang iyong bayad sa bangko.',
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
      officialUrl: 'https://www.philhealth.gov.ph/services/',
    },
  },
];
