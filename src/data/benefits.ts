import type { BenefitPackage } from './types';

export const benefitPackages: BenefitPackage[] = [
  {
    id: 'inpatient',
    title: {
      en: 'INPATIENT BENEFIT PACKAGES',
      fil: 'MGA BENEPISYO SA PAGKAKAOSPITAL (INPATIENT)',
    },
    summary: {
      en: 'Case-rate deductions for hospital admissions lasting at least 24 hours, covering room and board, medicines, laboratory exams, and doctor professional fees.',
      fil: 'Bawas sa bayarin sa ospital para sa pagkaka-admit nang hindi bababa sa 24 oras, kabilang ang kwarto, gamot, laboratoryo, at bayad sa doktor.',
    },
    quickView: {
      id: 'qv-inpatient',
      title: { en: 'Inpatient Benefit Packages', fil: 'Mga Benepisyo sa Pagkakaospital (Inpatient)' },
      subtitle: { en: 'All Case Rates & No Balance Billing', fil: 'All Case Rates at No Balance Billing' },
      summary: {
        en: 'PhilHealth pays fixed case rates based on your final medical diagnosis or surgical procedure when confined in an accredited hospital.',
        fil: 'Nagbabayad ang PhilHealth ng nakatakdang case rate batay sa pinal na diagnosis o operasyon kapag na-admit sa akreditadong ospital.',
      },
      sections: [
        {
          heading: { en: 'What Is Deducted From Your Hospital Bill', fil: 'Mga Ibinabawas sa Bill ng Ospital' },
          items: [
            { en: 'Hospital room and board, operating room, medicines, and medical supplies.', fil: 'Kwarto sa ospital, operating room, mga gamot, at gamit medikal.' },
            { en: 'Professional fees of attending physicians, surgeons, and anesthesiologists.', fil: 'Bayad sa mga doktor, siruhano, at anesthesiologist.' },
            { en: 'Zero out-of-pocket charges (No Balance Billing) for Senior Citizens, Indigents, 4Ps, and Kasambahay confined in government hospital wards.', fil: 'Walang dagdag na bayad (No Balance Billing) para sa Senior Citizens, Indigents, 4Ps, at Kasambahay sa ward ng pampublikong ospital.' },
          ],
        },
        {
          heading: { en: 'How to Avail Before Discharge', fil: 'Paano Gamitin Bago Ma-discharge' },
          items: [
            { en: 'Present your PhilHealth PIN or Senior Citizen OSCA ID to the admitting desk.', fil: 'Ipakita ang iyong PhilHealth PIN o Senior Citizen OSCA ID sa admitting desk.' },
            { en: 'Sign PhilHealth Claim Form 1 (CF-1) and secure your PBEF from the hospital billing counter.', fil: 'Pirmahan ang PhilHealth Claim Form 1 (CF-1) at kunin ang PBEF sa billing counter.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
    },
  },
  {
    id: 'outpatient',
    title: {
      en: 'OUTPATIENT BENEFIT PACKAGES',
      fil: 'MGA BENEPISYONG OUTPATIENT',
    },
    summary: {
      en: 'Coverage for day surgeries, hemodialysis sessions, radiotherapy, blood transfusions, and outpatient emergency care without requiring overnight admission.',
      fil: 'Sakop para sa day surgery, hemodialysis, radiotherapy, pagsasalin ng dugo, at outpatient emergency care nang hindi kailangang matulog sa ospital.',
    },
    quickView: {
      id: 'qv-outpatient',
      title: { en: 'Outpatient Benefit Packages', fil: 'Mga Benepisyong Outpatient' },
      subtitle: { en: 'Day Procedures, Dialysis & Emergency Care', fil: 'Day Procedures, Dialysis at Emergency Care' },
      summary: {
        en: 'Covers essential medical procedures performed in accredited hospitals, ambulatory surgical clinics, and freestanding dialysis centers.',
        fil: 'Sumasakop sa mahahalagang medikal na pamamaraan sa mga akreditadong ospital, surgical clinic, at dialysis center.',
      },
      sections: [
        {
          heading: { en: 'Key Outpatient Services', fil: 'Mga Pangunahing Serbisyong Outpatient' },
          items: [
            { en: 'Hemodialysis sessions (up to 156 sessions per year) and peritoneal dialysis support.', fil: 'Hemodialysis (hanggang 156 session kada taon) at suporta sa peritoneal dialysis.' },
            { en: 'Day surgeries such as cataract extraction and minor surgical procedures.', fil: 'Day surgery tulad ng pagtanggal ng katarata at maliliit na operasyon.' },
            { en: 'Radiotherapy, chemotherapy, and Outpatient Emergency Care Package (OEC).', fil: 'Radiotherapy, chemotherapy, at Outpatient Emergency Care Package (OEC).' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
    },
  },
  {
    id: 'z-benefits',
    title: {
      en: 'Z BENEFITS PACKAGES FOR CATASTROPHIC ILLNESSES',
      fil: 'Z BENEFITS PACKAGES PARA SA MALULUBHANG KARAMDAMAN',
    },
    summary: {
      en: 'High-value financial protection for medically and economically catastrophic conditions including cancer care, kidney transplant, and heart procedures.',
      fil: 'Malaking pinansyal na proteksyon para sa malulubhang sakit tulad ng kanser, kidney transplant, at operasyon sa puso.',
    },
    quickView: {
      id: 'qv-z-benefits',
      title: { en: 'Z Benefits Packages for Catastrophic Illnesses', fil: 'Z Benefits Packages para sa Malulubhang Karamdaman' },
      summary: {
        en: 'Designed for conditions requiring prolonged hospitalization and high-cost treatment at PhilHealth-contracted Z Benefit hospitals.',
        fil: 'Idinisenyo para sa mga sakit na nangangailangan ng matagalang gamutan sa mga kontratadong Z Benefit hospital ng PhilHealth.',
      },
      sections: [
        {
          heading: { en: 'Covered Catastrophic Conditions', fil: 'Mga Sakop na Malulubhang Kondisyon' },
          items: [
            { en: 'Early-stage breast cancer, prostate cancer, cervical cancer, and acute lymphocytic leukemia in children.', fil: 'Early-stage breast cancer, prostate cancer, cervical cancer, at leukemia sa bata.' },
            { en: 'Kidney transplantation, coronary artery bypass graft (CABG), and heart valve repair.', fil: 'Kidney transplantation, coronary artery bypass graft (CABG), at heart valve repair.' },
            { en: 'Selected orthopedic implants, colon/rectum cancer, and peritoneal dialysis.', fil: 'Mga piling orthopedic implant, colon/rectum cancer, at peritoneal dialysis.' },
          ],
        },
        {
          heading: { en: 'How to Apply', fil: 'Paano Mag-apply' },
          items: [
            { en: 'Coordinate with the Z Benefit Coordinator at a PhilHealth-contracted tertiary hospital for pre-authorization.', fil: 'Makipag-ugnayan sa Z Benefit Coordinator sa kontratadong ospital para sa pre-authorization.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
    },
  },
  {
    id: 'sdg-benefits',
    title: {
      en: 'SUSTAINABLE DEVELOPMENT GOAL-RELATED BENEFITS',
      fil: 'MGA BENEPISYONG KAUGNAY NG SUSTAINABLE DEVELOPMENT GOALS',
    },
    summary: {
      en: 'Targeted public health packages covering TB-DOTS, Outpatient Malaria, HIV/AIDS treatment (OHAT), and Animal Bite Treatment.',
      fil: 'Mga paketeng pangkalusugan para sa TB-DOTS, Outpatient Malaria, gamutan sa HIV/AIDS (OHAT), at Animal Bite Treatment.',
    },
    quickView: {
      id: 'qv-sdg-benefits',
      title: { en: 'Sustainable Development Goal-Related Benefits', fil: 'Mga Benepisyong Kaugnay ng SDG' },
      summary: {
        en: 'Supports national public health priorities with dedicated treatment packages at accredited TB-DOTS, Animal Bite, and OHAT centers.',
        fil: 'Sumusuporta sa pambansang programa sa kalusugan sa mga akreditadong TB-DOTS, Animal Bite, at OHAT center.',
      },
      sections: [
        {
          heading: { en: 'Included Packages', fil: 'Mga Kasamang Pakete' },
          items: [
            { en: 'Outpatient HIV/AIDS Treatment (OHAT) Package.', fil: 'Outpatient HIV/AIDS Treatment (OHAT) Package.' },
            { en: 'TB-DOTS Package for intensive and maintenance phases.', fil: 'TB-DOTS Package para sa buong gamutan ng tuberculosis.' },
            { en: 'Animal Bite Treatment Package (post-exposure rabies prophylaxis).', fil: 'Animal Bite Treatment Package laban sa rabies.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
    },
  },
  {
    id: 'mental-health',
    title: {
      en: 'OUTPATIENT MENTAL HEALTH SERVICES',
      fil: 'SERBISYONG OUTPATIENT PARA SA KALUSUGANG PANGKAISIPAN',
    },
    summary: {
      en: 'Annual outpatient support covering psychiatric consultations, diagnostic evaluations, psychosocial support, and covered mental health medicines.',
      fil: 'Taunang suportang outpatient para sa konsultasyon sa psychiatrist, pagsusuri, psychosocial support, at mga sakop na gamot.',
    },
    quickView: {
      id: 'qv-mental-health',
      title: { en: 'Outpatient Mental Health Services', fil: 'Serbisyong Outpatient para sa Kalusugang Pangkaisipan' },
      summary: {
        en: 'Provides accessible outpatient mental health care for general and specialty mental health needs at accredited facilities.',
        fil: 'Nagbibigay ng abot-kayang serbisyo para sa kalusugang pangkaisipan sa mga akreditadong pasilidad.',
      },
      sections: [
        {
          heading: { en: 'Services Covered', fil: 'Mga Sakop na Serbisyo' },
          items: [
            { en: 'Initial assessment, follow-up consultations, and psychotherapy sessions.', fil: 'Paunang pagsusuri, follow-up na konsultasyon, at psychotherapy.' },
            { en: 'Diagnostic services and essential medicines prescribed by accredited specialists.', fil: 'Mga diagnostic test at mahahalagang gamot na inireseta ng espesyalista.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
    },
  },
  {
    id: 'yakap',
    title: {
      en: 'YAMAN NG KALUSUGAN PROGRAM (YAKAP)',
      fil: 'YAMAN NG KALUSUGAN PROGRAM (YAKAP)',
    },
    summary: {
      en: 'Primary care package providing free preventive consultations, health risk screening, essential laboratory tests, and primary care medicines.',
      fil: 'Pakete ng pangunahing pangangalaga para sa libreng konsultasyon, pagsusuri, laboratory test, at mga pangunahing gamot.',
    },
    quickView: {
      id: 'qv-yakap-benefit',
      title: { en: 'Yaman ng Kalusugan Program (YAKAP)', fil: 'Yaman ng Kalusugan Program (YAKAP)' },
      summary: {
        en: 'YAKAP empowers every PhilHealth member and Senior Citizen to choose a primary care clinic near home for proactive health care.',
        fil: 'Binibigyang-kakayahan ng YAKAP ang bawat miyembro at Senior Citizen na pumili ng primary care clinic malapit sa tahanan.',
      },
      sections: [
        {
          heading: { en: 'Core YAKAP Benefits', fil: 'Mga Pangunahing Benepisyo ng YAKAP' },
          items: [
            { en: 'Preventive check-ups and individualized health profiling.', fil: 'Mga preventive check-up at pagtatasa ng kalusugan.' },
            { en: 'Essential laboratory tests (such as CBC, urinalysis, fasting blood sugar, lipid profile) as ordered by your YAKAP doctor.', fil: 'Mahahalagang laboratory test (tulad ng CBC, urinalysis, blood sugar, lipid profile) ayon sa utos ng doktor.' },
            { en: 'Access to covered primary care medicines for chronic and acute illnesses.', fil: 'Mga pangunahing gamot para sa pangmatagalan at karaniwang karamdaman.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/benefits/',
    },
  },
];
