import type {
  CarouselSlide,
  HomeInfoCard,
  HomeSealItem,
  HomeShortcutPill,
  LocalizedText,
  QuickViewContent,
} from './types';

export const homeHero = {
  title: {
    en: 'YAKAP: Yaman ng Kalusugan Program',
    fil: 'YAKAP: Yaman ng Kalusugan Program',
  },
  subtitle: {
    en: 'PhilHealth YAKAP is a government program designed to help Filipinos care for their health and prevent illness. Accredited YAKAP Clinics monitor members’ health so every Filipino can stay well, detect conditions early, and receive needed medicines before illnesses worsen or require hospitalization.',
    fil: 'Ang PhilHealth YAKAP ay programa ng gobyerno na naglalayong tulungan ang mga Pilipino na mapangalagaan ang kanilang kalusugan at maiwasan ang sakit. Babantayan ng mga YAKAP Clinics ang kalusugan ng mga miyembro para ang bawat Pilipino ay mapanatili ang mabuting kalusugan, maagang matukoy ang anumang karamdaman, at mabigyan ng kaukulang gamot para hindi na lumala ang sakit at maiwasan ang pagpapa-ospital.',
  },
  exploreCta: {
    en: 'Explore YAKAP',
    fil: 'Tuklasin ang YAKAP',
  },
  quickView: {
    id: 'yakap-hero-qv',
    title: {
      en: 'YAKAP: Yaman ng Kalusugan Program',
      fil: 'YAKAP: Yaman ng Kalusugan Program',
    },
    subtitle: {
      en: 'PhilHealth Circular No. 2025-0017 | Primary Care & Outpatient Medicines',
      fil: 'PhilHealth Circular No. 2025-0017 | Pangunahing Pangangalaga at Gamot',
    },
    summary: {
      en: 'PhilHealth YAKAP (formerly Konsulta) connects registered members and their qualified dependents across all ages to free primary care consultations, 13 essential laboratory tests, 6 cancer screenings, and up to ₱20,000/year in outpatient medicines (75 essential drug molecules under PhilHealth GAMOT).',
      fil: 'Ang PhilHealth YAKAP (dating Konsulta) ay nagbibigay sa mga rehistradong miyembro at dependent ng libreng konsultasyon, 13 laboratory test, 6 cancer screening, at hanggang ₱20,000/taon halaga ng gamot (75 gamot sa ilalim ng PhilHealth GAMOT).',
    },
    sections: [
      {
        heading: { en: 'What YAKAP Covers', fil: 'Mga Sakop ng YAKAP' },
        items: [
          {
            en: 'Free primary care consultations and First Patient Encounter (FPE) health profiling at accredited YAKAP Clinics.',
            fil: 'Libreng konsultasyon at First Patient Encounter (FPE) sa napiling akreditadong YAKAP Clinic.',
          },
          {
            en: '13 essential laboratory and diagnostic tests (such as CBC, urinalysis, fasting blood sugar, lipid profile, ECG, and chest X-ray) and 6 cancer screening tests.',
            fil: '13 mahahalagang laboratory test (tulad ng CBC, urinalysis, blood sugar, lipid profile, ECG, at chest X-ray) at 6 cancer screening test.',
          },
          {
            en: 'Up to ₱20,000/year worth of outpatient medicines across 75 essential drug molecules via partner GAMOT pharmacies.',
            fil: 'Hanggang ₱20,000 bawat taon na outpatient medicines mula sa 75 mahahalagang gamot sa mga partner na botikang GAMOT.',
          },
        ],
      },
      {
        heading: { en: 'How to Register', fil: 'Paano Magparehistro' },
        items: [
          {
            en: 'Register with a chosen YAKAP Clinic via the PhilHealth Member Portal, eGovPH app, Local Health Insurance Office, or directly at the clinic.',
            fil: 'Magparehistro sa napiling YAKAP Clinic gamit ang PhilHealth Member Portal, eGovPH app, opisina ng PhilHealth, o direkta sa klinika.',
          },
          {
            en: 'Present a valid government or PhilSys ID, complete your First Patient Encounter (FPE), and sign your YAKAP Empanelment Slip (YES).',
            fil: 'Magpakita ng valid government o PhilSys ID, tapusin ang First Patient Encounter (FPE), at pirmahan ang YAKAP Empanelment Slip (YES).',
          },
        ],
      },
    ],
    officialUrl: 'https://www.philhealth.gov.ph/yakap/',
    officialLabel: { en: 'Open YAKAP on philhealth.gov.ph', fil: 'Buksan ang YAKAP sa philhealth.gov.ph' },
  } satisfies QuickViewContent,
  processQuickView: {
    id: 'yakap-process-qv',
    title: {
      en: 'How the PhilHealth YAKAP Process Works',
      fil: 'Proseso at Paggamit ng PhilHealth YAKAP',
    },
    subtitle: {
      en: 'Step-by-step guide under PhilHealth Circular No. 2025-0017',
      fil: 'Hakbang-hakbang na gabay sa ilalim ng PhilHealth Circular No. 2025-0017',
    },
    summary: {
      en: 'Follow four simple steps to start receiving preventive care, lab tests, and GAMOT medicines from your chosen YAKAP Clinic.',
      fil: 'Sundin ang apat na simpleng hakbang upang makatanggap ng libreng check-up, laboratory test, at gamot mula sa iyong YAKAP Clinic.',
    },
    sections: [
      {
        heading: { en: 'Step-by-Step Procedure', fil: 'Mga Hakbang sa Paggamit' },
        items: [
          {
            en: '1. Select your YAKAP Clinic through the PhilHealth Member Portal, eGovPH app, or walk-in at an accredited clinic.',
            fil: '1. Piliin ang iyong YAKAP Clinic sa PhilHealth Member Portal, eGovPH app, o direkta sa akreditadong klinika.',
          },
          {
            en: '2. Complete your First Patient Encounter (FPE) health risk assessment and sign the YAKAP Empanelment Slip (YES).',
            fil: '2. Sumailalim sa First Patient Encounter (FPE) health assessment at pirmahan ang YAKAP Empanelment Slip (YES).',
          },
          {
            en: '3. Consult your YAKAP primary care doctor for referrals to the 13 covered labs or 6 cancer screenings.',
            fil: '3. Magpakonsulta sa doktor ng YAKAP para sa reseta o referral sa 13 laboratory test o 6 cancer screening.',
          },
          {
            en: '4. Claim prescribed medicines up to ₱20,000/year at partner PhilHealth GAMOT pharmacies.',
            fil: '4. Kunin ang mga iniresetang gamot hanggang ₱20,000/taon sa partner na botikang PhilHealth GAMOT.',
          },
        ],
      },
    ],
    officialUrl: 'https://www.philhealth.gov.ph/yakap/',
    officialLabel: { en: 'View Official YAKAP Guide', fil: 'Tingnan ang Opisyal na Gabay ng YAKAP' },
  } satisfies QuickViewContent,
  otherInfoQuickView: {
    id: 'yakap-other-info-qv',
    title: {
      en: 'Other Information on PhilHealth YAKAP',
      fil: 'Iba Pang Impormasyon sa PhilHealth YAKAP',
    },
    subtitle: {
      en: 'Official FAQs, Leaflets & Provider Issuances',
      fil: 'Opisyal na FAQs, Gabay, at Mga Panuntunan',
    },
    summary: {
      en: 'Access official PhilHealth YAKAP FAQ documents, patient guides, and provider accreditation references directly from philhealth.gov.ph.',
      fil: 'Buksan ang mga opisyal na dokumento, FAQ, at gabay ng PhilHealth YAKAP mula sa philhealth.gov.ph.',
    },
    sections: [
      {
        heading: { en: 'Official YAKAP Documents & Channels', fil: 'Mga Opisyal na Dokumento at Link' },
        items: [
          {
            en: 'Frequently Asked Questions on PhilHealth YAKAP (July 31, 2025 PDF): philhealth.gov.ph/yakap/yakap-faqs-31-july-2025.pdf',
            fil: 'Frequently Asked Questions on PhilHealth YAKAP (Hulyo 31, 2025 PDF): philhealth.gov.ph/yakap/yakap-faqs-31-july-2025.pdf',
          },
          {
            en: 'Mga Dapat Mong Malaman sa PhilHealth YAKAP: philhealth.gov.ph/yakap/mga-dapat-malaman-sa-philhealth-yakap.pdf',
            fil: 'Mga Dapat Mong Malaman sa PhilHealth YAKAP: philhealth.gov.ph/yakap/mga-dapat-malaman-sa-philhealth-yakap.pdf',
          },
          {
            en: 'YAKAP Issuances & Provider Accreditation: philhealth.gov.ph/yakap/issuances/',
            fil: 'YAKAP Issuances at Akreditasyon ng Klinika: philhealth.gov.ph/yakap/issuances/',
          },
        ],
      },
    ],
    officialUrl: 'https://www.philhealth.gov.ph/yakap/yakap-faqs-31-july-2025.pdf',
    officialLabel: { en: 'Open YAKAP FAQs (PDF)', fil: 'Buksan ang YAKAP FAQs (PDF)' },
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
        en: personaId === 'ofw' ? 'Overseas & Digital Payment Channels' : 'Accredited Collecting Partners',
        fil: personaId === 'ofw' ? 'Mga Katuwang na Bangko para sa OFW' : 'Mga Akreditadong Collecting Partner',
      },
      steps: [
        {
          en: '1. Prepare your 12-digit PhilHealth Identification Number (PIN) and generate a Statement of Premium Account (SPA) first.',
          fil: '1. Ihanda ang iyong 12-digit PhilHealth Identification Number (PIN) at gumawa muna ng Statement of Premium Account (SPA).',
        },
        {
          en: '2. Choose an accredited bank or payment center on our Collecting Partners page to view exact payment channels.',
          fil: '2. Pumili ng akreditadong bangko o payment center sa pahina ng Collecting Partners para makita ang eksaktong paraan ng pagbabayad.',
        },
        {
          en: '3. Keep your machine-validated deposit slip or electronic receipt for your records.',
          fil: '3. Itabi ang iyong opisyal na resibo o validated deposit slip bilang katibayan ng pagbabayad.',
        },
      ],
      primaryActionLabel: { en: 'View Collecting Partners', fil: 'Tingnan ang Collecting Partners' },
      primaryRoute: '/partners/collecting',
      secondaryActionLabel: { en: 'Open SPA Generator', fil: 'Buksan ang SPA Generator' },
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
          en: '1. Open the Downloads page and select "See details" on any form (PMRF, CF-1, CF-2, ER1, ER2) before downloading.',
          fil: '1. Buksan ang pahina ng Mga Dokumento at pindutin ang "Tingnan ang detalye" sa anumang form (PMRF, CF-1, CF-2, ER1, ER2) bago mag-download.',
        },
        {
          en: '2. Check the required IDs and signatures listed so your submission is accepted on the first try.',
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
        en: '1. Open the Benefits page to preview all 6 official benefit packages using See details.',
        fil: '1. Buksan ang pahina ng Mga Benepisyo upang mabasa ang 6 na opisyal na pakete gamit ang Tingnan ang detalye.',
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
    id: 'slide-24-oras',
    badge: { en: 'Circular No. 2026-0013', fil: 'Circular No. 2026-0013' },
    title: {
      en: 'Inpatient Admissions of Less Than 24 Hours Now Covered',
      fil: 'Hindi Na Kailangang Umabot ng 24 Oras Para Magamit ang Iyong PhilHealth Benefits',
    },
    summary: {
      en: 'Covers inpatient admissions lasting under 24 hours when the patient required transfer to another hospital or passed away during confinement (PhilHealth Circular No. 2026-0013).',
      fil: 'Sakop nito ang mga inpatient admissions na kinailangang ilipat sa ibang ospital o nauwi sa pagpanaw ng pasyente kahit hindi umabot ng 24 oras (PhilHealth Circular No. 2026-0013).',
    },
    imageSrc: 'assets/images/banner-24-oras.png',
    imageAlt: {
      en: 'Hindi na kailangang umabot ng 24 oras para magamit ang iyong PhilHealth Benefits banner',
      fil: 'Hindi na kailangang umabot ng 24 oras para magamit ang iyong PhilHealth Benefits banner',
    },
    imageWidth: 821,
    imageHeight: 449,
    actionLabel: { en: 'See details', fil: 'Tingnan ang detalye' },
    quickView: {
      id: 'qv-slide-24-oras',
      title: {
        en: 'Inpatient Admissions of Less Than 24 Hours',
        fil: 'Inpatient Admissions na Wala Pang 24 Oras',
      },
      subtitle: {
        en: 'PhilHealth Circular No. 2026-0013',
        fil: 'PhilHealth Circular No. 2026-0013',
      },
      summary: {
        en: 'Under PhilHealth Circular No. 2026-0013, inpatient claims are admissible even when hospital confinement lasts less than 24 hours in qualifying clinical situations.',
        fil: 'Sa ilalim ng PhilHealth Circular No. 2026-0013, sakop na ng PhilHealth ang inpatient admissions na wala pang 24 oras sa mga kwalipikadong sitwasyon.',
      },
      sections: [
        {
          heading: { en: 'Covered Situations', fil: 'Mga Sakop na Sitwasyon' },
          items: [
            {
              en: 'Patients who were formally admitted and subsequently required transfer to another hospital.',
              fil: 'Mga pasyenteng na-admit na kinailangang ilipat sa ibang ospital.',
            },
            {
              en: 'Patients who passed away prior to completing 24 hours of confinement.',
              fil: 'Mga pasyenteng pumanaw bago umabot ng 24 oras ang pagkaka-admit.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/circulars/2026/PC-2026-0013.pdf',
      officialLabel: { en: 'Read Circular 2026-0013 (PDF)', fil: 'Basahin ang Circular 2026-0013 (PDF)' },
    },
  },
  {
    id: 'slide-31st-anniversary',
    badge: { en: 'PhilHealth @ 31 (2026)', fil: 'PhilHealth @ 31 (2026)' },
    title: {
      en: 'Ika-31 Anibersaryo ng PhilHealth: Ka-YAKAP ang Pilipino sa Kalusugang Segurado',
      fil: 'Ngayong 2026 ay Ika-31 Anibersaryo ng PhilHealth',
    },
    summary: {
      en: 'Celebrating 31 years of Universal Health Care service in 2026, expanding YAKAP primary care clinics, GAMOT medicines, and catastrophic benefit packages for every Filipino family.',
      fil: 'Sa ika-31 anibersaryo ngayong 2026: Ka-YAKAP ang Pilipino sa Kalusugang Segurado, patuloy na pinapalawak ang YAKAP clinics, GAMOT, at mas mataas na benepisyo.',
    },
    imageSrc: 'assets/images/banner-31st-anniversary.png',
    imageAlt: {
      en: 'Ngayong 2026 ay Ika-31 Anibersaryo ng PhilHealth, Ka-YAKAP ang Pilipino sa Kalusugang Segurado',
      fil: 'Ngayong 2026 ay Ika-31 Anibersaryo ng PhilHealth, Ka-YAKAP ang Pilipino sa Kalusugang Segurado',
    },
    imageWidth: 821,
    imageHeight: 449,
    actionLabel: { en: 'See details', fil: 'Tingnan ang detalye' },
    quickView: {
      id: 'qv-slide-31st',
      title: {
        en: '31st Anniversary of PhilHealth (2026)',
        fil: 'Ika-31 Anibersaryo ng PhilHealth (2026)',
      },
      subtitle: {
        en: 'Ka-YAKAP ang Pilipino sa Kalusugang Segurado',
        fil: 'Ka-YAKAP ang Pilipino sa Kalusugang Segurado',
      },
      summary: {
        en: 'In 2026, PhilHealth marks 31 years since the enactment of R.A. 7875 in 1995, advancing primary care via YAKAP and enhanced inpatient case rates.',
        fil: 'Ipinagdiriwang ng PhilHealth ngayong 2026 ang ika-31 taon mula nang maitatag sa ilalim ng R.A. 7875 noong 1995, na may pinalawak na serbisyong YAKAP.',
      },
      sections: [
        {
          heading: { en: '2026 Priority Programs', fil: 'Mga Pangunahing Programa sa 2026' },
          items: [
            {
              en: 'PhilHealth YAKAP primary care and GAMOT outpatient drug access.',
              fil: 'PhilHealth YAKAP primary care at GAMOT para sa libreng gamot sa outpatient.',
            },
            {
              en: 'Higher financial risk protection for severe illnesses including Leptospirosis and Z Benefits.',
              fil: 'Mas mataas na proteksyong pinansyal para sa malulubhang sakit gaya ng Leptospirosis at Z Benefits.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/',
    },
  },
  {
    id: 'slide-leptospirosis',
    badge: { en: 'Circular No. 2026-0008', fil: 'Circular No. 2026-0008' },
    title: {
      en: 'Higher Benefit Package for Moderate to Severe Leptospirosis: ₱63,000 (from ₱14,300)',
      fil: 'Mas Mataas na Benepisyo Laban sa Moderate to Severe Leptospirosis: ₱63,000 (dating ₱14,300)',
    },
    summary: {
      en: 'Starting at ₱63,000 (upgraded from the previous ₱14,300 case rate, and ₱21,450 after the 2024 50% adjustment), covering room and board, medicines, lab tests, diagnostic imaging, and oxygen, with higher tiers up to ₱411,000 for dialysis or ventilator support under Circular No. 2026-0008.',
      fil: 'Mula ₱63,000 (dating ₱14,300), sakop ang kwarto at admission, mga gamot, laboratory tests, diagnostic imaging, at oxygen, at umaabot hanggang ₱411,000 kung nangangailangan ng dialysis o ventilator sa ilalim ng Circular No. 2026-0008.',
    },
    imageSrc: 'assets/images/banner-leptospirosis.png',
    imageAlt: {
      en: 'Mas mataas na benepisyo laban sa Moderate to Severe Leptospirosis: ₱63,000 (dating ₱14,300)',
      fil: 'Mas mataas na benepisyo laban sa Moderate to Severe Leptospirosis: ₱63,000 (dating ₱14,300)',
    },
    imageWidth: 821,
    imageHeight: 449,
    actionLabel: { en: 'See details', fil: 'Tingnan ang detalye' },
    quickView: {
      id: 'qv-slide-lepto',
      title: {
        en: 'Moderate to Severe Leptospirosis Package',
        fil: 'Benepisyo Laban sa Moderate to Severe Leptospirosis',
      },
      subtitle: {
        en: 'PhilHealth Circular No. 2026-0008 (Effective July 15, 2026)',
        fil: 'PhilHealth Circular No. 2026-0008 (Epektibo Hulyo 15, 2026)',
      },
      summary: {
        en: 'Verified against official PhilHealth issuances: LEPT1 provides ₱63,000 for moderate to severe hospital care (replacing the historic ₱14,300 / ₱21,450 rate), with four higher tiers when renal replacement or ventilator care is required.',
        fil: 'Opisyal na pakete sa ilalim ng Circular No. 2026-0008: ₱63,000 para sa LEPT1 (dating ₱14,300 bago ang 2024 adjustment), at may mas mataas na antas kung kailangan ng dialysis o ventilator.',
      },
      labeledFields: [
        {
          label: { en: 'LEPT1 (Hospital Care)', fil: 'LEPT1 (Hospital Care)' },
          value: {
            en: '₱63,000 (dating ₱14,300): covers room and board, medicines, lab tests, diagnostic imaging, and oxygen.',
            fil: '₱63,000 (dating ₱14,300): sakop ang kwarto at admission, gamot, laboratory tests, diagnostic imaging, at oxygen.',
          },
        },
        {
          label: { en: 'LEPT2 (with Hemodialysis)', fil: 'LEPT2 (may Hemodialysis)' },
          value: { en: '₱170,000 (with hemodialysis and vascular access).', fil: '₱170,000 (may hemodialysis at vascular access).' },
        },
        {
          label: { en: 'LEPT3 (with Peritoneal Dialysis)', fil: 'LEPT3 (may Peritoneal Dialysis)' },
          value: { en: '₱230,000 (with peritoneal dialysis and PD solutions).', fil: '₱230,000 (may peritoneal dialysis at PD solutions).' },
        },
        {
          label: { en: 'LEPT4 / LEPT5 (Critical Care)', fil: 'LEPT4 / LEPT5 (Critical Care)' },
          value: {
            en: '₱325,000 (HD + hemoperfusion) and ₱411,000 (HD + ventilatory support and pulmonary rehabilitation).',
            fil: '₱325,000 (HD + hemoperfusion) at ₱411,000 (HD + ventilatory support at pulmonary rehabilitation).',
          },
        },
      ],
      sections: [
        {
          heading: { en: 'Prevention via YAKAP', fil: 'Pag-iwas Gamit ang YAKAP' },
          items: [
            {
              en: 'Under PhilHealth YAKAP, free doxycycline and preventive consultations are available for early prophylaxis.',
              fil: 'Sa ilalim ng PhilHealth YAKAP, may libreng doxycycline at konsultasyon para sa maagang pag-iwas at paggamot ng leptospirosis.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/circulars/2026/PC2026-0008.pdf',
      officialLabel: { en: 'Read Circular 2026-0008 (PDF)', fil: 'Basahin ang Circular 2026-0008 (PDF)' },
    },
  },
];

export const homeQuickAccessCards: HomeInfoCard[] = [
  {
    id: 'qa-directory',
    title: {
      en: 'PhilHealth Directory',
      fil: 'Direktoryo ng PhilHealth',
    },
    summary: {
      en: 'Find the nearest PhilHealth Regional Offices, Local Health Insurance Offices (LHIOs), and official contact touchpoints nationwide.',
      fil: 'Hanapin ang pinakamalapit na tanggapan ng PhilHealth (PRO at LHIO) at mga opisyal na numero ng komunikasyon.',
    },
    imageSrc: 'assets/images/card-directory.png',
    imageAlt: {
      en: 'PhilHealth Directory illustration showing a Local Health Insurance Office and location pin',
      fil: 'Ilustrasyon ng PhilHealth Directory at tanggapan ng PhilHealth',
    },
    imageWidth: 640,
    imageHeight: 348,
    actionLabel: { en: 'Open Directory', fil: 'Buksan ang Direktoryo' },
    officialUrl: 'https://www.philhealth.gov.ph/about_us/directory/',
    quickView: {
      id: 'qv-home-directory',
      title: { en: 'PhilHealth Office Directory', fil: 'Direktoryo ng mga Tanggapan ng PhilHealth' },
      summary: {
        en: 'Locate Regional Offices, Local Health Insurance Offices (LHIOs), and PhilHealth Express counters across the Philippines.',
        fil: 'Hanapin ang mga Regional Office, LHIO, at PhilHealth Express sa buong Pilipinas.',
      },
      sections: [
        {
          heading: { en: '24/7 Action Center', fil: '24/7 Action Center' },
          items: [
            { en: 'Hotline: (02) 866-225-88 (available 24/7 including weekends and holidays).', fil: 'Hotline: (02) 866-225-88 (bukas 24/7 kasama ang Sabado, Linggo, at holiday).' },
            { en: 'Head Office: Citystate Centre, 709 Shaw Boulevard, Pasig City.', fil: 'Punong Tanggapan: Citystate Centre, 709 Shaw Boulevard, Pasig City.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/about_us/directory/',
      officialLabel: { en: 'Open Directory on philhealth.gov.ph', fil: 'Buksan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'qa-member-portal',
    title: {
      en: 'PhilHealth Member Portal',
      fil: 'PhilHealth Member Portal',
    },
    summary: {
      en: 'Manage your PhilHealth membership online anytime.',
      fil: 'Pamahalaan ang iyong pagiging miyembro ng PhilHealth online.',
    },
    bullets: [
      { en: 'View or print Member Data Record (MDR)', fil: 'Tingnan o i-print ang iyong MDR' },
      { en: 'Select your YAKAP Clinic and check contributions', fil: 'Piliin ang iyong YAKAP Clinic at tingnan ang hulog' },
    ],
    imageSrc: 'assets/images/card-member-portal.png',
    imageAlt: {
      en: 'PhilHealth Member Portal displayed on laptop and smartphone screens',
      fil: 'PhilHealth Member Portal sa laptop at cellphone',
    },
    imageWidth: 640,
    imageHeight: 348,
    actionLabel: { en: 'Open Member Portal', fil: 'Buksan ang Member Portal' },
    officialUrl: 'https://memberinquiry.philhealth.gov.ph/member',
    quickView: {
      id: 'qv-home-portal',
      title: { en: 'PhilHealth Member Portal', fil: 'PhilHealth Member Portal' },
      summary: {
        en: 'Official self-service portal for members to print MDR, check posted contributions, pay online, and choose a YAKAP Clinic.',
        fil: 'Opisyal na online portal para mag-print ng MDR, suriin ang hulog, magbayad online, at pumili ng YAKAP Clinic.',
      },
      sections: [
        {
          heading: { en: 'Available Services', fil: 'Mga Serbisyo' },
          items: [
            { en: 'Access PhilHealth records, contributions, and MDR online.', fil: 'Tingnan ang rekord, kontribusyon, at MDR online.' },
            { en: 'Online payment of premium contribution and YAKAP Clinic selection.', fil: 'Online na pagbabayad ng kontribusyon at pagpili ng YAKAP Clinic.' },
          ],
        },
      ],
      officialUrl: 'https://memberinquiry.philhealth.gov.ph/member',
      officialLabel: { en: 'Register / Login on Member Portal', fil: 'Magrehistro / Mag-login sa Member Portal' },
    },
  },
];

export const homePartnerCards: HomeInfoCard[] = [
  {
    id: 'partner-emr',
    title: {
      en: 'EMR Service Providers',
      fil: 'Mga EMR Service Provider',
    },
    summary: {
      en: 'Explore PhilHealth Certified Service Providers for eClaims and YAKAP system integration.',
      fil: 'Suriin ang mga PhilHealth Certified Service Provider para sa integrasyon ng eClaims at YAKAP.',
    },
    imageSrc: 'assets/images/card-emr.png',
    imageAlt: {
      en: 'EMR Electronic Medical Record Service Providers graphic',
      fil: 'EMR Electronic Medical Record Service Providers',
    },
    imageWidth: 640,
    imageHeight: 348,
    actionLabel: { en: 'Explore Service Providers', fil: 'Tingnan ang Service Providers' },
    routeTo: '/partners/service-providers',
    officialUrl: 'https://www.philhealth.gov.ph/partners/emr/',
    quickView: {
      id: 'qv-home-emr',
      title: { en: 'EMR Service Providers', fil: 'Mga EMR Service Provider' },
      summary: {
        en: 'Certified Health IT providers supporting eClaims and YAKAP integration for hospitals and clinics.',
        fil: 'Mga sertipikadong Health IT provider para sa eClaims at YAKAP ng mga ospital at klinika.',
      },
      sections: [
        {
          heading: { en: 'Certified Categories', fil: 'Mga Sertipikadong Kategorya' },
          items: [
            { en: 'eClaims and YAKAP integrated providers (14), eClaims (41), and YAKAP (35) listed on philhealth.gov.ph.', fil: 'Mga provider para sa eClaims at YAKAP (14), eClaims (41), at YAKAP (35).' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/emr/',
    },
  },
  {
    id: 'partner-hmo-phi',
    title: {
      en: 'PhilHealth - HMO/PHI Benefit Complementation Program',
      fil: 'PhilHealth - HMO/PHI Benefit Complementation Program',
    },
    summary: {
      en: 'Know more about how Health Maintenance Organizations (HMOs) and Private Health Insurers (PHIs) coordinate benefits with PhilHealth.',
      fil: 'Alamin kung paano nakikipagtulungan ang mga HMO at Private Health Insurer (PHI) sa mga benepisyo ng PhilHealth.',
    },
    imageSrc: 'assets/images/card-hmo-phi.png',
    imageAlt: {
      en: 'Filipino family smiling outdoors representing PhilHealth HMO/PHI Benefit Complementation Program',
      fil: 'Pamilyang Pilipino para sa PhilHealth HMO/PHI Benefit Complementation Program',
    },
    imageWidth: 640,
    imageHeight: 348,
    actionLabel: { en: 'See details', fil: 'Tingnan ang detalye' },
    officialUrl: 'https://www.philhealth.gov.ph/partners/hmo/',
    quickView: {
      id: 'qv-home-hmo',
      title: {
        en: 'PhilHealth - HMO/PHI Benefit Complementation Program',
        fil: 'PhilHealth - HMO/PHI Benefit Complementation Program',
      },
      summary: {
        en: 'Coordinates PhilHealth social health insurance coverage with HMO and Private Health Insurance (PHI) plans to reduce out-of-pocket medical costs.',
        fil: 'Pinagsasama ang benepisyo ng PhilHealth at mga plano ng HMO o Private Health Insurance (PHI) upang mabawasan ang gastos ng pasyente.',
      },
      sections: [
        {
          heading: { en: 'Program Purpose', fil: 'Layunin ng Programa' },
          items: [
            {
              en: 'Under Universal Health Care (R.A. 11223), PhilHealth works with HMOs and PHIs to complement primary and hospital benefit packages.',
              fil: 'Sa ilalim ng Universal Health Care (R.A. 11223), nakikipag-ugnayan ang PhilHealth sa mga HMO at PHI para sa dagdag na proteksyong medikal.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/partners/hmo/',
      officialLabel: { en: 'Open HMO/PHI Program Page', fil: 'Buksan ang Pahina ng HMO/PHI' },
    },
  },
];

export const homeShortcutPills: HomeShortcutPill[] = [
  {
    id: 'pill-nhdr',
    title: { en: 'NHDR', fil: 'NHDR' },
    subtitle: { en: 'National Health Data Repository', fil: 'National Health Data Repository' },
    imageSrc: 'assets/images/banner-nhdr.png',
    imageAlt: { en: 'National Health Data Repository (NHDR) banner', fil: 'Banner ng National Health Data Repository (NHDR)' },
    imageWidth: 530,
    imageHeight: 200,
    officialUrl: 'https://www.philhealth.gov.ph/nhdr/',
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
      officialUrl: 'https://www.philhealth.gov.ph/nhdr/',
      officialLabel: { en: 'Open NHDR on philhealth.gov.ph', fil: 'Buksan ang NHDR sa philhealth.gov.ph' },
    },
  },
  {
    id: 'pill-eodb',
    title: { en: 'PhilHealth Steps', fil: 'PhilHealth Steps' },
    subtitle: { en: 'Ease of Doing Business', fil: 'Ease of Doing Business' },
    imageSrc: 'assets/images/banner-eodb.png',
    imageAlt: { en: 'PhilHealth Steps Up for the Ease of Doing Business and Efficient Government Service Delivery', fil: 'Banner ng PhilHealth Ease of Doing Business' },
    imageWidth: 530,
    imageHeight: 200,
    officialUrl: 'https://www.philhealth.gov.ph/arta/',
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
      officialUrl: 'https://www.philhealth.gov.ph/arta/',
      officialLabel: { en: 'Open Ease of Doing Business Page', fil: 'Buksan ang Pahina ng Ease of Doing Business' },
    },
  },
  {
    id: 'pill-refunds',
    title: { en: 'Unclaimed Refunds', fil: 'Hindi Pa Nakukuhang Refund' },
    subtitle: { en: 'Check the list now', fil: 'Tingnan ang listahan ngayon' },
    imageSrc: 'assets/images/banner-unclaimed-refunds.png',
    imageAlt: { en: 'Unclaimed refunds? Check the list now banner', fil: 'Banner ng Unclaimed Refunds' },
    imageWidth: 530,
    imageHeight: 200,
    officialUrl: 'https://www.philhealth.gov.ph/unclaimedrefunds/',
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
            { en: 'Call (02) 866-225-88 or visit the official Unclaimed Refunds list on philhealth.gov.ph.', fil: 'Tumawag sa (02) 866-225-88 o tingnan ang opisyal na listahan sa philhealth.gov.ph.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/unclaimedrefunds/',
      officialLabel: { en: 'Check Official Refunds List', fil: 'Tingnan ang Opisyal na Listahan' },
    },
  },
  {
    id: 'pill-gad',
    title: { en: 'Gender and Development', fil: 'Gender and Development' },
    subtitle: { en: 'Inclusive Health Governance', fil: 'Pantay na Serbisyong Pangkalusugan' },
    imageSrc: 'assets/images/banner-gad.png',
    imageAlt: { en: 'Gender and Development (GAD) banner', fil: 'Banner ng Gender and Development (GAD)' },
    imageWidth: 530,
    imageHeight: 200,
    officialUrl: 'https://www.philhealth.gov.ph/gad/',
    quickView: {
      id: 'qv-gad',
      title: { en: 'Gender and Development (GAD)', fil: 'Gender and Development (GAD)' },
      summary: {
        en: 'PhilHealth advances gender-responsive health financing and equitable access to maternal, reproductive, and family health services.',
        fil: 'Isinusulong ng PhilHealth ang pantay at sensitibo sa kasariang serbisyong pangkalusugan para sa lahat.',
      },
      sections: [
        {
          heading: { en: 'Official GAD Resources', fil: 'Opisyal na Impormasyon sa GAD' },
          items: [
            { en: 'View GAD plans, budgets, and accomplishment reports on philhealth.gov.ph/gad/.', fil: 'Tingnan ang mga plano at ulat ng GAD sa philhealth.gov.ph/gad/.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/gad/',
      officialLabel: { en: 'Open GAD on philhealth.gov.ph', fil: 'Buksan ang GAD sa philhealth.gov.ph' },
    },
  },
];

export const homeOfficialSeals: HomeSealItem[] = [
  {
    id: 'seal-foi',
    title: { en: 'Freedom of Information', fil: 'Freedom of Information' },
    imageSrc: 'assets/seals/seal-foi.png',
    imageAlt: {
      en: 'Freedom of Information Philippines official seal',
      fil: 'Opisyal na selyo ng Freedom of Information Philippines',
    },
    imageWidth: 1080,
    imageHeight: 1075,
    officialUrl: 'https://www.foi.gov.ph/agencies/ph/',
  },
  {
    id: 'seal-transparency',
    title: { en: 'Philippine Transparency Seal', fil: 'Philippine Transparency Seal' },
    imageSrc: 'assets/seals/seal-transparency.png',
    imageAlt: {
      en: 'Philippine Transparency Seal',
      fil: 'Opisyal na Philippine Transparency Seal',
    },
    imageWidth: 1080,
    imageHeight: 1080,
    officialUrl: 'https://www.philhealth.gov.ph/about_us/transparency/',
  },
  {
    id: 'seal-corporate-governance',
    title: { en: 'Corporate Governance Scorecard', fil: 'Corporate Governance Scorecard' },
    imageSrc: 'assets/seals/seal-corporate-governance.png',
    imageAlt: {
      en: 'Corporate Governance Scorecard official seal',
      fil: 'Opisyal na selyo ng Corporate Governance Scorecard',
    },
    imageWidth: 1080,
    imageHeight: 1080,
    officialUrl: 'https://www.philhealth.gov.ph/about_us/transparency/GOCC_Scorecard.pdf',
  },
  {
    id: 'seal-npc',
    title: { en: 'DPO / DPS Registered (NPC Seal)', fil: 'DPO / DPS Registered (NPC Seal)' },
    imageSrc: 'assets/seals/seal-npc.png',
    imageAlt: {
      en: 'National Privacy Commission DPO/DPS Registered Seal of PhilHealth',
      fil: 'National Privacy Commission DPO/DPS Registered Seal ng PhilHealth',
    },
    imageWidth: 577,
    imageHeight: 1080,
    officialUrl: 'https://www.philhealth.gov.ph/images/NPCSeal.jpg',
  },
];
