import { benefitPackages } from './benefits';
import { downloadForms } from './downloads';
import { homeHero } from './home';
import { memberCategories } from './members';
import type { LocalizedText, QuickViewContent } from './types';

export interface ChatAction {
  label: LocalizedText;
  route?: string;
  quickView?: QuickViewContent;
}

export interface ChatReply {
  text: LocalizedText;
  actions?: ChatAction[];
}

export const starterPrompts: LocalizedText[] = [
  { en: 'How do Senior Citizens 60+ register?', fil: 'Paano magparehistro ang Senior Citizen 60+?' },
  { en: 'What does YAKAP cover?', fil: 'Ano ang sakop ng YAKAP?' },
  { en: 'Where can I pay at a bank?', fil: 'Saang bangko puwedeng magbayad?' },
  { en: 'Which form do I need (PMRF / CF-1)?', fil: 'Anong form ang kailangan (PMRF / CF-1)?' },
  { en: 'Hospital & dialysis benefits', fil: 'Benepisyo sa ospital at dialysis' },
];

export const initialBotGreeting: LocalizedText = {
  en: 'Hello! I am Henry, your 24/7 PhilHealth assistant. Ask me anything about Senior Citizen 60+ coverage, YAKAP clinics, hospital benefits, bank payments, or forms.',
  fil: 'Kumusta! Ako si Henry, ang iyong 24/7 gabay sa PhilHealth. Magtanong tungkol sa Senior Citizen 60+, klinika ng YAKAP, benepisyo sa ospital, bayad sa bangko, o mga pormularyo.',
};

export function generateHenryReply(rawInput: string): ChatReply {
  const q = rawInput.trim().toLowerCase();

  if (!q) {
    return { text: initialBotGreeting };
  }

  // Senior Citizens 60+ / OSCA / PBEF
  if (/(senior|lola|lolo|osca|pbef|10645|matanda|60\+|no balance|nbb)/.test(q)) {
    const seniorCat = memberCategories.find((m) => m.id === 'senior-citizens');
    const pmrf = downloadForms.find((f) => f.id === 'pmrf');
    return {
      text: {
        en: 'Filipino Senior Citizens aged 60+ have automatic lifetime PhilHealth coverage under R.A. 10645 with no monthly premiums. Bring your OSCA Senior Citizen ID to the hospital PhilHealth desk to get your PBEF, or submit a PMRF with your OSCA ID to register.',
        fil: 'Ang mga Pilipinong Senior Citizen na 60+ ay may awtomatikong sakop habambuhay sa ilalim ng R.A. 10645 nang walang buwanang hulog. Dalhin ang iyong OSCA ID sa PhilHealth desk ng ospital para sa PBEF, o magsumite ng PMRF kasama ang OSCA ID para magparehistro.',
      },
      actions: [
        ...(seniorCat ? [{ label: { en: 'Open Senior 60+ Steps', fil: 'Buksan ang Gabay sa Senior 60+' }, quickView: seniorCat.quickView }] : []),
        ...(pmrf ? [{ label: { en: 'Preview PMRF Form', fil: 'Tingnan ang PMRF Form' }, quickView: pmrf.quickView }] : []),
        { label: { en: 'Go to Members Page', fil: 'Pumunta sa Mga Miyembro' }, route: '/members' },
      ],
    };
  }

  // YAKAP / Konsulta / Primary Care
  if (/(yakap|konsulta|checkup|check-up|preventive|primary care|clinic|klinika|gamot|medicine)/.test(q)) {
    return {
      text: {
        en: 'PhilHealth YAKAP (Yaman ng Kalusugan Program) gives members and Senior Citizens free preventive check-ups, essential laboratory tests, and covered primary care medicines at accredited YAKAP clinics.',
        fil: 'Ang PhilHealth YAKAP (Yaman ng Kalusugan Program) ay nagbibigay ng libreng check-up, mahahalagang laboratory test, at mga pangunahing gamot sa akreditadong klinika ng YAKAP.',
      },
      actions: [
        { label: { en: 'Open YAKAP Details', fil: 'Tingnan ang Detalye ng YAKAP' }, quickView: homeHero.quickView },
        { label: { en: 'See YAKAP Form', fil: 'Tingnan ang YAKAP Form' }, route: '/downloads' },
      ],
    };
  }

  // Collecting Partners / Banks / Payment / OFW
  if (/(bank|bangko|pay|bayad|landbank|unionbank|camalig|bank one|commerce|dbp|ventaja|ofw|remit|hulog|contribution|spa)/.test(q)) {
    return {
      text: {
        en: 'You can pay contributions over-the-counter or online via LandBank, Bank One Savings, Camalig Bank, and UnionBank (Local), or Bank of Commerce, DBP, and Ventaja (Overseas/OFW). Bring your 12-digit PhilHealth PIN or SPA.',
        fil: 'Puwedeng magbayad sa LandBank, Bank One Savings, Camalig Bank, at UnionBank (Lokal), o sa Bank of Commerce, DBP, at Ventaja (Overseas/OFW). Ihanda ang iyong 12-digit PhilHealth PIN o SPA.',
      },
      actions: [
        { label: { en: 'View Official Bank Logos & Steps', fil: 'Tingnan ang Mga Bangko at Hakbang' }, route: '/partners/collecting' },
        { label: { en: 'Open SPA Generator Guide', fil: 'Gabay sa SPA Generator' }, route: '/online-services' },
      ],
    };
  }

  // Benefits / Hospital / Dialysis / Z-Benefits / Mental Health
  if (/(benefit|benepisyo|hospital|ospital|inpatient|outpatient|dialysis|hemodialysis|cancer|heart|kidney|z benefit|z-benefit|mental|sdg|tb|hiv)/.test(q)) {
    const inpatient = benefitPackages.find((b) => b.id === 'inpatient');
    const zBenefits = benefitPackages.find((b) => b.id === 'z-benefits');
    return {
      text: {
        en: 'PhilHealth covers Inpatient hospital bills (All Case Rates), Outpatient procedures (including up to 156 hemodialysis sessions), Z-Benefits for catastrophic illnesses, SDG packages, Mental Health care, and YAKAP.',
        fil: 'Sakop ng PhilHealth ang bayarin sa ospital (Inpatient All Case Rates), Outpatient (kasama ang hanggang 156 hemodialysis sessions), Z-Benefits para sa malulubhang sakit, SDG, Mental Health, at YAKAP.',
      },
      actions: [
        ...(inpatient ? [{ label: { en: 'Inpatient Coverage', fil: 'Sakop sa Pagkakaospital' }, quickView: inpatient.quickView }] : []),
        ...(zBenefits ? [{ label: { en: 'Z-Benefits List', fil: 'Listahan ng Z-Benefits' }, quickView: zBenefits.quickView }] : []),
        { label: { en: 'Browse All 6 Benefits', fil: 'Tingnan Lahat ng Benepisyo' }, route: '/benefits' },
      ],
    };
  }

  // Forms & Downloads
  if (/(form|pormularyo|pdf|pmrf|cf-1|cf1|cf-2|cf2|er1|er2|download|claim)/.test(q)) {
    const cf1 = downloadForms.find((f) => f.id === 'cf-1');
    return {
      text: {
        en: 'All official PhilHealth forms (PMRF, CF-1, CF-2, ER1, ER2, and YAKAP Selection Form) are ready on the Downloads page with plain-language previews before you download the PDF.',
        fil: 'Lahat ng opisyal na form (PMRF, CF-1, CF-2, ER1, ER2, at YAKAP Selection Form) ay nasa pahina ng Mga Dokumento na may gabay bago i-download ang PDF.',
      },
      actions: [
        ...(cf1 ? [{ label: { en: 'Preview CF-1 Claim Form', fil: 'Tingnan ang CF-1 Form' }, quickView: cf1.quickView }] : []),
        { label: { en: 'Open Downloads Page', fil: 'Buksan ang Mga Dokumento' }, route: '/downloads' },
      ],
    };
  }

  // Online Services / Portal / MDR / PIN
  if (/(portal|online|eprs|eges|ecrs|mdr|pin|record|verify|check)/.test(q)) {
    return {
      text: {
        en: 'Use the Member Portal under Online Services to check your PIN, print your Member Data Record (MDR), verify contributions, or choose a YAKAP clinic. Employers can use EPRS to remit monthly premiums.',
        fil: 'Gamitin ang Member Portal sa Serbisyong Online upang tingnan ang iyong PIN, mag-print ng MDR, suriin ang hulog, o pumili ng klinikang YAKAP.',
      },
      actions: [
        { label: { en: 'Open Online Services', fil: 'Buksan ang Serbisyong Online' }, route: '/online-services' },
      ],
    };
  }

  // Hotlines / Contact / Address / Refund
  if (/(hotline|call|tawag|number|smart|globe|pasig|address|email|callback|refund|unclaimed|reklamo|support|help|tulong)/.test(q)) {
    return {
      text: {
        en: 'You can reach PhilHealth 24/7 at (02) 866-225-88, Smart (0998-857-2957 / 0968-865-4670), or Globe (0917-127-5987 / 0917-110-9812). Main office: Citystate Centre, 709 Shaw Boulevard, Pasig City. You can also switch to the "Hotlines & Callback" tab above.',
        fil: 'Makakatawag sa PhilHealth 24/7 sa (02) 866-225-88, Smart (0998-857-2957 / 0968-865-4670), o Globe (0917-127-5987 / 0917-110-9812). Punong tanggapan: Citystate Centre, 709 Shaw Boulevard, Pasig City.',
      },
      actions: [
        { label: { en: 'View Contact & History', fil: 'Tingnan ang Tungkol sa Amin' }, route: '/about' },
      ],
    };
  }

  // Greetings / Gratitude
  if (/^(hi|hello|hey|good |kumusta|kamusta|mabuhay|salamat|thank)/.test(q)) {
    return {
      text: {
        en: 'You are welcome! Tell me what you need help with today, for example: "Senior Citizen OSCA steps", "YAKAP check-ups", "LandBank payment", or "PMRF form".',
        fil: 'Walang anuman! Sabihin lang kung ano ang kailangan mo ngayon, halimbawa: "Senior Citizen OSCA", "benepisyo ng YAKAP", "bayad sa LandBank", o "PMRF form".',
      },
    };
  }

  // Helpful fallback
  return {
    text: {
      en: 'I want to make sure I give you the right PhilHealth info. Try asking about "Senior Citizen 60+", "YAKAP clinics", "hospital benefits", "collecting banks", or "PMRF / CF-1 forms", or call our 24/7 hotline at (02) 866-225-88.',
      fil: 'Gusto kong ibigay ang tamang impormasyon ng PhilHealth para sa iyo. Subukang itanong ang "Senior Citizen 60+", "klinika ng YAKAP", "benepisyo sa ospital", "mga bangko", o "PMRF / CF-1", o tumawag sa 24/7 hotline (02) 866-225-88.',
    },
    actions: [
      { label: { en: 'View All Benefits', fil: 'Tingnan Lahat ng Benepisyo' }, route: '/benefits' },
      { label: { en: 'Senior Citizen Guide', fil: 'Gabay sa Senior Citizen' }, route: '/members' },
    ],
  };
}
