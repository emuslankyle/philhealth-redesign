import type { MemberCategory } from './types';

export const memberCategories: MemberCategory[] = [
  // Direct Contributors (5 cards matching MEMBERS.png)
  {
    id: 'gov-private',
    group: 'direct',
    title: {
      en: 'GOVERNMENT & PRIVATE EMPLOYEES',
      fil: 'MGA EMPLEYADO SA GOBYERNO AT PRIBADO',
    },
    summary: {
      en: 'Formally employed workers whose monthly premiums are shared equally with their employer and remitted via EPRS.',
      fil: 'Mga empleyadong may pormal na trabaho na kahati ang employer sa buwanang hulog sa pamamagitan ng EPRS.',
    },
    quickView: {
      id: 'qv-gov-private',
      title: { en: 'Government & Private Employees', fil: 'Mga Empleyado sa Gobyerno at Pribado' },
      summary: {
        en: 'Mandatory coverage for all government and private sector employees registered by their employers via ER1 and ER2.',
        fil: 'Sapilitang sakop para sa lahat ng empleyado ng gobyerno at pribadong sektor na inirerehistro gamit ang ER1 at ER2.',
      },
      sections: [
        {
          heading: { en: 'Key Requirements', fil: 'Mga Pangunahing Kailangan' },
          items: [
            { en: 'Accomplished PMRF submitted to your Human Resources office or PhilHealth.', fil: 'Sinagutang PMRF na isusumite sa inyong HR office o PhilHealth.' },
            { en: 'Verify monthly employer remittance through the Online Member Portal.', fil: 'Suriin ang buwanang hulog ng employer sa Online Member Portal.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },
  {
    id: 'self-earning',
    group: 'direct',
    title: {
      en: 'SELF-EARNING INDIVIDUALS OR PROFESSIONAL PRACTITIONERS',
      fil: 'SELF-EARNING INDIVIDUALS O PROPESYONAL',
    },
    summary: {
      en: 'Freelancers, business owners, licensed professionals, and informal workers paying premiums directly.',
      fil: 'Mga freelancer, negosyante, propesyonal, at sariling-sikap na nagbabayad ng sariling kontribusyon.',
    },
    quickView: {
      id: 'qv-self-earning',
      title: { en: 'Self-Earning Individuals or Professional Practitioners', fil: 'Self-Earning Individuals o Propesyonal' },
      summary: {
        en: 'Individuals earning income independently can enroll via PMRF and pay monthly, quarterly, or annually through accredited Collecting Partners.',
        fil: 'Maaaring magparehistro gamit ang PMRF at magbayad buwanan, quarterly, o taunan sa mga akreditadong Collecting Partners.',
      },
      sections: [
        {
          heading: { en: 'How to Enroll & Pay', fil: 'Paano Magparehistro at Magbayad' },
          items: [
            { en: 'Submit PMRF under the Informal Economy / Self-Earning category.', fil: 'Magsumite ng PMRF sa ilalim ng kategoryang Self-Earning.' },
            { en: 'Generate a Statement of Premium Account (SPA) and pay at LandBank, UnionBank, or other partner banks.', fil: 'Gumawa ng Statement of Premium Account (SPA) at magbayad sa LandBank, UnionBank, o iba pang partner bank.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },
  {
    id: 'lifetime',
    group: 'direct',
    title: {
      en: 'LIFETIME MEMBERS',
      fil: 'MGA LIFETIME MEMBER',
    },
    summary: {
      en: 'Retirees aged 60+ who have paid at least 120 monthly contributions and enjoy lifelong coverage without further premiums.',
      fil: 'Mga retiradong 60+ na nakapaghulog ng hindi bababa sa 120 buwan at may habambuhay na sakop nang walang dagdag na bayad.',
    },
    quickView: {
      id: 'qv-lifetime',
      title: { en: 'Lifetime Members', fil: 'Mga Lifetime Member' },
      summary: {
        en: 'Members who have reached retirement age (60+) and completed at least 120 monthly PhilHealth contributions.',
        fil: 'Mga miyembrong umabot sa edad ng pagreretiro (60+) at nakakumpleto ng 120 buwanang kontribusyon.',
      },
      sections: [
        {
          heading: { en: 'Qualification & Documents', fil: 'Kwalipikasyon at Dokumento' },
          items: [
            { en: 'At least 120 monthly contributions recorded in PhilHealth.', fil: 'Hindi bababa sa 120 buwanang hulog na nakatala sa PhilHealth.' },
            { en: 'Present valid government ID or SSS/GSIS retirement voucher and PMRF to update status to Lifetime Member.', fil: 'Ipakita ang valid ID o SSS/GSIS retirement voucher at PMRF upang mai-update bilang Lifetime Member.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },
  {
    id: 'kasambahay',
    group: 'direct',
    title: {
      en: 'KASAMBAHAY',
      fil: 'KASAMBAHAY',
    },
    summary: {
      en: 'Domestic workers covered under the Kasambahay Law (R.A. 10361) with employer-remitted premiums and NBB eligibility.',
      fil: 'Mga kasambahay na sakop ng Kasambahay Law (R.A. 10361) na may hulog mula sa amo at karapatan sa No Balance Billing.',
    },
    quickView: {
      id: 'qv-kasambahay',
      title: { en: 'Kasambahay (Domestic Workers)', fil: 'Kasambahay' },
      summary: {
        en: 'Under R.A. 10361, household employers must register their Kasambahay with PhilHealth and remit monthly contributions.',
        fil: 'Sa ilalim ng R.A. 10361, obligadong iparehistro ng amo ang kanilang kasambahay at ihulog ang buwanang kontribusyon.',
      },
      sections: [
        {
          heading: { en: 'Member Protections', fil: 'Mga Proteksyon ng Miyembro' },
          items: [
            { en: 'Eligible for Inpatient, Outpatient, YAKAP, and No Balance Billing in government hospital wards.', fil: 'May karapatan sa Inpatient, Outpatient, YAKAP, at No Balance Billing sa pampublikong ospital.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },
  {
    id: 'ofw',
    group: 'direct',
    title: {
      en: 'OVERSEAS FILIPINO WORKERS (OFWS)',
      fil: 'OVERSEAS FILIPINO WORKERS (OFWS)',
    },
    summary: {
      en: 'Land-based and sea-based Filipino workers abroad, including their declared dependents in the Philippines.',
      fil: 'Mga Pilipinong nagtatrabaho sa abroad (land-based at sea-based) kasama ang kanilang mga dependent sa Pilipinas.',
    },
    quickView: {
      id: 'qv-ofw',
      title: { en: 'Overseas Filipino Workers (OFWs)', fil: 'Overseas Filipino Workers (OFWs)' },
      summary: {
        en: 'Covers active land-based and sea-based OFWs along with eligible dependents residing in the Philippines.',
        fil: 'Sakop ang mga aktibong OFW sa lupa at dagat kasama ang mga kwalipikadong dependent sa Pilipinas.',
      },
      sections: [
        {
          heading: { en: 'Overseas Payment & Support', fil: 'Pagbabayad Mula sa Abroad' },
          items: [
            { en: 'Remit contributions through overseas collecting partners: Bank of Commerce, DBP, and Ventaja International Corporation.', fil: 'Magbayad gamit ang overseas partners: Bank of Commerce, DBP, at Ventaja International Corporation.' },
            { en: 'Declared spouse, children below 21, and senior parents can avail of benefits in the Philippines.', fil: 'Maaaring gumamit ng benepisyo sa Pilipinas ang asawa, anak na wala pang 21, at magulang na senior.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },

  // Indirect Contributors (6 cards matching MEMBERS.png, Senior Citizens highlighted)
  {
    id: 'indigents',
    group: 'indirect',
    title: {
      en: 'INDIGENTS',
      fil: 'MGA INDIGENT',
    },
    summary: {
      en: 'Economically disadvantaged families identified through DSWD Listahanan whose premiums are fully subsidized by the government.',
      fil: 'Mga pamilyang natukoy sa DSWD Listahanan na ganap na binabayaran ng pamahalaan ang kontribusyon.',
    },
    quickView: {
      id: 'qv-indigents',
      title: { en: 'Indigents (NHTS-PR)', fil: 'Mga Indigent (NHTS-PR)' },
      summary: {
        en: 'Families with no visible means of income or insufficient income identified by DSWD receive full national government premium subsidy.',
        fil: 'Mga pamilyang walang sapat na kita na kinilala ng DSWD ay may buong subsidiya mula sa pambansang pamahalaan.',
      },
      sections: [
        {
          heading: { en: 'Hospital Rights', fil: 'Karapatan sa Ospital' },
          items: [
            { en: 'Entitled to No Balance Billing (NBB) when admitted to ward accommodations in government hospitals.', fil: 'May karapatan sa No Balance Billing (NBB) sa ward ng mga pampublikong ospital.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },
  {
    id: '4ps',
    group: 'indirect',
    title: {
      en: 'BENEFICIARIES OF PANTAWID PAMILYANG PILIPINO PROGRAM (4PS)',
      fil: 'MGA BENEPISYARYO NG PANTAWID PAMILYANG PILIPINO PROGRAM (4PS)',
    },
    summary: {
      en: '4Ps household beneficiaries automatically covered by PhilHealth with zero premium payments required.',
      fil: 'Mga benepisyaryo ng 4Ps na awtomatikong sakop ng PhilHealth nang walang kailangang bayaran.',
    },
    quickView: {
      id: 'qv-4ps',
      title: { en: '4Ps Beneficiaries', fil: 'Mga Benepisyaryo ng 4Ps' },
      summary: {
        en: 'All active Pantawid Pamilyang Pilipino Program households are enrolled as Indirect Contributors with subsidized premiums.',
        fil: 'Lahat ng aktibong pamilya sa 4Ps ay awtomatikong nakatala bilang Indirect Contributor na may subsidiya.',
      },
      sections: [
        {
          heading: { en: 'Verification', fil: 'Beripikasyon' },
          items: [
            { en: 'Present your 4Ps ID or MDR at the hospital PhilHealth desk to generate your PBEF.', fil: 'Ipakita ang iyong 4Ps ID o MDR sa PhilHealth desk ng ospital para sa PBEF.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },
  {
    id: 'senior-citizens',
    group: 'indirect',
    title: {
      en: 'SENIOR CITIZENS',
      fil: 'MGA SENIOR CITIZEN (60+)',
    },
    summary: {
      en: 'Automatic lifetime PhilHealth coverage for all Filipinos aged 60+ under R.A. 10645 using your OSCA ID and hospital PBEF.',
      fil: 'Awtomatikong habambuhay na sakop para sa lahat ng Pilipinong 60+ sa ilalim ng R.A. 10645 gamit ang OSCA ID at PBEF.',
    },
    highlighted: true,
    highlightBadge: {
      en: 'Priority Senior Guide (R.A. 10645)',
      fil: 'Prayoridad na Gabay sa Senior (R.A. 10645)',
    },
    quickView: {
      id: 'qv-senior-citizens',
      title: { en: 'Senior Citizens (60 Years Old and Above)', fil: 'Mga Senior Citizen (60 Taong Gulang Pataas)' },
      subtitle: {
        en: 'Republic Act No. 10645 | OSCA ID & PBEF Guide',
        fil: 'Republic Act No. 10645 | Gabay sa OSCA ID at PBEF',
      },
      summary: {
        en: 'All Filipino Senior Citizens aged 60 years old and above are automatically covered by PhilHealth at no cost under R.A. 10645, even without prior contributions.',
        fil: 'Lahat ng Pilipinong Senior Citizen na 60 taong gulang pataas ay awtomatikong sakop ng PhilHealth nang libre sa ilalim ng R.A. 10645, kahit walang dating hulog.',
      },
      sections: [
        {
          heading: { en: 'Step-by-Step OSCA & Enrollment', fil: 'Mga Hakbang sa OSCA at Pagpaparehistro' },
          items: [
            { en: 'Step 1: Obtain your Senior Citizen ID from your city or municipal Office for Senior Citizens Affairs (OSCA).', fil: 'Hakbang 1: Kumuha ng Senior Citizen ID mula sa Office for Senior Citizens Affairs (OSCA) ng inyong lungsod o bayan.' },
            { en: 'Step 2: If you do not have a PhilHealth PIN yet, fill out a PMRF and submit it with a copy of your OSCA ID to OSCA or any PhilHealth office.', fil: 'Hakbang 2: Kung wala pang PhilHealth PIN, sagutan ang PMRF at isumite kasama ang kopya ng OSCA ID sa OSCA o opisina ng PhilHealth.' },
          ],
        },
        {
          heading: { en: 'When Admitted to a Hospital (PBEF)', fil: 'Kapag Naospital (PBEF)' },
          items: [
            { en: 'Present your OSCA ID (or any valid government ID showing birth date) at the hospital PhilHealth desk.', fil: 'Ipakita ang iyong OSCA ID (o valid government ID na may petsa ng kapanganakan) sa PhilHealth desk ng ospital.' },
            { en: 'The hospital verifies your record and prints the PhilHealth Benefit Eligibility Form (PBEF) to deduct case rates automatically.', fil: 'Susuriin ng ospital ang iyong record at magpi-print ng PhilHealth Benefit Eligibility Form (PBEF) para maibawas agad ang benepisyo.' },
            { en: 'In government hospital wards, Senior Citizens are entitled to No Balance Billing (NBB).', fil: 'Sa ward ng mga pampublikong ospital, may karapatan ang Senior Citizen sa No Balance Billing (NBB).' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },
  {
    id: 'pwds',
    group: 'indirect',
    title: {
      en: 'PERSONS WITH DISABILITY (PWDS)',
      fil: 'MGA PERSONS WITH DISABILITY (PWD)',
    },
    summary: {
      en: 'Mandatory PhilHealth coverage for all Persons with Disability under R.A. 11228 with government-subsidized premiums.',
      fil: 'Sapilitang sakop ng PhilHealth para sa lahat ng PWD sa ilalim ng R.A. 11228 na sagot ng pamahalaan.',
    },
    quickView: {
      id: 'qv-pwds',
      title: { en: 'Persons with Disability (PWDs)', fil: 'Mga Persons with Disability (PWD)' },
      summary: {
        en: 'Under R.A. 11228, all PWDs registered with their local PDAO or DOH registry are automatically covered by PhilHealth.',
        fil: 'Sa ilalim ng R.A. 11228, lahat ng PWD na rehistrado sa PDAO o DOH ay awtomatikong sakop ng PhilHealth.',
      },
      sections: [
        {
          heading: { en: 'How to Avail', fil: 'Paano Gamitin' },
          items: [
            { en: 'Present your valid PWD ID issued by your LGU/PDAO when registering or availing hospital benefits.', fil: 'Ipakita ang valid na PWD ID mula sa inyong LGU/PDAO kapag nagpaparehistro o gumagamit ng benepisyo.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },
  {
    id: 'solo-parent',
    group: 'indirect',
    title: {
      en: 'SOLO PARENT',
      fil: 'SOLO PARENT',
    },
    summary: {
      en: 'Qualified solo parents and their eligible children covered under the Expanded Solo Parents Welfare Act.',
      fil: 'Mga kwalipikadong solo parent at kanilang anak na sakop sa ilalim ng Expanded Solo Parents Welfare Act.',
    },
    quickView: {
      id: 'qv-solo-parent',
      title: { en: 'Solo Parents', fil: 'Mga Solo Parent' },
      summary: {
        en: 'Eligible solo parents meeting statutory criteria receive PhilHealth coverage alongside their declared dependent children.',
        fil: 'Ang mga kwalipikadong solo parent ay tumatanggap ng sakop ng PhilHealth kasama ang kanilang mga anak na dependent.',
      },
      sections: [
        {
          heading: { en: 'Required Document', fil: 'Kailangang Dokumento' },
          items: [
            { en: 'Valid Solo Parent Identification Card (SPIC) issued by your local Social Welfare and Development Office.', fil: 'Valid na Solo Parent ID (SPIC) mula sa inyong lokal na Social Welfare Office.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },
  {
    id: 'infants-children',
    group: 'indirect',
    title: {
      en: 'INFANTS & CHILDREN UNDER 21 YEARS OLD',
      fil: 'MGA SANGGOL AT BATANG WALA PANG 21 TAONG GULANG',
    },
    summary: {
      en: 'Newborns, infants, and unmarried unemployed children under 21 declared as legal dependents or covered under UHC.',
      fil: 'Mga bagong panganak, sanggol, at anak na wala pang 21 taong gulang na nakatalang dependent o sakop ng UHC.',
    },
    quickView: {
      id: 'qv-infants',
      title: { en: 'Infants & Children Under 21 Years Old', fil: 'Mga Sanggol at Batang Wala Pang 21 Taong Gulang' },
      summary: {
        en: 'Legitimate, legitimated, acknowledged, or legally adopted children under 21 years old qualify as dependents of PhilHealth members.',
        fil: 'Ang mga anak na wala pang 21 taong gulang, walang asawa, at walang trabaho ay sakop bilang dependent ng miyembro.',
      },
      sections: [
        {
          heading: { en: 'Enrollment Reminder', fil: 'Paalala sa Pagpapatala' },
          items: [
            { en: 'Update your Member Data Record (MDR) using a PMRF and attach the child’s PSA birth certificate.', fil: 'I-update ang iyong MDR gamit ang PMRF at ilakip ang PSA birth certificate ng bata.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
    },
  },
];
