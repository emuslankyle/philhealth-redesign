import type { CollectingBank, PartnerGroup } from './types';

export const partnerGroups: PartnerGroup[] = [
  {
    id: 'healthcare-providers',
    title: { en: 'Healthcare Providers', fil: 'Mga Tagapagbigay ng Serbisyong Pangkalusugan' },
    summary: {
      en: 'Accredited hospitals, infirmaries, birthing homes, YAKAP clinics, dialysis centers, and physicians delivering member benefits.',
      fil: 'Mga akreditadong ospital, infirmary, birthing home, klinika ng YAKAP, dialysis center, at doktor na naghahatid ng benepisyo.',
    },
    actionLabel: { en: 'Quick View', fil: 'Tingnan ang Detalye' },
    quickView: {
      id: 'qv-hcp',
      title: { en: 'Healthcare Providers', fil: 'Mga Healthcare Provider' },
      summary: {
        en: 'PhilHealth partners with public and private hospitals, primary care facilities, and health professionals nationwide.',
        fil: 'Nakikipagtulungan ang PhilHealth sa mga pampubliko at pribadong ospital, klinika, at propesyonal sa buong bansa.',
      },
      sections: [
        {
          heading: { en: 'Provider Services', fil: 'Mga Serbisyo para sa Provider' },
          items: [
            { en: 'Institutional and professional accreditation renewal and eClaims submission.', fil: 'Pag-renew ng akreditasyon at pagsusumite ng eClaims.' },
            { en: 'YAKAP Primary Care Provider Network onboarding.', fil: 'Paglahok sa YAKAP Primary Care Provider Network.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/providers/',
    },
  },
  {
    id: 'employers',
    title: { en: 'Employers', fil: 'Mga Employer' },
    summary: {
      en: 'Government agencies and private companies registering employees, generating SPAs, and remitting monthly premiums via EPRS.',
      fil: 'Mga ahensya ng gobyerno at pribadong kumpanya na nagpaparehistro ng empleyado at nagbabayad ng hulog sa EPRS.',
    },
    actionLabel: { en: 'Quick View', fil: 'Tingnan ang Detalye' },
    quickView: {
      id: 'qv-employers',
      title: { en: 'Employers', fil: 'Mga Employer' },
      summary: {
        en: 'Employers manage employee registration (ER1/ER2) and monthly contribution remittances through PhilHealth online portals.',
        fil: 'Pinamamahalaan ng mga employer ang pagpaparehistro (ER1/ER2) at buwanang kontribusyon sa online portal.',
      },
      sections: [
        {
          heading: { en: 'Employer Tools', fil: 'Mga Gamit ng Employer' },
          items: [
            { en: 'Electronic Premium Remittance System (EPRS) for monthly billing and payment posting.', fil: 'Electronic Premium Remittance System (EPRS) para sa buwanang remittance.' },
            { en: 'ER1 (Employer Data Record) and ER2 (Report of Employee-Members) forms.', fil: 'Mga form na ER1 (Employer Data Record) at ER2 (Report of Employee-Members).' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/employers/',
    },
  },
  {
    id: 'service-providers',
    title: { en: 'Service Providers', fil: 'Mga Service Provider' },
    summary: {
      en: 'Health Information Technology Providers (HITPs) and clearinghouses supporting electronic claims and NHDR data exchange.',
      fil: 'Mga Health Information Technology Provider (HITP) na sumusuporta sa electronic claims at palitan ng datos sa NHDR.',
    },
    actionLabel: { en: 'Quick View', fil: 'Tingnan ang Detalye' },
    quickView: {
      id: 'qv-service-providers',
      title: { en: 'Service Providers (HITPs)', fil: 'Mga Service Provider (HITPs)' },
      summary: {
        en: 'Accredited IT providers connecting hospital information systems securely to PhilHealth eClaims and primary care modules.',
        fil: 'Mga akreditadong IT provider na nag-uugnay ng sistema ng ospital sa eClaims ng PhilHealth.',
      },
      sections: [
        {
          heading: { en: 'Technical Compliance', fil: 'Teknikal na Pagsunod' },
          items: [
            { en: 'Certified eClaims and NHDR integration standards.', fil: 'Sertipikadong pamantayan para sa eClaims at NHDR.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/',
    },
  },
  {
    id: 'collecting-partners',
    title: { en: 'Collecting Partners', fil: 'Mga Collecting Partner (Bangko)' },
    summary: {
      en: 'Accredited local and overseas partner banks where members and employers can pay premiums easily. View official bank logos.',
      fil: 'Mga akreditadong lokal at overseas na bangko kung saan makakapagbayad ng hulog. Tingnan ang mga opisyal na logo ng bangko.',
    },
    actionLabel: { en: 'View Bank Logos', fil: 'Tingnan ang Mga Bangko' },
    routeTo: '/partners/collecting',
  },
];

export const collectingBanks: CollectingBank[] = [
  // Local Collections (4 banks matching Collecting Partners.png)
  {
    id: 'landbank',
    channel: 'local',
    name: 'LandBank of the Philippines',
    logoPath: 'assets/logos/bank-landbank.png',
    logoWidth: 136,
    logoHeight: 136,
    shortNote: {
      en: 'Over-the-counter & Link.BizPortal',
      fil: 'Over-the-counter at Link.BizPortal',
    },
    quickView: {
      id: 'qv-landbank',
      title: { en: 'LandBank of the Philippines', fil: 'LandBank of the Philippines' },
      subtitle: { en: 'Local Collections: Over-the-Counter & Online', fil: 'Lokal na Koleksyon: Over-the-Counter at Online' },
      summary: {
        en: 'Pay individual or employer PhilHealth contributions at any LandBank branch nationwide or via LandBank Link.BizPortal.',
        fil: 'Magbayad ng kontribusyon sa alinmang sangay ng LandBank sa bansa o sa pamamagitan ng LandBank Link.BizPortal.',
      },
      sections: [
        {
          heading: { en: 'Step-by-Step Payment Guide', fil: 'Mga Hakbang sa Pagbabayad' },
          items: [
            { en: '1. Bring your 12-digit PhilHealth Identification Number (PIN) and Statement of Premium Account (SPA) if generated.', fil: '1. Dalhin ang iyong 12-digit PhilHealth PIN at Statement of Premium Account (SPA) kung mayroon.' },
            { en: '2. Fill out the LandBank Payment Slip indicating PhilHealth as the merchant, your PIN, applicable period, and amount.', fil: '2. Sagutan ang LandBank Payment Slip na nakalagay ang PhilHealth, iyong PIN, buwan ng hulog, at halaga.' },
            { en: '3. Present payment to the teller and keep your machine-validated receipt.', fil: '3. Ibigay ang bayad sa teller at itabi ang resibong may tatak ng makina.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/collecting/',
    },
  },
  {
    id: 'bank-one-savings',
    channel: 'local',
    name: 'Bank One Savings Corporation',
    logoPath: 'assets/logos/bank-bank-one-savings.png',
    logoWidth: 156,
    logoHeight: 153,
    shortNote: {
      en: 'Over-the-counter collection',
      fil: 'Over-the-counter na pagbabayad',
    },
    quickView: {
      id: 'qv-bank-one',
      title: { en: 'Bank One Savings Corporation', fil: 'Bank One Savings Corporation' },
      subtitle: { en: 'Local Collections: Over-the-Counter', fil: 'Lokal na Koleksyon: Over-the-Counter' },
      summary: {
        en: 'Accredited local collecting partner accepting over-the-counter PhilHealth premium payments.',
        fil: 'Akreditadong lokal na bangko na tumatanggap ng over-the-counter na bayad para sa PhilHealth.',
      },
      sections: [
        {
          heading: { en: 'Step-by-Step Payment Guide', fil: 'Mga Hakbang sa Pagbabayad' },
          items: [
            { en: '1. Prepare your 12-digit PhilHealth PIN or Employer PEN and SPA reference number.', fil: '1. Ihanda ang iyong 12-digit PhilHealth PIN o Employer PEN at SPA reference number.' },
            { en: '2. Complete the over-the-counter PhilHealth payment slip at the branch counter.', fil: '2. Sagutan ang PhilHealth payment slip sa counter ng bangko.' },
            { en: '3. Verify your PIN on the validated receipt before leaving the counter.', fil: '3. Tiyaking tama ang PIN sa opisyal na resibo bago umalis.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/collecting/',
    },
  },
  {
    id: 'camalig-bank',
    channel: 'local',
    name: 'Camalig Bank Inc',
    logoPath: 'assets/logos/bank-camalig-bank.png',
    logoWidth: 156,
    logoHeight: 153,
    shortNote: {
      en: 'Over-the-counter collection',
      fil: 'Over-the-counter na pagbabayad',
    },
    quickView: {
      id: 'qv-camalig',
      title: { en: 'Camalig Bank Inc. (A Rural Bank)', fil: 'Camalig Bank Inc. (A Rural Bank)' },
      subtitle: { en: 'Local Collections: Over-the-Counter', fil: 'Lokal na Koleksyon: Over-the-Counter' },
      summary: {
        en: 'Accredited regional collecting bank enabling convenient PhilHealth contribution payments in partner branches.',
        fil: 'Akreditadong bangko para sa maginhawang pagbabayad ng kontribusyon ng PhilHealth sa mga sangay nito.',
      },
      sections: [
        {
          heading: { en: 'Step-by-Step Payment Guide', fil: 'Mga Hakbang sa Pagbabayad' },
          items: [
            { en: '1. Present your PhilHealth PIN / MDR and applicable contribution period to the branch teller.', fil: '1. Ipakita ang iyong PhilHealth PIN / MDR at buwang babayaran sa teller.' },
            { en: '2. Pay the exact contribution amount and keep your validated payment receipt.', fil: '2. Bayaran ang eksaktong halaga at itabi ang opisyal na resibo.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/collecting/',
    },
  },
  {
    id: 'unionbank',
    channel: 'local',
    name: 'Union Bank of the Philippines',
    logoPath: 'assets/logos/bank-unionbank.png',
    logoWidth: 156,
    logoHeight: 153,
    shortNote: {
      en: 'Over-the-counter & UnionBank Online',
      fil: 'Over-the-counter at UnionBank Online',
    },
    quickView: {
      id: 'qv-unionbank',
      title: { en: 'Union Bank of the Philippines', fil: 'Union Bank of the Philippines' },
      subtitle: { en: 'Local Collections: Branch & Digital Bills Pay', fil: 'Lokal na Koleksyon: Sangay at Online Bills Pay' },
      summary: {
        en: 'Pay individual or employer PhilHealth premiums at UnionBank branches or through UnionBank Online Bills Payment.',
        fil: 'Magbayad ng kontribusyon sa mga sangay ng UnionBank o gamit ang UnionBank Online Bills Payment.',
      },
      sections: [
        {
          heading: { en: 'Step-by-Step Payment Guide', fil: 'Mga Hakbang sa Pagbabayad' },
          items: [
            { en: '1. Select PhilHealth as the biller and enter your 12-digit PIN or SPA number.', fil: '1. Piliin ang PhilHealth bilang biller at ilagay ang iyong 12-digit PIN o SPA number.' },
            { en: '2. Confirm the payment period and amount before submitting.', fil: '2. Kumpirmahin ang buwan ng hulog at halaga bago magbayad.' },
            { en: '3. Save a screenshot or printed copy of the confirmation receipt.', fil: '3. Mag-save ng kopya o resibo ng kumpirmasyon ng bayad.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/collecting/',
    },
  },

  // Overseas Collections (3 banks matching Collecting Partners.png)
  {
    id: 'bank-of-commerce',
    channel: 'overseas',
    name: 'Bank of Commerce',
    logoPath: 'assets/logos/bank-bank-of-commerce.png',
    logoWidth: 156,
    logoHeight: 154,
    shortNote: {
      en: 'Overseas remittance & branch payment',
      fil: 'Overseas remittance at bayad sa sangay',
    },
    quickView: {
      id: 'qv-boc',
      title: { en: 'Bank of Commerce', fil: 'Bank of Commerce' },
      subtitle: { en: 'Overseas & Local PhilHealth Collections', fil: 'Overseas at Lokal na Koleksyon ng PhilHealth' },
      summary: {
        en: 'Accredited partner accepting OFW and local PhilHealth premium remittances.',
        fil: 'Akreditadong bangko na tumatanggap ng bayad mula sa mga OFW at lokal na miyembro.',
      },
      sections: [
        {
          heading: { en: 'Step-by-Step Payment Guide', fil: 'Mga Hakbang sa Pagbabayad' },
          items: [
            { en: '1. Provide your 12-digit PhilHealth PIN and Overseas Member status.', fil: '1. Ibigay ang iyong 12-digit PhilHealth PIN at impormasyon bilang Overseas Member.' },
            { en: '2. Specify the coverage period and retain the official remittance receipt.', fil: '2. Tukuyin ang panahon ng sakop at itabi ang opisyal na resibo.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/collecting/',
    },
  },
  {
    id: 'dbp',
    channel: 'overseas',
    name: 'Development Bank of the Philippines',
    logoPath: 'assets/logos/bank-dbp.png',
    logoWidth: 156,
    logoHeight: 154,
    shortNote: {
      en: 'Overseas & government remittance',
      fil: 'Overseas at remittance ng gobyerno',
    },
    quickView: {
      id: 'qv-dbp',
      title: { en: 'Development Bank of the Philippines (DBP)', fil: 'Development Bank of the Philippines (DBP)' },
      subtitle: { en: 'Overseas & Local PhilHealth Collections', fil: 'Overseas at Lokal na Koleksyon ng PhilHealth' },
      summary: {
        en: 'Official government banking partner accepting PhilHealth contributions from OFWs, employers, and local members.',
        fil: 'Opisyal na bangko ng gobyerno na tumatanggap ng hulog ng mga OFW, employer, at lokal na miyembro.',
      },
      sections: [
        {
          heading: { en: 'Step-by-Step Payment Guide', fil: 'Mga Hakbang sa Pagbabayad' },
          items: [
            { en: '1. Present your PIN or Employer SPA at any DBP branch or accredited remittance tie-up.', fil: '1. Ipakita ang iyong PIN o Employer SPA sa alinmang sangay ng DBP o partner remittance.' },
            { en: '2. Verify the posted PIN and coverage period on your official receipt.', fil: '2. Suriin ang nakatalang PIN at panahon ng hulog sa iyong resibo.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/collecting/',
    },
  },
  {
    id: 'ventaja',
    channel: 'overseas',
    name: 'Ventaja International Corporation',
    logoPath: 'assets/logos/bank-ventaja.png',
    logoWidth: 156,
    logoHeight: 155,
    shortNote: {
      en: 'Global OFW digital remittance network',
      fil: 'Pandaigdigang OFW remittance network',
    },
    quickView: {
      id: 'qv-ventaja',
      title: { en: 'Ventaja International Corporation', fil: 'Ventaja International Corporation' },
      subtitle: { en: 'Overseas Collections for OFWs Worldwide', fil: 'Overseas Koleksyon para sa mga OFW sa Buong Mundo' },
      summary: {
        en: 'Enables Overseas Filipino Workers to pay PhilHealth contributions through partner remittance centers and PayRemit channels abroad.',
        fil: 'Nagbibigay-daan sa mga OFW na magbayad ng PhilHealth sa pamamagitan ng mga partner remittance center sa abroad.',
      },
      sections: [
        {
          heading: { en: 'Step-by-Step Payment Guide', fil: 'Mga Hakbang sa Pagbabayad' },
          items: [
            { en: '1. Select PhilHealth Payment via Ventaja or partner OFW remittance outlets.', fil: '1. Piliin ang PhilHealth Payment sa Ventaja o mga katuwang na OFW remittance center.' },
            { en: '2. Enter your 12-digit PhilHealth PIN, full name, and contribution months.', fil: '2. Ilagay ang iyong 12-digit PhilHealth PIN, buong pangalan, at mga buwang babayaran.' },
            { en: '3. Keep your electronic transaction reference for verification in the Member Portal.', fil: '3. Itabi ang reference number upang masuri sa Member Portal.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/collecting/',
    },
  },
];
