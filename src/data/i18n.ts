import type { LocalizedText } from './types';

export const navTabs: Array<{ id: string; path: string; label: LocalizedText }> = [
  { id: 'about', path: '/about', label: { en: 'About Us', fil: 'Tungkol sa Amin' } },
  { id: 'benefits', path: '/benefits', label: { en: 'Benefits', fil: 'Mga Benepisyo' } },
  { id: 'members', path: '/members', label: { en: 'Members', fil: 'Mga Miyembro' } },
  { id: 'partners', path: '/partners', label: { en: 'Partners', fil: 'Mga Katuwang' } },
  { id: 'online-services', path: '/online-services', label: { en: 'Online Services', fil: 'Serbisyong Online' } },
  { id: 'downloads', path: '/downloads', label: { en: 'Downloads', fil: 'Mga Dokumento' } },
  { id: 'transparency', path: '/transparency', label: { en: 'Transparency', fil: 'Transparensiya' } },
];

export const uiText = {
  skipToContent: { en: 'Skip to main content', fil: 'Lumaktaw sa pangunahing nilalaman' },
  republicLabel: {
    en: 'REPUBLIC OF THE PHILIPPINES | Official Citizen Portal of the Philippine Health Insurance Corporation',
    fil: 'REPUBLIKA NG PILIPINAS | Opisyal na Portal ng Philippine Health Insurance Corporation',
  },
  fontSizeLabel: { en: 'Text Size:', fil: 'Laki ng Teksto:' },
  fontCompactLabel: { en: 'Smaller text', fil: 'Mas maliit na teksto' },
  fontDefaultLabel: { en: 'Standard senior text', fil: 'Karaniwang teksto' },
  fontLargeLabel: { en: 'Larger text for easier reading', fil: 'Mas malaking teksto' },
  callChatButton: { en: '24/7 Click to Call/Chat', fil: '24/7 Tumawag o Mag-chat' },
  homeLogoAria: { en: 'PhilHealth Home Page', fil: 'Pangunahing Pahina ng PhilHealth' },
  searchLabel: { en: 'Search PhilHealth services, benefits, forms, or banks', fil: 'Maghanap ng serbisyo, benepisyo, pormularyo, o bangko' },
  searchPlaceholder: { en: 'Search benefits, Senior 60+, PMRF, LandBank...', fil: 'Maghanap: Senior 60+, YAKAP, PMRF, LandBank...' },
  searchClear: { en: 'Clear search', fil: 'Burahin ang paghahanap' },
  searchEmptyPrompt: {
    en: 'Type a topic such as YAKAP, Senior Citizen, PMRF, or LandBank to jump straight to it.',
    fil: 'Mag-type ng paksa tulad ng YAKAP, Senior Citizen, PMRF, o LandBank para mahanap agad.',
  },
  searchNoResults: {
    en: 'No matching PhilHealth topics found. Try searching "Senior", "YAKAP", "CF-1", or "LandBank".',
    fil: 'Walang nahanap na paksa. Subukang maghanap ng "Senior", "YAKAP", "CF-1", o "LandBank".',
  },
  menuButton: { en: 'Menu', fil: 'Menu' },
  closeMenu: { en: 'Close menu', fil: 'Isara ang menu' },
  quickView: { en: 'Quick View', fil: 'Tingnan ang Detalye' },
  closeModal: { en: 'Close', fil: 'Isara' },
  openOfficialSite: { en: 'Open on philhealth.gov.ph', fil: 'Buksan sa philhealth.gov.ph' },
  openPortalGuide: { en: 'Open Portal Guide', fil: 'Buksan ang Gabay' },
  askHenryPillTitle: { en: 'CLICK TO CALL OR CHAT', fil: 'TUMAWAG O MAG-CHAT' },
  askHenryPillSubtitle: { en: 'Ask Henry 24/7 Action Center', fil: 'Ask Henry 24/7 Action Center' },
  askHenryMinimize: { en: 'Minimize support bar', fil: 'Itago muna ang tulong' },
  askHenryRestore: { en: '24/7 Ask Henry Help', fil: '24/7 Tulong (Ask Henry)' },
  askHenryDrawerTitle: { en: 'Ask Henry 24/7 Action Center', fil: 'Ask Henry 24/7 Action Center' },
  askHenryDrawerIntro: {
    en: 'Need help checking your Senior Citizen coverage, hospital benefits, or nearest accredited clinic? Reach PhilHealth anytime without visiting a branch.',
    fil: 'Kailangan ng tulong sa Senior Citizen coverage, benepisyo sa ospital, o akreditadong klinika? Makipag-ugnayan sa PhilHealth kahit anong oras nang hindi pumupunta sa sangay.',
  },
  callHotlineNow: { en: 'Call 24/7 Hotline: (02) 866-225-88', fil: 'Tumawag sa 24/7 Hotline: (02) 866-225-88' },
  mobileHotlinesTitle: { en: '24/7 Mobile Hotlines (Call and Text)', fil: '24/7 Mobile Hotlines (Tawag at Text)' },
  copyNumber: { en: 'Copy', fil: 'Kopyahin' },
  copiedNumber: { en: 'Copied', fil: 'Nakopya' },
  quickAnswersTitle: { en: 'Common Questions (Tap for Instant Answer)', fil: 'Mga Karaniwang Tanong (Pindutin para sa Sagot)' },
  callbackTitle: { en: 'Request a Callback (8:00 AM to 8:00 PM Daily)', fil: 'Humiling ng Callback (8:00 AM hanggang 8:00 PM Araw-araw)' },
  callbackNote: {
    en: 'Ask the agent for details to verify that the callback is officially from PhilHealth.',
    fil: 'Humingi ng detalye sa ahente upang matiyak na ang callback ay opisyal na mula sa PhilHealth.',
  },
  callbackNameLabel: { en: 'Full Name', fil: 'Buong Pangalan' },
  callbackPhoneLabel: { en: 'Mobile Number (11 digits, e.g. 09171234567)', fil: 'Numero ng Cellphone (11 digits, hal. 09171234567)' },
  callbackTopicLabel: { en: 'How can we help you?', fil: 'Paano kami makakatulong?' },
  callbackSubmit: { en: 'Send Callback Request', fil: 'Ipadala ang Hiling na Callback' },
  callbackSuccess: {
    en: 'Callback request recorded for this prototype session. For live assistance right now, please call (02) 866-225-88.',
    fil: 'Naitala ang hiling na callback para sa prototype na ito. Para sa agarang tulong ngayon, tumawag sa (02) 866-225-88.',
  },
  callbackErrorSummary: {
    en: 'Please fix the highlighted fields before sending your request.',
    fil: 'Pakitama ang mga minarkahang bahagi bago ipadala ang hiling.',
  },
  callbackNameError: {
    en: 'Please enter your full name.',
    fil: 'Pakilagay ang iyong buong pangalan.',
  },
  callbackPhoneError: {
    en: 'Please enter a valid 11-digit Philippine mobile number starting with 09.',
    fil: 'Pakilagay ang tamang 11-digit na numero ng cellphone na nagsisimula sa 09.',
  },
  footerAbout: {
    en: 'The Philippine Health Insurance Corporation (PhilHealth) administers the National Health Insurance Program to provide accessible, affordable, and quality health care coverage for every Filipino.',
    fil: 'Ang Philippine Health Insurance Corporation (PhilHealth) ang nangangasiwa sa National Health Insurance Program upang maghatid ng abot-kaya at de-kalidad na segurong pangkalusugan para sa bawat Pilipino.',
  },
  footerQuickLinks: { en: 'Portal Sections', fil: 'Mga Seksyon ng Portal' },
  footerContactHeading: { en: '24/7 Action Center & Main Office', fil: '24/7 Action Center at Punong Tanggapan' },
  footerSocialHeading: { en: 'Official Social Media', fil: 'Opisyal na Social Media' },
  footerCopyright: {
    en: '© 2025 PHILIPPINE HEALTH INSURANCE CORPORATION | COMP 013 HCI Group 8 Interactive Prototype (Front-End Only)',
    fil: '© 2025 PHILIPPINE HEALTH INSURANCE CORPORATION | COMP 013 HCI Group 8 Interaktibong Prototype (Front-End Lamang)',
  },
};
