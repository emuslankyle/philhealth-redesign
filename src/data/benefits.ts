import type { BenefitPackage } from './types';

export const benefitPackages: BenefitPackage[] = [
  {
    id: 'outpatient',
    iconKey: 'outpatient',
    imageSrc: 'assets/benefits/outpatient.png',
    imageAlt: { en: 'Outpatient Benefit Packages official PhilHealth illustration', fil: 'Opisyal na larawan ng Outpatient Benefit Packages' },
    imageWidth: 634,
    imageHeight: 436,
    title: {
      en: 'Outpatient Benefit Packages',
      fil: 'Mga Pakete ng Benepisyong Outpatient',
    },
    summary: {
      en: 'Case-rate coverage for day surgeries, outpatient procedures, hemodialysis, radiotherapy, and ambulatory clinic care without overnight admission.',
      fil: 'Sakop para sa day surgeries, outpatient procedures, hemodialysis, radiotherapy, at serbisyo sa ambulatory clinic nang hindi kailangang ma-admit nang magdamag.',
    },
    quickView: {
      id: 'qv-outpatient',
      title: {
        en: 'Outpatient Benefit Packages',
        fil: 'Mga Pakete ng Benepisyong Outpatient',
      },
      subtitle: {
        en: 'All Case Rates for Outpatient & Primary Care Facilities',
        fil: 'All Case Rates para sa Outpatient at Primary Care Facilities',
      },
      summary: {
        en: 'Covers eligible outpatient medical and surgical procedures performed in accredited Health Facilities.',
        fil: 'Sumasakop sa mga kwalipikadong outpatient medical at surgical procedures sa mga akreditadong Health Facilities.',
      },
      labeledFields: [
        {
          label: { en: 'Payment', fil: 'Pagbabayad (Payment)' },
          value: {
            en: 'Paid directly to accredited Health Facilities (HFs) via All Case Rates. Only admissible cases qualify for reimbursement.',
            fil: 'Direktang binabayaran sa mga akreditadong Health Facilities (HFs) sa pamamagitan ng All Case Rates. Mga katanggap-tanggap na kaso lamang ang kwalipikado.',
          },
        },
        {
          label: { en: 'Coverage', fil: 'Sakop (Coverage)' },
          value: {
            en: 'The case rate, which covers both hospital charges and attending physicians’ fees, is deducted from your total bill before discharge.',
            fil: 'Ang case rate, na sumasakop sa bayarin sa pasilidad at professional fee ng doktor, ay ibinabawas agad sa iyong kabuuang bill bago lumabas.',
          },
        },
        {
          label: { en: 'Requirements', fil: 'Mga Kailangan (Requirements)' },
          value: {
            en: 'Member Data Record (MDR) or PhilHealth Benefit Eligibility Form (PBEF), plus a completed PhilHealth Claim Form 1.',
            fil: 'Member Data Record (MDR) o PhilHealth Benefit Eligibility Form (PBEF), kasama ang sinagutang PhilHealth Claim Form 1.',
          },
        },
        {
          label: { en: 'Where to Avail', fil: 'Saan Makukuha (Where to Avail)' },
          value: {
            en: 'All accredited Health Facilities.*',
            fil: 'Lahat ng akreditadong Health Facilities.*',
          },
        },
      ],
      sections: [],
      footnote: {
        en: '*Note: Selected conditions have different case rates when treated at Primary Care facilities (PhilHealth Circular 0037, s-2024).',
        fil: '*Paalala: May iba’t ibang case rates ang mga piling kondisyon kapag ginamot sa Primary Care facilities (PhilHealth Circular 0037, s-2024).',
      },
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
      officialLabel: { en: 'View Official Benefits on philhealth.gov.ph', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'inpatient',
    iconKey: 'inpatient',
    imageSrc: 'assets/benefits/inpatient.png',
    imageAlt: { en: 'Inpatient Benefit Packages official PhilHealth illustration', fil: 'Opisyal na larawan ng Inpatient Benefit Packages' },
    imageWidth: 634,
    imageHeight: 436,
    title: {
      en: 'Inpatient Benefit Packages',
      fil: 'Mga Pakete ng Benepisyong Inpatient',
    },
    summary: {
      en: 'Hospital admission coverage via All Case Rates, deducting hospital charges and physicians’ professional fees directly from your total bill.',
      fil: 'Sakop sa pagkakaospital sa pamamagitan ng All Case Rates na direktang nagbabawas ng gastusin sa kwarto, gamot, at bayad sa doktor.',
    },
    quickView: {
      id: 'qv-inpatient',
      title: {
        en: 'Inpatient Benefit Packages',
        fil: 'Mga Pakete ng Benepisyong Inpatient',
      },
      subtitle: {
        en: 'All Case Rates & Hospital Bill Deduction',
        fil: 'All Case Rates at Pagbabawas sa Bill ng Ospital',
      },
      summary: {
        en: 'Provides fixed case-rate financial protection for admissible inpatient hospital confinements at accredited facilities.',
        fil: 'Nagbibigay ng nakatakdang case-rate na tulong pinansyal para sa mga kwalipikadong pagkakaospital sa akreditadong pasilidad.',
      },
      labeledFields: [
        {
          label: { en: 'Payment', fil: 'Pagbabayad (Payment)' },
          value: {
            en: 'Paid directly to accredited Health Facilities (HFs) through All Case Rates (for admissible cases only).',
            fil: 'Direktang binabayaran sa mga akreditadong Health Facilities (HFs) sa pamamagitan ng All Case Rates (para sa mga katanggap-tanggap na kaso lamang).',
          },
        },
        {
          label: { en: 'Billing & Coverage', fil: 'Billing at Sakop (Billing & Coverage)' },
          value: {
            en: 'The case rate, inclusive of hospital charges and attending physicians’ professional fees, is deducted from your total bill prior to discharge.',
            fil: 'Ang case rate, na kinabibilangan ng gastusin sa ospital at professional fee ng mga doktor, ay ibinabawas sa kabuuang bill bago ma-discharge.',
          },
        },
        {
          label: { en: 'Documents Needed', fil: 'Mga Dokumentong Kailangan' },
          value: {
            en: 'Copy of Member Data Record (MDR) or PhilHealth Benefit Eligibility Form (PBEF), and a duly accomplished PhilHealth Claim Form 1.',
            fil: 'Kopya ng Member Data Record (MDR) o PhilHealth Benefit Eligibility Form (PBEF), at kumpletong PhilHealth Claim Form 1.',
          },
        },
        {
          label: { en: 'Where Available', fil: 'Saan Magagamit (Where Available)' },
          value: {
            en: 'All accredited Health Facilities.*',
            fil: 'Lahat ng akreditadong Health Facilities.*',
          },
        },
      ],
      sections: [],
      footnote: {
        en: '*Different case rate amounts apply for selected medical conditions when treated in Primary Care facilities (PhilHealth Circular 0037, s-2024).',
        fil: '*May ibang halaga ng case rate para sa mga piling kondisyong medikal kapag ginamot sa Primary Care facilities (PhilHealth Circular 0037, s-2024).',
      },
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
      officialLabel: { en: 'View Official Benefits on philhealth.gov.ph', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'z-benefits',
    iconKey: 'z-benefits',
    imageSrc: 'assets/benefits/z-benefits.png',
    imageAlt: { en: 'Z Benefits Packages for Catastrophic Illnesses official PhilHealth illustration', fil: 'Opisyal na larawan ng Z Benefits Packages' },
    imageWidth: 634,
    imageHeight: 436,
    title: {
      en: 'Z Benefits Packages for Catastrophic Illnesses',
      fil: 'Z Benefits Packages para sa Malulubhang Karamdaman',
    },
    summary: {
      en: 'Comprehensive contracted packages for medically and economically catastrophic conditions with pre-authorization and zero balance billing in ward care.',
      fil: 'Malawak na paketeng pinansyal para sa malulubhang sakit na nangangailangan ng pre-authorization at may No Balance Billing sa basic/ward accommodation.',
    },
    quickView: {
      id: 'qv-z-benefits',
      title: {
        en: 'Z Benefits Packages for Catastrophic Illnesses',
        fil: 'Z Benefits Packages para sa Malulubhang Karamdaman',
      },
      subtitle: {
        en: 'Contracted Referral Hospitals & Pre-Authorized Care',
        fil: 'Mga Kontratadong Referral Hospital at Pre-Authorized Care',
      },
      summary: {
        en: 'High-value financial protection for catastrophic illnesses requiring prolonged or specialized hospital care at PhilHealth-contracted Z-Benefit referral hospitals.',
        fil: 'Malaking pinansyal na proteksyon para sa malulubhang karamdaman sa mga kontratadong ospital ng PhilHealth.',
      },
      labeledFields: [
        {
          label: { en: 'Payment', fil: 'Pagbabayad (Payment)' },
          value: {
            en: 'Paid directly to PhilHealth-contracted Health Care Providers (HCPs) in approved tranches (requires pre-authorization and applies only to eligible or newly diagnosed cases meeting clinical criteria).',
            fil: 'Direktang binabayaran sa mga kontratadong Health Care Providers (HCPs) ng PhilHealth nang baha-bahagi (kailangan ng pre-authorization at nakabatay sa clinical criteria).',
          },
        },
        {
          label: { en: 'Billing & Coverage', fil: 'Billing at Sakop (Billing & Coverage)' },
          value: {
            en: 'Covers mandatory inpatient and outpatient services, including hospital charges, diagnostics, medicines, and attending specialists’ professional fees, deducted from the total bill with no balance billing for basic/ward accommodations (co-payment applies only for upgraded amenities or non-package services).',
            fil: 'Sakop ang mga itinakdang serbisyong inpatient at outpatient, kabilang ang bayarin sa ospital, diagnostics, gamot, at bayad sa mga espesyalista, nang walang dagdag na bayad sa basic/ward accommodation.',
          },
        },
        {
          label: { en: 'Documents Needed', fil: 'Mga Dokumentong Kailangan' },
          value: {
            en: 'Approved Z-Benefit Pre-authorization Checklist and Request, medical/diagnostic records confirming the illness, and a PhilHealth Benefit Eligibility Form (PBEF) (if PBEF shows "NO", submit Member Data Record, Proof of Contributions, or Claim Form 1).',
            fil: 'Inaprubahang Z-Benefit Pre-authorization Checklist and Request, mga medikal na rekord na nagpapatunay ng sakit, at PBEF (kung "NO" ang PBEF, magsumite ng MDR, Proof of Contributions, o Claim Form 1).',
          },
        },
        {
          label: { en: 'Where Available', fil: 'Saan Magagamit (Where Available)' },
          value: {
            en: 'PhilHealth-contracted Z-Benefit Health Facilities only.*',
            fil: 'Sa mga PhilHealth-contracted Z-Benefit Health Facilities lamang.*',
          },
        },
      ],
      sections: [],
      footnote: {
        en: '*Covers specific catastrophic conditions (e.g., select cancers, open-heart surgeries, kidney transplantation, peritoneal dialysis, severe leptospirosis, orthopedic implants/ZMORPH, and premature/disabled children packages) at designated referral hospitals.',
        fil: '*Sakop ang mga piling malulubhang kondisyon (hal. piling kanser, open-heart surgery, kidney transplantation, peritoneal dialysis, malubhang leptospirosis, orthopedic implants/ZMORPH, at pakete para sa premature o may kapansanang bata) sa mga itinakdang referral hospital.',
      },
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
      officialLabel: { en: 'View Official Benefits on philhealth.gov.ph', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'sdg-benefits',
    iconKey: 'sdg',
    imageSrc: 'assets/benefits/sdg.png',
    imageAlt: { en: 'Sustainable Development Goal-Related Benefits official PhilHealth illustration', fil: 'Opisyal na larawan ng SDG-Related Benefits' },
    imageWidth: 634,
    imageHeight: 436,
    title: {
      en: 'Sustainable Development Goal-Related Benefits',
      fil: 'Mga Benepisyong Kaugnay ng Sustainable Development Goals',
    },
    summary: {
      en: 'Dedicated public health packages covering TB-DOTS, Outpatient HIV/AIDS, Malaria, Animal Bite Treatment, and maternal/newborn care.',
      fil: 'Mga paketeng pangkalusugan para sa TB-DOTS, Outpatient HIV/AIDS, Malaria, Animal Bite Treatment, at pangangalaga sa ina at sanggol.',
    },
    quickView: {
      id: 'qv-sdg-benefits',
      title: {
        en: 'Sustainable Development Goal-Related Benefits',
        fil: 'Mga Benepisyong Kaugnay ng Sustainable Development Goals',
      },
      subtitle: {
        en: 'Integrated with PhilHealth Konsulta under Circular 2024-0022',
        fil: 'Kaugnay ng PhilHealth Circular 2024-0022 (K+SDG)',
      },
      summary: {
        en: 'Supports national public health priorities through fixed-rate packages and outpatient drug coverage at accredited K+SDG and health facilities.',
        fil: 'Sumusuporta sa mga pangunahing programang pangkalusugan ng bansa sa mga akreditadong K+SDG provider at pasilidad.',
      },
      labeledFields: [
        {
          label: { en: 'Payment', fil: 'Pagbabayad (Payment)' },
          value: {
            en: 'Paid directly to accredited facilities or contracted K+SDG Providers (integrated with PhilHealth Konsulta under Circular 2024-0022) based on fixed package rates or completed patient encounters.',
            fil: 'Direktang binabayaran sa mga akreditadong pasilidad o kontratadong K+SDG Providers (alinsunod sa Circular 2024-0022) batay sa nakatakdang package rate o natapos na konsultasyon.',
          },
        },
        {
          label: { en: 'Billing & Coverage', fil: 'Billing at Sakop (Billing & Coverage)' },
          value: {
            en: 'Covers targeted consultations, screening and diagnostics, outpatient drugs (via PhilHealth GAMOT), and treatment support, deducted directly from your bill or covered with no out-of-pocket costs at your registered provider.',
            fil: 'Sakop ang mga konsultasyon, screening at diagnostics, outpatient drugs (sa ilalim ng PhilHealth GAMOT), at suporta sa gamutan nang walang babayaran mula sa bulsa sa iyong rehistradong provider.',
          },
        },
        {
          label: { en: 'Documents Needed', fil: 'Mga Dokumentong Kailangan' },
          value: {
            en: 'Registration with an accredited K+SDG Provider (via the PhilHealth Member Portal, eGovPH app, or at the clinic) and completion of your First Patient Encounter (FPE) or health risk assessment (or PBEF / MDR / Claim Form 1 for standalone facility claims).',
            fil: 'Pagpaparehistro sa akreditadong K+SDG Provider (sa Member Portal, eGovPH app, o sa klinika) at pagtapos ng First Patient Encounter (FPE) (o PBEF / MDR / Claim Form 1 para sa standalone facility claims).',
          },
        },
        {
          label: { en: 'Where Available', fil: 'Saan Magagamit (Where Available)' },
          value: {
            en: 'Accredited K+SDG Providers and PhilHealth-accredited Health Facilities.*',
            fil: 'Sa mga akreditadong K+SDG Providers at PhilHealth-accredited Health Facilities.*',
          },
        },
      ],
      sections: [],
      footnote: {
        en: '*Covers key public health priorities: Tuberculosis (TB-DOTS, ₱7,800), Outpatient HIV/AIDS (₱58,500/year), Malaria, and Animal Bite Treatment (₱5,850), alongside maternal, newborn, and family planning care.',
        fil: '*Sakop ang mga prayoridad sa kalusugan: Tuberculosis (TB-DOTS, ₱7,800), Outpatient HIV/AIDS (₱58,500/taon), Malaria, at Animal Bite Treatment (₱5,850), kasama ang pangangalaga sa ina, bagong panganak, at family planning.',
      },
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
      officialLabel: { en: 'View Official Benefits on philhealth.gov.ph', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'mental-health',
    iconKey: 'mental-health',
    imageSrc: 'assets/benefits/mental-health.png',
    imageAlt: { en: 'Outpatient Mental Health Services official PhilHealth illustration', fil: 'Opisyal na larawan ng Outpatient Mental Health Services' },
    imageWidth: 634,
    imageHeight: 436,
    title: {
      en: 'Outpatient Mental Health Services',
      fil: 'Mga Serbisyong Outpatient para sa Kalusugang Pangkaisipan',
    },
    summary: {
      en: 'Annual outpatient benefit up to ₱9,000/year for General services and ₱16,000/year for Specialty mental health and neurologic care.',
      fil: 'Taunang benepisyong outpatient hanggang ₱9,000/taon para sa General services at ₱16,000/taon para sa Specialty services.',
    },
    quickView: {
      id: 'qv-mental-health',
      title: {
        en: 'Outpatient Mental Health Services',
        fil: 'Mga Serbisyong Outpatient para sa Kalusugang Pangkaisipan',
      },
      subtitle: {
        en: 'PhilHealth Circular No. 2023-0018 | General & Specialty Care',
        fil: 'PhilHealth Circular No. 2023-0018 | General at Specialty Care',
      },
      summary: {
        en: 'Provides accessible outpatient mental health and neurologic support at contracted facilities nationwide.',
        fil: 'Nagbibigay ng abot-kayang outpatient na serbisyo para sa kalusugang pangkaisipan at neurologic care sa mga kontratadong pasilidad.',
      },
      labeledFields: [
        {
          label: { en: 'Payment', fil: 'Pagbabayad (Payment)' },
          value: {
            en: 'Paid up to ₱9,000.00/year for General services and ₱16,000.00/year for Specialty services.',
            fil: 'Binabayaran hanggang ₱9,000.00/taon para sa General services at ₱16,000.00/taon para sa Specialty services.',
          },
        },
        {
          label: { en: 'Billing & Coverage', fil: 'Billing at Sakop (Billing & Coverage)' },
          value: {
            en: 'Covers outpatient screening, assessment, diagnostics, follow-up visits, psychosocial support, and essential medicines.',
            fil: 'Sakop ang outpatient screening, assessment, diagnostics, follow-up visits, psychosocial support, at mahahalagang gamot.',
          },
        },
        {
          label: { en: 'Conditions / Eligibility', fil: 'Kwalipikasyon (Conditions / Eligibility)' },
          value: {
            en: 'Open to all Filipinos meeting the age criteria: at least 10 years old for psychiatric cases, and all ages (children to elderly) for neurologic cases.',
            fil: 'Bukas sa lahat ng Pilipinong pasok sa edad: hindi bababa sa 10 taong gulang para sa psychiatric cases, at lahat ng edad (bata hanggang matanda) para sa neurologic cases.',
          },
        },
        {
          label: { en: 'Where Available', fil: 'Saan Magagamit (Where Available)' },
          value: {
            en: 'Contracted Health Facilities for Specialized Patient Care for Outpatient Benefit Packages.',
            fil: 'Mga Contracted Health Facilities para sa Specialized Patient Care for Outpatient Benefit Packages.',
          },
        },
      ],
      sections: [],
      footnote: {
        en: 'Established under PhilHealth Circular No. 2023-0018 (Outpatient Benefits Package for Mental Health).',
        fil: 'Itinatag sa ilalim ng PhilHealth Circular No. 2023-0018 (Outpatient Benefits Package for Mental Health).',
      },
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
      officialLabel: { en: 'View Official Benefits on philhealth.gov.ph', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'yakap',
    iconKey: 'yakap',
    imageSrc: 'assets/benefits/yakap.png',
    imageAlt: { en: 'Yaman ng Kalusugan Program (YAKAP) official PhilHealth illustration', fil: 'Opisyal na larawan ng PhilHealth YAKAP' },
    imageWidth: 634,
    imageHeight: 436,
    title: {
      en: 'Yaman ng Kalusugan Program (YAKAP)',
      fil: 'Yaman ng Kalusugan Program (YAKAP)',
    },
    summary: {
      en: 'Primary care package covering free consultations, 13 essential lab tests, 6 cancer screenings, and up to ₱20,000/year in GAMOT medicines (75 drug molecules).',
      fil: 'Pakete ng pangunahing pangangalaga para sa libreng konsultasyon, 13 laboratory test, 6 cancer screening, at hanggang ₱20,000/taon na gamot (75 drug molecules sa GAMOT).',
    },
    quickView: {
      id: 'qv-yakap-benefit',
      title: {
        en: 'Yaman ng Kalusugan Program (YAKAP)',
        fil: 'Yaman ng Kalusugan Program (YAKAP)',
      },
      subtitle: {
        en: 'PhilHealth Circular No. 2025-0017 | Primary Care & GAMOT Medicines',
        fil: 'PhilHealth Circular No. 2025-0017 | Primary Care at GAMOT',
      },
      summary: {
        en: 'Empowers every registered PhilHealth member and qualified dependent to receive continuous preventive primary care and essential medicines near home.',
        fil: 'Nagbibigay sa bawat rehistradong miyembro ng PhilHealth at dependent ng libreng pangunahing pangangalaga at mahahalagang gamot malapit sa tahanan.',
      },
      labeledFields: [
        {
          label: { en: 'Payment', fil: 'Pagbabayad (Payment)' },
          value: {
            en: 'Paid directly to accredited YAKAP Clinics via an annual per-patient capitation model (with separate fixed-rate reimbursements for accredited GAMOT pharmacies and screening facilities).',
            fil: 'Direktang binabayaran sa mga akreditadong YAKAP Clinics sa pamamagitan ng taunang capitation model (may hiwalay na reimbursement para sa mga akreditadong botikang GAMOT at screening facilities).',
          },
        },
        {
          label: { en: 'Billing & Coverage', fil: 'Billing at Sakop (Billing & Coverage)' },
          value: {
            en: 'Covers free primary care consultations, 13 essential laboratory tests, 6 cancer screening tests, and up to ₱20,000/year worth of outpatient medicines (75 essential drug molecules under PhilHealth GAMOT), with zero out-of-pocket fees at public facilities (private facilities may charge a limited allowable co-payment).',
            fil: 'Sakop ang libreng konsultasyon, 13 mahahalagang laboratory test, 6 cancer screening test, at hanggang ₱20,000/taon halaga ng outpatient medicines (75 drug molecules sa PhilHealth GAMOT), nang walang dagdag na bayad sa pampublikong pasilidad.',
          },
        },
        {
          label: { en: 'Documents Needed', fil: 'Mga Dokumentong Kailangan' },
          value: {
            en: 'Registration with a chosen YAKAP Clinic (via the eGovPH app, PhilHealth Member Portal, Local Health Insurance Office, or clinic), valid government or PhilSys ID for identity verification, completion of the First Patient Encounter (FPE), and a signed YAKAP Empanelment Slip (YES).',
            fil: 'Pagpaparehistro sa napiling YAKAP Clinic (gamit ang eGovPH app, Member Portal, opisina ng PhilHealth, o sa klinika), valid government o PhilSys ID, pagtapos ng First Patient Encounter (FPE), at pirmadong YAKAP Empanelment Slip (YES).',
          },
        },
        {
          label: { en: 'Where Available', fil: 'Saan Magagamit (Where Available)' },
          value: {
            en: 'PhilHealth-accredited YAKAP Clinics (formerly Konsulta providers), partner GAMOT pharmacies, and accredited cancer screening facilities nationwide.*',
            fil: 'Mga akreditadong YAKAP Clinics (dating Konsulta providers), partner na botikang GAMOT, at akreditadong cancer screening facilities sa buong bansa.*',
          },
        },
      ],
      sections: [],
      footnote: {
        en: '*Open to all registered PhilHealth members and their qualified dependents across all ages (PhilHealth Circular 2025-0017).',
        fil: '*Bukas sa lahat ng rehistradong miyembro ng PhilHealth at kanilang mga kwalipikadong dependent sa lahat ng edad (PhilHealth Circular 2025-0017).',
      },
      officialUrl: 'https://www.philhealth.gov.ph/yakap/',
      officialLabel: { en: 'Explore YAKAP on philhealth.gov.ph', fil: 'Buksan ang YAKAP sa philhealth.gov.ph' },
    },
  },
];
