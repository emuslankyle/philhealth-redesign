import type { CarouselSlide, HomeInfoCard, HomeShortcutPill, LocalizedText, QuickViewContent } from './types';

export const homeHero = {
  title: {
    en: 'PhilHealth YAKAP: Accessible Primary Health Care for Every Filipino',
    fil: 'PhilHealth YAKAP: Abot-Kayang Pangunahing Pangangalagang Pangkalusugan',
  },
  subtitle: {
    en: 'Yaman ng Kalusugan Program (YAKAP) connects PhilHealth members, Senior Citizens, and families to free preventive check-ups, essential laboratory tests, and primary care medicines at accredited clinics.',
    fil: 'Iniuugnay ng Yaman ng Kalusugan Program (YAKAP) ang mga miyembro ng PhilHealth, Senior Citizens, at pamilya sa libreng check-up, mahahalagang laboratory test, at pangunahing gamot sa mga akreditadong klinika.',
  },
  primaryCta: {
    en: 'View YAKAP Benefits',
    fil: 'Tingnan ang Benepisyo ng YAKAP',
  },
  secondaryCta: {
    en: 'Senior Citizen 60+ Guide',
    fil: 'Gabay para sa Senior Citizen 60+',
  },
  quickView: {
    id: 'yakap-hero-qv',
    title: {
      en: 'Yaman ng Kalusugan Program (YAKAP)',
      fil: 'Yaman ng Kalusugan Program (YAKAP)',
    },
    subtitle: {
      en: 'Primary Care Benefit Package for Registered Members',
      fil: 'Pakete ng Pangunahing Pangangalaga para sa Rehistradong Miyembro',
    },
    summary: {
      en: 'YAKAP is PhilHealth’s expanded primary care benefit ensuring members and their dependents receive early detection, outpatient consultations, and essential medicines before illnesses worsen.',
      fil: 'Ang YAKAP ay ang pinalawak na pakete ng pangunahing pangangalaga ng PhilHealth upang makatanggap ng maagang pagsusuri, konsultasyon, at mahahalagang gamot ang mga miyembro bago lumala ang sakit.',
    },
    sections: [
      {
        heading: { en: 'What YAKAP Covers', fil: 'Mga Sakop ng YAKAP' },
        items: [
          {
            en: 'Preventive health consultations and annual physical screening at your chosen accredited YAKAP clinic.',
            fil: 'Libreng konsultasyon at taunang pagsusuri sa napiling akreditadong klinika ng YAKAP.',
          },
          {
            en: 'Essential laboratory and diagnostic tests as recommended by your primary care physician.',
            fil: 'Mahahalagang laboratory at diagnostic test ayon sa rekomendasyon ng iyong doktor.',
          },
          {
            en: 'Access to covered primary care medicines for common chronic conditions such as hypertension and diabetes.',
            fil: 'Suporta sa mga pangunahing gamot para sa karaniwang kondisyon tulad ng altapresyon at diabetes.',
          },
        ],
      },
      {
        heading: { en: 'How to Register', fil: 'Paano Magparehistro' },
        items: [
          {
            en: 'Prepare your PhilHealth Identification Number (PIN) or Senior Citizen OSCA ID.',
            fil: 'Ihanda ang iyong PhilHealth Identification Number (PIN) o Senior Citizen OSCA ID.',
          },
          {
            en: 'Select an accredited YAKAP facility through the Member Portal or submit the YAKAP Selection Form at the clinic.',
            fil: 'Pumili ng akreditadong pasilidad ng YAKAP sa Member Portal o magsumite ng YAKAP Selection Form sa klinika.',
          },
        ],
      },
    ],
    officialUrl: 'https://www.philhealth.gov.ph/benefits/',
    officialLabel: { en: 'View Official Benefits on philhealth.gov.ph', fil: 'Tingnan sa philhealth.gov.ph' },
  } satisfies QuickViewContent,
};

export interface WizardOption {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
}

export interface WizardRecommendation {
  title: LocalizedText;
  steps: LocalizedText[];
  primaryActionLabel: LocalizedText;
  primaryRoute: string;
  secondaryActionLabel?: LocalizedText;
  secondaryRoute?: string;
}

export const wizardCopy = {
  heading: { en: 'Where should I start?', fil: 'Saan ako dapat magsimula?' },
  subheading: {
    en: 'Answer two quick questions and we will point you to the exact page or steps you need.',
    fil: 'Sagutin ang dalawang simpleng tanong at ituturo namin ang eksaktong pahina o hakbang na kailangan mo.',
  },
  step1Title: { en: 'Step 1 of 2: Who are you checking for?', fil: 'Hakbang 1 ng 2: Para kanino ka naghahanap?' },
  step2Title: { en: 'Step 2 of 2: What do you want to do today?', fil: 'Hakbang 2 ng 2: Ano ang gusto mong gawin ngayon?' },
  resultTitle: { en: 'Your Recommended Steps', fil: 'Mga Inirerekomendang Hakbang' },
  backButton: { en: 'Back', fil: 'Bumalik' },
  resetButton: { en: 'Start Over', fil: 'Ulitin Mula Umpisa' },
};

export const wizardPersonas: WizardOption[] = [
  {
    id: 'senior',
    label: { en: 'Senior Citizen (60 years old and above)', fil: 'Senior Citizen (60 taong gulang pataas)' },
    description: {
      en: 'Automatic lifetime coverage under R.A. 10645 with OSCA ID.',
      fil: 'Awtomatikong sakop habambuhay sa ilalim ng R.A. 10645 gamit ang OSCA ID.',
    },
  },
  {
    id: 'contributor',
    label: { en: 'Employed or Self-Earning Member', fil: 'Nagtatrabaho o Self-Earning na Miyembro' },
    description: {
      en: 'Check contributions, inpatient benefits, or pay premiums.',
      fil: 'Tingnan ang hulog, benepisyo sa ospital, o magbayad ng kontribusyon.',
    },
  },
  {
    id: 'caregiver',
    label: { en: 'Family Caregiver Assisting a Patient', fil: 'Tagapag-alaga ng Pamilya na Tumutulong sa Pasyente' },
    description: {
      en: 'Prepare hospital claim forms (CF-1, CF-2) and verify eligibility.',
      fil: 'Ihanda ang mga pormularyo sa ospital (CF-1, CF-2) at tiyakin ang benepisyo.',
    },
  },
  {
    id: 'ofw',
    label: { en: 'Overseas Filipino Worker (OFW)', fil: 'Overseas Filipino Worker (OFW)' },
    description: {
      en: 'Remit contributions abroad and manage family dependents.',
      fil: 'Magbayad ng hulog mula sa abroad at pamahalaan ang mga dependent.',
    },
  },
];

export const wizardGoals: WizardOption[] = [
  {
    id: 'benefits',
    label: { en: 'Check Hospital, Outpatient, or YAKAP Benefits', fil: 'Alamin ang Benepisyo sa Ospital, Outpatient, o YAKAP' },
    description: {
      en: 'See what medical bills and packages PhilHealth covers.',
      fil: 'Alamin kung aling gastusin sa ospital at check-up ang sakop.',
    },
  },
  {
    id: 'record',
    label: { en: 'Register, Update Record, or Check OSCA / PBEF', fil: 'Magparehistro, Mag-update ng Record, o Tingnan ang OSCA / PBEF' },
    description: {
      en: 'Verify your PhilHealth ID (PIN) and membership category.',
      fil: 'Tiyakin ang iyong PhilHealth ID (PIN) at kategorya ng pagiging miyembro.',
    },
  },
  {
    id: 'pay',
    label: { en: 'Pay Contributions at an Accredited Bank', fil: 'Magbayad ng Kontribusyon sa Akreditadong Bangko' },
    description: {
      en: 'Find official local or overseas partner banks with logos.',
      fil: 'Hanapin ang opisyal na lokal o overseas na katuwang na bangko.',
    },
  },
  {
    id: 'forms',
    label: { en: 'Download Official Forms (PMRF, CF-1, CF-2)', fil: 'Kumuha ng Opisyal na Pormularyo (PMRF, CF-1, CF-2)' },
    description: {
      en: 'Preview what each form is for before downloading the PDF.',
      fil: 'Basahin muna ang gamit ng bawat pormularyo bago i-download ang PDF.',
    },
  },
];

export function getWizardRecommendation(personaId: string, goalId: string): WizardRecommendation {
  if (personaId === 'senior' && goalId === 'record') {
    return {
      title: {
        en: 'Senior Citizen 60+ Registration & Hospital Verification (OSCA / PBEF)',
        fil: 'Pagpaparehistro at Beripikasyon ng Senior Citizen 60+ (OSCA / PBEF)',
      },
      steps: [
        {
          en: '1. Bring your OSCA Senior Citizen ID or any valid government ID showing you are 60 years old or above.',
          fil: '1. Dalhin ang iyong OSCA Senior Citizen ID o anumang valid government ID na nagpapakita na ikaw ay 60 taong gulang pataas.',
        },
        {
          en: '2. If admitted to an accredited hospital, go to the PhilHealth Billing/PBEF desk and present your OSCA ID and MDR (if available) to get a PhilHealth Benefit Eligibility Form (PBEF).',
          fil: '2. Kung maospital sa akreditadong pasilidad, magtungo sa PhilHealth Billing/PBEF desk at ipakita ang iyong OSCA ID at MDR (kung mayroon) para makakuha ng PhilHealth Benefit Eligibility Form (PBEF).',
        },
        {
          en: '3. For record enrollment, submit a PMRF with your OSCA ID to your nearest Local Health Insurance Office or OSCA.',
          fil: '3. Para sa pagpapatala ng record, magsumite ng PMRF kasama ang OSCA ID sa pinakamalapit na opisina ng PhilHealth o OSCA.',
        },
      ],
      primaryActionLabel: { en: 'Open Senior Citizens Guide', fil: 'Buksan ang Gabay sa Senior Citizen' },
      primaryRoute: '/members',
      secondaryActionLabel: { en: 'Preview PMRF Form', fil: 'Tingnan ang PMRF Form' },
      secondaryRoute: '/downloads',
    };
  }

  if (goalId === 'pay') {
    return {
      title: {
        en: personaId === 'ofw' ? 'Overseas Bank Payment Channels' : 'Local Accredited Bank Payment Channels',
        fil: personaId === 'ofw' ? 'Mga Katuwang na Bangko para sa OFW' : 'Mga Lokal na Akreditadong Bangko sa Pagbabayad',
      },
      steps: [
        {
          en: '1. Prepare your 12-digit PhilHealth Identification Number (PIN) and Statement of Premium Account (SPA) if generated.',
          fil: '1. Ihanda ang iyong 12-digit PhilHealth Identification Number (PIN) at Statement of Premium Account (SPA) kung mayroon.',
        },
        {
          en: '2. Choose a recognizable partner bank logo on our Collecting Partners page to view exact payment steps.',
          fil: '2. Piliin ang logo ng katuwang na bangko sa pahina ng Collecting Partners para makita ang eksaktong hakbang sa pagbabayad.',
        },
        {
          en: '3. Keep your machine-validated deposit slip or electronic receipt for your records.',
          fil: '3. Itabi ang iyong opisyal na resibo o validated deposit slip bilang katibayan ng pagbabayad.',
        },
      ],
      primaryActionLabel: { en: 'View Bank Logos & Steps', fil: 'Tingnan ang Mga Bangko at Hakbang' },
      primaryRoute: '/partners/collecting',
      secondaryActionLabel: { en: 'Open SPA Generator Guide', fil: 'Buksan ang Gabay sa SPA Generator' },
      secondaryRoute: '/online-services',
    };
  }

  if (goalId === 'forms') {
    return {
      title: {
        en: 'Official PhilHealth Forms with Plain-Language Previews',
        fil: 'Mga Opisyal na Pormularyo ng PhilHealth na may Gabay',
      },
      steps: [
        {
          en: '1. Open the Downloads page and click "Quick View" on any form (PMRF, CF-1, CF-2, ER1, ER2, or YAKAP Selection Form) before downloading.',
          fil: '1. Buksan ang pahina ng Mga Dokumento at pindutin ang "Tingnan ang Detalye" sa anumang form (PMRF, CF-1, CF-2, ER1, ER2, o YAKAP) bago mag-download.',
        },
        {
          en: '2. Check the required IDs and signatures listed in the Quick View box so your submission is accepted on the first try.',
          fil: '2. Suriin ang mga kailangang ID at pirma sa gabay upang tanggapin agad ang iyong dokumento.',
        },
      ],
      primaryActionLabel: { en: 'Go to Official Downloads', fil: 'Pumunta sa Mga Dokumento' },
      primaryRoute: '/downloads',
    };
  }

  if (goalId === 'record') {
    return {
      title: {
        en: 'Check Your Membership Category & Online Member Portal',
        fil: 'Suriin ang Iyong Kategorya at Online Member Portal',
      },
      steps: [
        {
          en: '1. Use the Member Portal under Online Services to verify your PIN, contribution history, and declared dependents.',
          fil: '1. Gamitin ang Member Portal sa Serbisyong Online upang suriin ang iyong PIN, talaan ng hulog, at mga dependent.',
        },
        {
          en: '2. Check your member category details on the Members page to see required supporting documents.',
          fil: '2. Tingnan ang detalye ng iyong kategorya sa pahina ng Mga Miyembro para sa mga kailangang dokumento.',
        },
      ],
      primaryActionLabel: { en: 'Open Online Services', fil: 'Buksan ang Serbisyong Online' },
      primaryRoute: '/online-services',
      secondaryActionLabel: { en: 'View Member Categories', fil: 'Tingnan ang Mga Miyembro' },
      secondaryRoute: '/members',
    };
  }

  return {
    title: {
      en: personaId === 'senior' ? 'Senior Citizen & Hospital Benefit Coverage' : 'PhilHealth Benefit Packages & YAKAP Care',
      fil: personaId === 'senior' ? 'Benepisyo ng Senior Citizen at Ospital' : 'Mga Pakete ng Benepisyo at YAKAP',
    },
    steps: [
      {
        en: '1. Open the Benefits page to preview all 6 official benefit packages in place using Quick View.',
        fil: '1. Buksan ang pahina ng Mga Benepisyo upang mabasa ang 6 na opisyal na pakete gamit ang Tingnan ang Detalye.',
      },
      {
        en: '2. For hospital confinement, inform the hospital PhilHealth desk upon admission so they can verify your PBEF and deduct benefits from your bill.',
        fil: '2. Kapag naospital, ipaalam agad sa PhilHealth desk ng ospital upang maverify ang iyong PBEF at maibawas ang benepisyo sa iyong bill.',
      },
    ],
    primaryActionLabel: { en: 'Explore All 6 Benefit Packages', fil: 'Tingnan ang 6 na Pakete ng Benepisyo' },
    primaryRoute: '/benefits',
    secondaryActionLabel: { en: 'Read Senior Citizen Guide', fil: 'Basahin ang Gabay sa Senior Citizen' },
    secondaryRoute: '/members',
  };
}

export const carouselSlides: CarouselSlide[] = [
  {
    id: 'slide-senior',
    badge: { en: 'Senior Citizens 60+', fil: 'Senior Citizens 60+' },
    title: {
      en: 'Automatic Lifetime Coverage Under Republic Act 10645',
      fil: 'Awtomatikong Sakop Habambuhay sa Ilalim ng R.A. 10645',
    },
    summary: {
      en: 'All Filipino citizens aged 60 years old and above are covered by PhilHealth without paying monthly contributions. Present your OSCA ID at any accredited hospital.',
      fil: 'Ang lahat ng mamamayang Pilipino na 60 taong gulang pataas ay sakop ng PhilHealth nang walang buwanang hulog. Ipakita lamang ang OSCA ID sa akreditadong ospital.',
    },
    actionLabel: { en: 'View Senior Guide', fil: 'Tingnan ang Gabay sa Senior' },
    routeTo: '/members',
  },
  {
    id: 'slide-yakap',
    badge: { en: 'Primary Care', fil: 'Pangunahing Pangangalaga' },
    title: {
      en: 'Free Preventive Check-ups & Essential Labs with PhilHealth YAKAP',
      fil: 'Libreng Check-up at Laboratory Tests sa PhilHealth YAKAP',
    },
    summary: {
      en: 'Register with an accredited YAKAP clinic near you for routine consultations, screening tests, and primary care medicine support.',
      fil: 'Magparehistro sa akreditadong klinika ng YAKAP malapit sa inyo para sa regular na konsultasyon, laboratory test, at tulong sa gamot.',
    },
    actionLabel: { en: 'Explore Benefits', fil: 'Tingnan ang Mga Benepisyo' },
    routeTo: '/benefits',
  },
  {
    id: 'slide-zbenefits',
    badge: { en: 'Catastrophic Care', fil: 'Malulubhang Karamdaman' },
    title: {
      en: 'Z Benefits Packages for Serious & Long-Term Conditions',
      fil: 'Z Benefits Packages para sa Malulubha at Matagalang Sakit',
    },
    summary: {
      en: 'Financial protection for catastrophic illnesses such as kidney transplantation, breast cancer, heart valve repair, and peritoneal dialysis at contracted hospitals.',
      fil: 'Pinansyal na tulong para sa malulubhang karamdaman tulad ng kidney transplant, breast cancer, heart valve repair, at peritoneal dialysis sa mga akreditadong ospital.',
    },
    actionLabel: { en: 'See Z Benefits', fil: 'Tingnan ang Z Benefits' },
    routeTo: '/benefits',
  },
  {
    id: 'slide-hotline',
    badge: { en: '24/7 Support', fil: '24/7 Tulong' },
    title: {
      en: 'Need Help Without Visiting a Branch? Call (02) 866-225-88',
      fil: 'Kailangan ng Tulong Nang Hindi Lumalabas? Tumawag sa (02) 866-225-88',
    },
    summary: {
      en: 'PhilHealth Action Center agents are available 24/7 including weekends and holidays, with Smart and Globe mobile call/text support.',
      fil: 'Handang tumulong ang PhilHealth Action Center 24/7 pati tuwing Sabado, Linggo, at holiday, kasama ang Smart at Globe mobile call/text.',
    },
    actionLabel: { en: 'Open Contact Details', fil: 'Tingnan ang Mga Numero' },
    routeTo: '/about',
  },
];

export const homeInfoCards: HomeInfoCard[] = [
  {
    id: 'info-senior-steps',
    title: {
      en: 'Senior Citizen Hospital Admission Checklist (OSCA & PBEF)',
      fil: 'Checklist sa Pagpapaospital ng Senior Citizen (OSCA at PBEF)',
    },
    summary: {
      en: 'Know exactly what IDs and documents to hand the hospital billing counter so your PhilHealth deduction and No Balance Billing rights are applied immediately.',
      fil: 'Alamin ang eksaktong ID at dokumentong ibibigay sa billing counter ng ospital upang maibawas agad ang benepisyo at magamit ang No Balance Billing.',
    },
    actionLabel: { en: 'Read Senior Checklist', fil: 'Basahin ang Checklist' },
    quickView: {
      id: 'qv-senior-checklist',
      title: { en: 'Senior Citizen Hospital Admission Checklist', fil: 'Checklist sa Pagpapaospital ng Senior Citizen' },
      summary: {
        en: 'Under Republic Act 10645, Filipino Senior Citizens aged 60+ are automatically covered by PhilHealth.',
        fil: 'Sa ilalim ng Republic Act 10645, ang mga Senior Citizen na 60+ ay awtomatikong miyembro ng PhilHealth.',
      },
      sections: [
        {
          heading: { en: 'Documents to Prepare', fil: 'Mga Dokumentong Ihahanda' },
          items: [
            { en: 'OSCA Senior Citizen ID (or any valid government ID showing date of birth).', fil: 'OSCA Senior Citizen ID (o anumang valid ID na may petsa ng kapanganakan).' },
            { en: 'PhilHealth Member Data Record (MDR) or PIN, if already issued.', fil: 'PhilHealth Member Data Record (MDR) o PIN, kung mayroon na.' },
            { en: 'Signed PhilHealth Claim Form 1 (CF-1) at the hospital billing desk.', fil: 'Pirmadong PhilHealth Claim Form 1 (CF-1) sa billing desk ng ospital.' },
          ],
        },
        {
          heading: { en: 'At the Hospital Desk', fil: 'Sa Desk ng Ospital' },
          items: [
            {
              en: 'Request the PhilHealth Benefit Eligibility Form (PBEF) before discharge.',
              fil: 'Humingi ng PhilHealth Benefit Eligibility Form (PBEF) bago ma-discharge.',
            },
            {
              en: 'If confined in a government hospital ward, ask about the No Balance Billing (NBB) policy for zero out-of-pocket hospital charges.',
              fil: 'Kung naka-admit sa ward ng pampublikong ospital, itanong ang No Balance Billing (NBB) upang walang dagdag na bayarin.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
      officialLabel: { en: 'View Members Guide on philhealth.gov.ph', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'info-accredited-check',
    title: {
      en: 'Before You Visit a Clinic or Hospital: Check Accreditation',
      fil: 'Bago Pumunta sa Klinika o Ospital: Tiyakin ang Akreditasyon',
    },
    summary: {
      en: 'PhilHealth benefits apply at accredited hospitals, infirmaries, birthing homes, and YAKAP primary care clinics nationwide. Verify facility accreditation before admission.',
      fil: 'Gumagana ang benepisyo ng PhilHealth sa mga akreditadong ospital, infirmary, birthing home, at YAKAP clinic sa buong bansa. Tiyakin muna ang akreditasyon bago magpa-admit.',
    },
    actionLabel: { en: 'See Verification Steps', fil: 'Tingnan ang Mga Hakbang' },
    quickView: {
      id: 'qv-accreditation',
      title: { en: 'How to Verify Accredited Health Facilities', fil: 'Paano Tiyakin ang Akreditadong Pasilidad' },
      summary: {
        en: 'Confirming a facility’s active PhilHealth accreditation ensures automatic case-rate deductions.',
        fil: 'Ang pagtiyak na akreditado ang ospital o klinika ay nagsisigurong maibabawas agad ang benepisyo.',
      },
      sections: [
        {
          heading: { en: 'Ways to Verify', fil: 'Mga Paraan ng Pagtiyak' },
          items: [
            { en: 'Look for the official PhilHealth Accredited signage at the hospital admitting section.', fil: 'Hanapin ang opisyal na karatula ng PhilHealth Accredited sa admitting section.' },
            { en: 'Call the 24/7 PhilHealth Action Center at (02) 866-225-88 to confirm a hospital or YAKAP clinic.', fil: 'Tumawag sa 24/7 PhilHealth Action Center sa (02) 866-225-88 upang tiyakin ang ospital o klinika.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/providers/',
      officialLabel: { en: 'View Official Directory on philhealth.gov.ph', fil: 'Tingnan ang Direktoryo sa philhealth.gov.ph' },
    },
  },
];

export const homeShortcutPills: HomeShortcutPill[] = [
  {
    id: 'pill-nhdr',
    title: { en: 'NHDR', fil: 'NHDR' },
    subtitle: { en: 'National Health Data Repository', fil: 'National Health Data Repository' },
    quickView: {
      id: 'qv-nhdr',
      title: { en: 'National Health Data Repository (NHDR)', fil: 'National Health Data Repository (NHDR)' },
      summary: {
        en: 'The NHDR serves as the unified national health data repository supporting Universal Health Care (R.A. 11223) standards and interoperability across health providers.',
        fil: 'Ang NHDR ang pambansang imbakan ng datos pangkalusugan na sumusuporta sa pamantayan ng Universal Health Care (R.A. 11223).',
      },
      sections: [
        {
          heading: { en: 'Who Uses NHDR', fil: 'Sino ang Gumagamit ng NHDR' },
          items: [
            { en: 'Accredited hospitals, clinics, and health information systems submitting standardized claims and clinical records.', fil: 'Mga akreditadong ospital, klinika, at sistema ng datos na nagsusumite ng claims at clinical records.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/',
      officialLabel: { en: 'Visit philhealth.gov.ph', fil: 'Bisitahin ang philhealth.gov.ph' },
    },
  },
  {
    id: 'pill-eodb',
    title: { en: 'PhilHealth Steps', fil: 'PhilHealth Steps' },
    subtitle: { en: 'Ease of Doing Business', fil: 'Ease of Doing Business' },
    quickView: {
      id: 'qv-eodb',
      title: { en: 'PhilHealth Steps: Ease of Doing Business (Citizen’s Charter)', fil: 'PhilHealth Steps: Ease of Doing Business (Citizen’s Charter)' },
      summary: {
        en: 'In compliance with Republic Act 11032, PhilHealth publishes clear step-by-step service standards, processing times, and required documents for every member transaction.',
        fil: 'Alinsunod sa Republic Act 11032, inilalathala ng PhilHealth ang malinaw na hakbang, oras ng proseso, at dokumento para sa bawat transaksyon.',
      },
      sections: [
        {
          heading: { en: 'Key Member Transactions', fil: 'Mga Pangunahing Transaksyon' },
          items: [
            { en: 'Member registration and PIN issuance using PMRF.', fil: 'Pagpaparehistro at pagkuha ng PIN gamit ang PMRF.' },
            { en: 'Amendment of member data and dependent enrollment.', fil: 'Pagbabago ng impormasyon at pagdaragdag ng dependent.' },
            { en: 'Benefit availment verification and claims follow-up.', fil: 'Pagtiyak ng benepisyo at pagsubaybay sa claim.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/',
      officialLabel: { en: 'Read Citizen’s Charter on philhealth.gov.ph', fil: 'Basahin sa philhealth.gov.ph' },
    },
  },
  {
    id: 'pill-refunds',
    title: { en: 'Unclaimed Refunds?', fil: 'May Hindi Pa Nakukuhang Refund?' },
    subtitle: { en: 'Check the list now', fil: 'Tingnan ang listahan ngayon' },
    quickView: {
      id: 'qv-refunds',
      title: { en: 'Unclaimed Benefit Refunds & Direct Member Claims', fil: 'Hindi Pa Nakukuhang Benefit Refunds' },
      summary: {
        en: 'Members who paid out-of-pocket for eligible PhilHealth benefits or have uncollected refund checks can verify their status and claim directly through PhilHealth.',
        fil: 'Ang mga miyembrong nagbayad muna para sa sakop na benepisyo o may hindi pa nakukuhang tseke ng refund ay maaaring mag-verify at mag-claim sa PhilHealth.',
      },
      sections: [
        {
          heading: { en: 'How to Check & Claim', fil: 'Paano Suriin at Kunin' },
          items: [
            { en: 'Prepare your PIN, full name, and confinement dates.', fil: 'Ihanda ang iyong PIN, buong pangalan, at petsa ng pagkakaospital.' },
            { en: 'Call (02) 866-225-88 or visit the official Unclaimed Refunds advisory on philhealth.gov.ph.', fil: 'Tumawag sa (02) 866-225-88 o tingnan ang opisyal na listahan sa philhealth.gov.ph.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/',
      officialLabel: { en: 'Check Official Refunds Advisory', fil: 'Tingnan ang Opisyal na Listahan' },
    },
  },
];
