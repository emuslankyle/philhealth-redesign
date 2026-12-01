import type { AboutPillItem, EnablingLawItem, LocalizedText, QuickViewContent } from './types';

export const aboutHistory = {
  heading: { en: 'About Us', fil: 'Tungkol sa Amin' },
  mariaParagraph: {
    en: 'The call to serve the rural indigents echoed since the early ’60s when the Philippine Medical Association introduced the MARIA Project which prioritized aid to communities in need of medical assistance.',
    fil: 'Nagsimula ang pagtulong sa mga nangangailangan sa kanayunan noong dekada ’60 nang ipakilala ng Philippine Medical Association ang MARIA Project na nagbigay ng prayoridad na tulong-medikal sa mga komunidad.',
  },
  mariaContinuation: {
    en: 'That initiative paved the way for the Philippine Medical Care Act of 1969 and later the National Health Insurance Act of 1995 (R.A. 7875), establishing PhilHealth to administer universal social health insurance across the country.',
    fil: 'Ang hakbang na ito ang nagbigay-daan sa Philippine Medical Care Act of 1969 at sa National Health Insurance Act of 1995 (R.A. 7875) na nagtatag sa PhilHealth para sa pangkalahatang segurong pangkalusugan.',
  },
};

export const affiliationSeals = [
  {
    id: 'issa',
    shortName: 'ISSA',
    fullName: { en: 'International Social Security Association', fil: 'International Social Security Association' },
    logoPath: 'assets/logos/affiliation-issa.jpg',
    officialUrl: 'https://www.issa.int/',
    width: 50,
    height: 50,
  },
  {
    id: 'assa',
    shortName: 'ASSA',
    fullName: { en: 'ASEAN Social Security Association', fil: 'ASEAN Social Security Association' },
    logoPath: 'assets/logos/affiliation-assa.jpg',
    officialUrl: 'https://www.asean-ssa.org/',
    width: 50,
    height: 50,
  },
  {
    id: 'philssa',
    shortName: 'PhilSSA',
    fullName: { en: 'Philippine Social Security Association', fil: 'Philippine Social Security Association' },
    logoPath: 'assets/logos/affiliation-philssa.jpg',
    officialUrl: 'https://www.philhealth.gov.ph/about_us/',
    width: 50,
    height: 50,
  },
];

export const agencyInfoPills: AboutPillItem[] = [
  {
    id: 'mandate',
    title: { en: "Agency's Mandate and Function", fil: 'Mandato at Tungkulin ng Ahensya' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/mandate.php',
    quickView: {
      id: 'qv-mandate',
      title: { en: "Agency's Mandate and Function", fil: 'Mandato at Tungkulin ng Ahensya' },
      summary: {
        en: 'PhilHealth administers the National Health Insurance Program (NHIP) to ensure affordable, acceptable, available, and accessible health care services for all Filipinos.',
        fil: 'Pinamamahalaan ng PhilHealth ang National Health Insurance Program (NHIP) upang matiyak ang abot-kaya at de-kalidad na serbisyong pangkalusugan para sa lahat ng Pilipino.',
      },
      sections: [
        {
          heading: { en: 'Core Functions', fil: 'Mga Pangunahing Tungkulin' },
          items: [
            { en: 'Enroll all Filipinos into the National Health Insurance Program under Universal Health Care.', fil: 'Iparehistro ang lahat ng Pilipino sa ilalim ng Universal Health Care.' },
            { en: 'Accredit qualified hospitals, clinics, and health professionals nationwide.', fil: 'Mag-akredita ng mga kwalipikadong ospital, klinika, at doktor sa buong bansa.' },
            { en: 'Manage member benefit packages and timely reimbursement of hospital claims.', fil: 'Pamahalaan ang mga pakete ng benepisyo at mabilis na pagbabayad ng hospital claims.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/mandate.php',
    },
  },
  {
    id: 'vision',
    title: { en: 'Vision, Mission, Core Values', fil: 'Bisyon, Misyon, at Pagpapahalaga' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/vis_mis_core.php',
    quickView: {
      id: 'qv-vision',
      title: { en: 'Vision, Mission, Core Values', fil: 'Bisyon, Misyon, at Mga Pagpapahalaga' },
      summary: {
        en: 'Bawat Filipino, Miyembro. Bawat Miyembro, Protektado. Kalusugan ng Lahat, Segurado.',
        fil: 'Bawat Filipino, Miyembro. Bawat Miyembro, Protektado. Kalusugan ng Lahat, Segurado.',
      },
      sections: [
        {
          heading: { en: 'Our Mission & Values', fil: 'Aming Misyon at Pagpapahalaga' },
          items: [
            { en: 'Benepisyong Pangkalusugang Sapat at De-kalidad para sa Lahat.', fil: 'Benepisyong Pangkalusugang Sapat at De-kalidad para sa Lahat.' },
            { en: 'Core Values: Integrity, Innovation, Social Solidarity, Excellence, Professionalism, and Accountability.', fil: 'Mga Pagpapahalaga: Integridad, Inobasyon, Pagkakaisa, Kahusayan, Propesyonalismo, at Pananagutan.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/vis_mis_core.php',
    },
  },
  {
    id: 'board',
    title: { en: 'Board of Directors', fil: 'Lupon ng mga Direktor' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/bod.php',
    quickView: {
      id: 'qv-board',
      title: { en: 'Board of Directors', fil: 'Lupon ng mga Direktor' },
      summary: {
        en: 'Policy-making body composed of Cabinet Secretaries, sector representatives, and the PhilHealth President and CEO under R.A. 11223.',
        fil: 'Ang lupong gumagawa ng mga polisiya na binubuo ng mga Kalihim ng Gabinete, kinatawan ng sektor, at Pangulo ng PhilHealth sa ilalim ng R.A. 11223.',
      },
      sections: [
        {
          heading: { en: 'Governance Directory', fil: 'Direktoryo ng Pamamahala' },
          items: [
            { en: 'View the current roster of Chairperson, Ex-Officio Members, and Appointive Members on philhealth.gov.ph.', fil: 'Tingnan ang opisyal na listahan ng mga miyembro ng Board sa philhealth.gov.ph.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/bod.php',
    },
  },
  {
    id: 'executives',
    title: { en: 'Executive Officers', fil: 'Mga Opisyal na Tagapagpaganap' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/eos.php',
    quickView: {
      id: 'qv-executives',
      title: { en: 'Executive Officers', fil: 'Mga Opisyal na Tagapagpaganap' },
      summary: {
        en: 'Led by the Office of the President and CEO alongside Sector Heads for Health Finance Policy, Fund Management, Management Services, and Actuarial Services.',
        fil: 'Pinamumunuan ng Tanggapan ng Pangulo at CEO kasama ang mga Sector Head para sa Health Finance, Fund Management, Management Services, at Actuarial Services.',
      },
      sections: [
        {
          heading: { en: 'Official Roster', fil: 'Opisyal na Listahan' },
          items: [
            { en: 'Access updated official executive directory and regional vice presidents at philhealth.gov.ph.', fil: 'Tingnan ang opisyal na direktoryo ng mga opisyal sa philhealth.gov.ph.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/eos.php',
    },
  },
  {
    id: 'org-structure',
    title: { en: 'Organizational Structure', fil: 'Istruktura ng Organisasyon' },
    officialUrl: "https://www.philhealth.gov.ph/about_us/PhilHealth'sOrganizationalStructure.pdf",
    quickView: {
      id: 'qv-org',
      title: { en: 'Organizational Structure', fil: 'Istruktura ng Organisasyon' },
      summary: {
        en: 'Central Office in Pasig City supported by PhilHealth Regional Offices (PROs) and Local Health Insurance Offices (LHIOs) across the Philippines.',
        fil: 'Punong Tanggapan sa Pasig City na sinusuportahan ng mga Regional Office (PRO) at Local Health Insurance Office (LHIO) sa buong Pilipinas.',
      },
      sections: [
        {
          heading: { en: 'Service Network', fil: 'Network ng Serbisyo' },
          items: [
            { en: 'Head Office: Citystate Centre, 709 Shaw Boulevard, Pasig City.', fil: 'Punong Tanggapan: Citystate Centre, 709 Shaw Boulevard, Pasig City.' },
            { en: 'Regional and local offices handle walk-in member registration, PBEF assistance, and claims processing.', fil: 'Mga rehiyonal at lokal na opisina para sa pagpaparehistro, PBEF, at claims.' },
          ],
        },
      ],
      officialUrl: "https://www.philhealth.gov.ph/about_us/PhilHealth'sOrganizationalStructure.pdf",
    },
  },
  {
    id: 'iso-cert',
    title: { en: 'ISO Certification', fil: 'Sertipikasyong ISO' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/transparency/#iso',
    quickView: {
      id: 'qv-iso',
      title: { en: 'ISO 9001 Quality Management Certification', fil: 'Sertipikasyong ISO 9001 Quality Management' },
      summary: {
        en: 'PhilHealth maintains ISO 9001:2015 certification across core member registration, claims processing, and quality management operations.',
        fil: 'May sertipikasyong ISO 9001:2015 ang PhilHealth sa pagpaparehistro ng miyembro, pagproseso ng claims, at pamamahala ng kalidad.',
      },
      sections: [
        {
          heading: { en: 'Verification', fil: 'Beripikasyon' },
          items: [
            { en: 'Official ISO certificates and scope statements are published on philhealth.gov.ph.', fil: 'Makikita ang mga opisyal na sertipiko ng ISO sa philhealth.gov.ph.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/transparency/#iso',
    },
  },
  {
    id: 'brand-identity',
    title: { en: 'Visual Brand Identity Elements', fil: 'Mga Elemento ng Opisyal na Tatak' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/VisualBrandIdentityElements.pdf',
    quickView: {
      id: 'qv-brand',
      title: { en: 'Visual Brand Identity Elements', fil: 'Mga Elemento ng Opisyal na Tatak' },
      summary: {
        en: 'Official guidelines governing the PhilHealth logo, "Your Partner in Health" tagline, and Bagong Pilipinas co-branding standards.',
        fil: 'Opisyal na gabay sa paggamit ng logo ng PhilHealth, "Your Partner in Health", at Bagong Pilipinas.',
      },
      sections: [
        {
          heading: { en: 'Usage Standards', fil: 'Pamantayan sa Paggamit' },
          items: [
            { en: 'All official PhilHealth emblems and partner seals must appear unmodified on clean, high-contrast backgrounds.', fil: 'Lahat ng opisyal na logo ay dapat ipakita nang buo at walang pagbabago sa malinis na background.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/VisualBrandIdentityElements.pdf',
    },
  },
];

export const contactDetails = {
  newHotline: '(02) 866-225-88',
  hotlineHours: {
    en: 'Available 24/7 including weekends and holidays',
    fil: 'Bukas 24/7 kasama ang Sabado, Linggo, at mga holiday',
  },
  smartNumbers: ['0998-857-2957', '0968-865-4670'],
  globeNumbers: ['0917-127-5987', '0917-110-9812'],
  callbackSchedule: {
    en: 'Callback schedule is from 8:00 AM to 8:00 PM, 12 hours by 7 days, including weekends and holidays. Ask the agent for details to make sure the callback is from PhilHealth.',
    fil: 'Ang callback schedule ay mula 8:00 AM hanggang 8:00 PM, 12 oras sa 7 araw, kasama ang Sabado, Linggo, at holiday. Humingi ng detalye sa ahente upang matiyak na mula sa PhilHealth ang tawag.',
  },
  address: 'Citystate Centre, 709 Shaw Boulevard, Pasig City',
  email: 'actioncenter@philhealth.gov.ph',
  facebookHandle: 'PhilHealthofficial',
  xHandle: 'teamphilhealth',
};

export interface PublicationCardItem {
  id: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
  imageWidth: number;
  imageHeight: number;
  officialUrl: string;
  quickView: QuickViewContent;
}

export const publicationCards: PublicationCardItem[] = [
  {
    id: 'pub-studies',
    title: { en: 'PhilHealth STUDIES', fil: 'PhilHealth STUDIES' },
    subtitle: {
      en: 'Supporting the Thrust for UHC through Data, Information, and Knowledge Exchange Systems',
      fil: 'Pananaliksik at Sistema ng Datos para sa Universal Health Care',
    },
    imageSrc: 'assets/images/pub-studies.png',
    imageAlt: { en: 'PhilHealth STUDIES official cover', fil: 'Opisyal na pabalat ng PhilHealth STUDIES' },
    imageWidth: 770,
    imageHeight: 1089,
    officialUrl: 'https://www.philhealth.gov.ph/about_us/studies/',
    quickView: {
      id: 'qv-pub-studies',
      title: { en: 'PhilHealth STUDIES', fil: 'PhilHealth STUDIES' },
      summary: {
        en: 'Research briefs, actuarial analyses, and health financing studies supporting Universal Health Care policy.',
        fil: 'Mga pag-aaral sa pananalapi ng kalusugan at polisiyang sumusuporta sa Universal Health Care.',
      },
      sections: [
        {
          heading: { en: 'Access', fil: 'Pag-access' },
          items: [{ en: 'Browse published research volumes directly on philhealth.gov.ph/about_us/studies/.', fil: 'Basahin ang mga nailathalang pag-aaral sa philhealth.gov.ph/about_us/studies/.' }],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/studies/',
    },
  },
  {
    id: 'pub-strategic',
    title: { en: 'PhilHealth Strategic Plan for 2021-2023', fil: 'PhilHealth Strategic Plan para sa 2021-2023' },
    subtitle: { en: 'The Compass: Moving PhilHealth on High Speed', fil: 'The Compass: Moving PhilHealth on High Speed' },
    imageSrc: 'assets/images/pub-strategic-plan.png',
    imageAlt: { en: 'PhilHealth Strategic Plan 2021-2023 (The Compass) cover', fil: 'Pabalat ng PhilHealth Strategic Plan 2021-2023' },
    imageWidth: 128,
    imageHeight: 179,
    officialUrl: 'https://www.philhealth.gov.ph/about_us/transparency/PhilHealthStratplan2021-23.pdf',
    quickView: {
      id: 'qv-pub-strategic',
      title: { en: 'PhilHealth Strategic Plan for 2021-2023 (The Compass)', fil: 'PhilHealth Strategic Plan para sa 2021-2023 (The Compass)' },
      summary: {
        en: 'Strategic roadmap guiding benefit expansion, digital transformation, and Universal Health Care implementation.',
        fil: 'Opisyal na plano para sa pagpapalawak ng benepisyo, digital na serbisyo, at Universal Health Care.',
      },
      sections: [
        {
          heading: { en: 'Document Access', fil: 'Pag-access sa Dokumento' },
          items: [{ en: 'Read the full strategic plan PDF on philhealth.gov.ph.', fil: 'Basahin ang buong dokumento sa philhealth.gov.ph.' }],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/transparency/PhilHealthStratplan2021-23.pdf',
    },
  },
  {
    id: 'pub-annual',
    title: { en: 'Annual Report 2025 ("RISE 30")', fil: 'Annual Report 2025 ("RISE 30")' },
    subtitle: {
      en: 'Publication date: September 24, 2026',
      fil: 'Petsa ng paglalathala: Setyembre 24, 2026',
    },
    imageSrc: 'assets/images/pub-annual-report-2025.jpg',
    imageAlt: { en: 'PhilHealth Annual Report 2025 RISE 30 cover', fil: 'Pabalat ng PhilHealth Annual Report 2025 RISE 30' },
    imageWidth: 136,
    imageHeight: 179,
    officialUrl: 'https://www.philhealth.gov.ph/about_us/annual_report/AR2025_v1.pdf',
    quickView: {
      id: 'qv-pub-annual',
      title: { en: 'Annual Report 2025: RISE 30', fil: 'Annual Report 2025: RISE 30' },
      subtitle: {
        en: 'Tungo sa Mabilis, Patas, at Mapagkakatiwalaang Serbisyo | Published September 24, 2026',
        fil: 'Tungo sa Mabilis, Patas, at Mapagkakatiwalaang Serbisyo | Inilathala Setyembre 24, 2026',
      },
      summary: {
        en: 'Official 2025 annual financial statements, membership coverage milestones, and benefit payout summaries published on September 24, 2026.',
        fil: 'Opisyal na taunang ulat pinansyal para sa 2025 at kabuuang benepisyong naipamahagi na inilathala noong Setyembre 24, 2026.',
      },
      sections: [
        {
          heading: { en: 'Archives', fil: 'Mga Arkibo' },
          items: [
            { en: 'Direct PDF: philhealth.gov.ph/about_us/annual_report/AR2025_v1.pdf', fil: 'Direktang PDF: philhealth.gov.ph/about_us/annual_report/AR2025_v1.pdf' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/annual_report/AR2025_v1.pdf',
      officialLabel: { en: 'Open Annual Report 2025 (PDF)', fil: 'Buksan ang Annual Report 2025 (PDF)' },
    },
  },
];

export const governancePills: AboutPillItem[] = [
  {
    id: 'stats-charts',
    title: { en: 'Stats and Chart', fil: 'Mga Estadistika at Tsart' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/statsncharts/',
    quickView: {
      id: 'qv-stats',
      title: { en: 'PhilHealth Stats and Charts', fil: 'Mga Estadistika at Tsart ng PhilHealth' },
      summary: {
        en: 'Official quarterly and annual membership, collection, and benefit payout statistics published by PhilHealth.',
        fil: 'Opisyal na estadistika ng mga miyembro, koleksyon, at benepisyong naibayad ng PhilHealth.',
      },
      sections: [
        {
          heading: { en: 'Official Reports', fil: 'Opisyal na Ulat' },
          items: [{ en: '2026 1st Semester and archival statistical summaries are hosted on philhealth.gov.ph.', fil: 'Ang mga ulat sa 2026 at nakaraang taon ay nasa philhealth.gov.ph.' }],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/statsncharts/',
    },
  },
  {
    id: 'procurement',
    title: { en: 'Annual Procurement Plan', fil: 'Taunang Plano sa Pagbili (APP)' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/app/',
    quickView: {
      id: 'qv-app',
      title: { en: 'Annual Procurement Plan', fil: 'Taunang Plano sa Pagbili (APP)' },
      summary: {
        en: 'Publicly disclosed procurement schedules and bidding notices in compliance with government transparency rules.',
        fil: 'Bukás na talaan ng mga plano sa pagbili at bidding alinsunod sa batas ng transparensiya.',
      },
      sections: [
        {
          heading: { en: 'Public Disclosures', fil: 'Opisyal na Paglalathala' },
          items: [{ en: 'View current Annual Procurement Plan documents on philhealth.gov.ph/about_us/app/.', fil: 'Tingnan ang mga dokumento ng APP sa philhealth.gov.ph/about_us/app/.' }],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/app/',
    },
  },
  {
    id: 'privacy',
    title: { en: 'Privacy Notices', fil: 'Mga Abiso sa Pagkapribado' },
    officialUrl: 'https://www.philhealth.gov.ph/privacy/',
    quickView: {
      id: 'qv-privacy',
      title: { en: 'PhilHealth Data Privacy Notices', fil: 'Mga Abiso sa Pagkapribado ng Datos' },
      summary: {
        en: 'Information on how PhilHealth protects member health and personal records in compliance with the Data Privacy Act of 2012 (R.A. 10173).',
        fil: 'Gabay kung paano pinangangalagaan ng PhilHealth ang personal at medikal na impormasyon ng mga miyembro alinsunod sa Data Privacy Act (R.A. 10173).',
      },
      sections: [
        {
          heading: { en: 'Member Rights', fil: 'Karapatan ng Miyembro' },
          items: [{ en: 'Review data protection policies and Data Protection Officer contact details on philhealth.gov.ph/privacy/.', fil: 'Basahin ang patakaran sa proteksyon ng datos sa philhealth.gov.ph/privacy/.' }],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/privacy/',
    },
  },
];

export const enablingLaws: EnablingLawItem[] = [
  {
    id: 'ra-7875',
    title: { en: 'R.A. 7875 and IRR', fil: 'R.A. 7875 at IRR' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/ra7875.pdf',
    quickView: {
      id: 'qv-ra-7875',
      title: { en: 'Republic Act No. 7875 and IRR', fil: 'Republic Act No. 7875 at IRR' },
      summary: {
        en: 'National Health Insurance Act of 1995, which created PhilHealth and established the National Health Insurance Program.',
        fil: 'National Health Insurance Act of 1995 na nagtatag sa PhilHealth at sa National Health Insurance Program.',
      },
      sections: [{ heading: { en: 'Official Reference', fil: 'Opisyal na Sanggunian' }, items: [{ en: 'Full text and Implementing Rules available on philhealth.gov.ph.', fil: 'Ang buong teksto ay makikita sa philhealth.gov.ph.' }] }],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/ra7875.pdf',
    },
  },
  {
    id: 'ra-9241',
    title: { en: 'R.A. 9241 and IRR', fil: 'R.A. 9241 at IRR' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/ra9241.pdf',
    quickView: {
      id: 'qv-ra-9241',
      title: { en: 'Republic Act No. 9241 and IRR', fil: 'Republic Act No. 9241 at IRR' },
      summary: {
        en: 'Amendments to R.A. 7875 strengthening benefit delivery and expanding coverage for indigent and informal sector families.',
        fil: 'Mga susog sa R.A. 7875 na nagpatibay sa pagbibigay ng benepisyo at sakop sa mga pamilyang nangangailangan.',
      },
      sections: [{ heading: { en: 'Official Reference', fil: 'Opisyal na Sanggunian' }, items: [{ en: 'Full text and Implementing Rules available on philhealth.gov.ph.', fil: 'Ang buong teksto ay makikita sa philhealth.gov.ph.' }] }],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/ra9241.pdf',
    },
  },
  {
    id: 'ra-10606',
    title: { en: 'R.A. 10606', fil: 'R.A. 10606' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/ra10606.pdf',
    quickView: {
      id: 'qv-ra-10606',
      title: { en: 'Republic Act No. 10606 (National Health Insurance Act of 2013)', fil: 'Republic Act No. 10606 (National Health Insurance Act of 2013)' },
      summary: {
        en: 'Strengthened mandatory health insurance coverage and national government premium subsidies for indigent families.',
        fil: 'Nagpatibay ng sapilitang sakop ng segurong pangkalusugan at subsidiya ng gobyerno para sa mahihirap na pamilya.',
      },
      sections: [{ heading: { en: 'Official Reference', fil: 'Opisyal na Sanggunian' }, items: [{ en: 'Full text available on philhealth.gov.ph.', fil: 'Ang buong teksto ay makikita sa philhealth.gov.ph.' }] }],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/ra10606.pdf',
    },
  },
  {
    id: 'revised-irr-2013',
    title: {
      en: 'Revised IRR of the National Health Insurance Act of 2013 (R.A. 7875 as amended by R.A. 9241 and 10606)',
      fil: 'Binagong IRR ng National Health Insurance Act of 2013 (R.A. 7875 na sinusugan ng R.A. 9241 at 10606)',
    },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/IRR_NHIAct_2013.pdf',
    quickView: {
      id: 'qv-revised-irr',
      title: { en: 'Revised IRR of the National Health Insurance Act of 2013', fil: 'Binagong IRR ng National Health Insurance Act of 2013' },
      summary: {
        en: 'Consolidated implementing rules governing member eligibility, contribution schedules, and health care provider accreditation prior to UHC.',
        fil: 'Pinagsamang mga alituntunin sa pagiging miyembro, hulog, at akreditasyon ng ospital bago ang UHC.',
      },
      sections: [{ heading: { en: 'Official Reference', fil: 'Opisyal na Sanggunian' }, items: [{ en: 'Download the official PDF on philhealth.gov.ph.', fil: 'I-download ang opisyal na PDF sa philhealth.gov.ph.' }] }],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/IRR_NHIAct_2013.pdf',
    },
  },
  {
    id: 'ra-11223',
    title: { en: 'R.A. 11223 (Universal Health Care Act)', fil: 'R.A. 11223 (Universal Health Care Act)' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/RA11223_UHC.pdf',
    quickView: {
      id: 'qv-ra-11223',
      title: { en: 'Republic Act No. 11223 (Universal Health Care Act)', fil: 'Republic Act No. 11223 (Universal Health Care Act)' },
      summary: {
        en: 'Automatically enrolls every Filipino citizen into the National Health Insurance Program and guarantees equitable access to quality health care.',
        fil: 'Awtomatikong isinasama ang bawat mamamayang Pilipino sa National Health Insurance Program para sa pantay na serbisyong pangkalusugan.',
      },
      sections: [{ heading: { en: 'Key Guarantee', fil: 'Pangunahing Garantiya' }, items: [{ en: 'Immediate eligibility to PhilHealth benefits for all Filipinos.', fil: 'Agarang karapatan sa benepisyo ng PhilHealth para sa lahat ng Pilipino.' }] }],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/RA11223_UHC.pdf',
    },
  },
  {
    id: 'uhc-irr',
    title: { en: 'UHC-IRR', fil: 'UHC-IRR' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/UHC-IRR_Signed.pdf',
    quickView: {
      id: 'qv-uhc-irr',
      title: { en: 'Implementing Rules and Regulations of the Universal Health Care Act', fil: 'IRR ng Universal Health Care Act' },
      summary: {
        en: 'Operationalizes Direct and Indirect Contributor classifications, Primary Care Provider Networks, and population-based health services.',
        fil: 'Nagpapatupad ng mga kategoryang Direct at Indirect Contributor at Primary Care Provider Networks.',
      },
      sections: [{ heading: { en: 'Official Reference', fil: 'Opisyal na Sanggunian' }, items: [{ en: 'View the full UHC-IRR on philhealth.gov.ph.', fil: 'Tingnan ang buong UHC-IRR sa philhealth.gov.ph.' }] }],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/UHC-IRR_Signed.pdf',
    },
  },
  {
    id: 'ra-11228',
    title: { en: 'IRR of R.A. 11228', fil: 'IRR ng R.A. 11228' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/IRR_RA11228.pdf',
    quickView: {
      id: 'qv-ra-11228',
      title: { en: 'IRR of Republic Act No. 11228 (Mandatory PhilHealth Coverage for All PWDs)', fil: 'IRR ng R.A. 11228 (Sapilitang Sakop para sa Lahat ng PWD)' },
      summary: {
        en: 'Provides mandatory PhilHealth coverage for all Persons with Disability (PWDs) funded by the national government.',
        fil: 'Nagbibigay ng awtomatikong sakop ng PhilHealth para sa lahat ng Persons with Disability (PWD) na pinopondohan ng pamahalaan.',
      },
      sections: [{ heading: { en: 'Official Reference', fil: 'Opisyal na Sanggunian' }, items: [{ en: 'Read the full IRR on philhealth.gov.ph.', fil: 'Basahin ang buong IRR sa philhealth.gov.ph.' }] }],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/IRR_RA11228.pdf',
    },
  },
  {
    id: 'proac',
    title: {
      en: 'PhilHealth Rules On Administrative Cases (PROAC) Involving Health Care Providers, Members And PhilHealth Employees',
      fil: 'PhilHealth Rules On Administrative Cases (PROAC) para sa mga Ospital, Miyembro, at Empleyado',
    },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/AnnexA_PBRNo2571-PROAC.pdf',
    quickView: {
      id: 'qv-proac',
      title: { en: 'PhilHealth Rules On Administrative Cases (PROAC)', fil: 'PhilHealth Rules On Administrative Cases (PROAC)' },
      summary: {
        en: 'Establishes due process and administrative adjudication procedures protecting program integrity and member rights.',
        fil: 'Nagtatakda ng tamang proseso sa mga kasong administratibo upang maprotektahan ang pondo at karapatan ng mga miyembro.',
      },
      sections: [{ heading: { en: 'Official Reference', fil: 'Opisyal na Sanggunian' }, items: [{ en: 'View full PROAC rules on philhealth.gov.ph.', fil: 'Tingnan ang buong alituntunin ng PROAC sa philhealth.gov.ph.' }] }],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/AnnexA_PBRNo2571-PROAC.pdf',
    },
  },
  {
    id: 'omnibus-2026',
    title: {
      en: 'The 2026 Omnibus Implementing Rules and Regulations of R.A. No. 7875, as amended by R.A. No. 9241, R.A. No. 10606, and R.A. No. 11223',
      fil: 'Ang 2026 Omnibus IRR ng R.A. No. 7875, na sinusugan ng R.A. 9241, 10606, at 11223',
    },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/2026-Omnibus-IRR.pdf',
    quickView: {
      id: 'qv-omnibus-2026',
      title: { en: 'The 2026 Omnibus Implementing Rules and Regulations', fil: 'Ang 2026 Omnibus Implementing Rules and Regulations' },
      summary: {
        en: 'Updated consolidated implementing rules harmonizing National Health Insurance laws and Universal Health Care mandates.',
        fil: 'Pinakabagong pinagsamang alituntunin na nag-uugnay sa lahat ng batas sa National Health Insurance at Universal Health Care.',
      },
      sections: [{ heading: { en: 'Official Reference', fil: 'Opisyal na Sanggunian' }, items: [{ en: 'Access the 2026 Omnibus IRR PDF on philhealth.gov.ph.', fil: 'Basahin ang 2026 Omnibus IRR PDF sa philhealth.gov.ph.' }] }],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/2026-Omnibus-IRR.pdf',
    },
  },
];
