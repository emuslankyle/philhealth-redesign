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
    en: 'REPUBLIC OF THE PHILIPPINES | Philippine Health Insurance Corporation',
    fil: 'REPUBLIKA NG PILIPINAS | Philippine Health Insurance Corporation',
  },
  fontSizeLabel: { en: 'Text Size:', fil: 'Laki ng Teksto:' },
  fontCompactLabel: { en: 'Smaller text', fil: 'Mas maliit na teksto' },
  fontDefaultLabel: { en: 'Standard senior text', fil: 'Karaniwang teksto' },
  fontLargeLabel: { en: 'Larger text for easier reading', fil: 'Mas malaking teksto' },
  homeLogoAria: { en: 'PhilHealth Home Page', fil: 'Pangunahing Pahina ng PhilHealth' },
  searchLabel: { en: 'Search PhilHealth services, benefits, forms, or banks', fil: 'Maghanap ng serbisyo, benepisyo, pormularyo, o bangko' },
  searchPlaceholder: { en: 'Search', fil: 'Maghanap...' },
  searchClear: { en: 'Clear search', fil: 'Burahin ang paghahanap' },
  searchEmptyPrompt: {
    en: 'Try YAKAP, Senior Citizen, PMRF, or LandBank.',
    fil: 'Subukan ang YAKAP, Senior Citizen, PMRF, o LandBank.',
  },
  searchNoResults: {
    en: 'No matching PhilHealth topics found. Try "Senior", "YAKAP", "CF-1", or "LandBank".',
    fil: 'Walang nahanap na paksa. Subukan ang "Senior", "YAKAP", "CF-1", o "LandBank".',
  },
  menuButton: { en: 'Menu', fil: 'Menu' },
  closeMenu: { en: 'Close menu', fil: 'Isara ang menu' },
  quickView: { en: 'Quick View', fil: 'Tingnan ang Detalye' },
  closeModal: { en: 'Close', fil: 'Isara' },
  openOfficialSite: { en: 'Open on philhealth.gov.ph', fil: 'Buksan sa philhealth.gov.ph' },
  openPortalGuide: { en: 'Open Portal Guide', fil: 'Buksan ang Gabay' },
  askHenryPillTitle: { en: 'Chat with Henry', fil: 'Magtanong kay Henry' },
  askHenryPillSubtitle: { en: 'Ask Henry 24/7 Assistant', fil: 'Ask Henry 24/7 Katulong' },
  askHenryMinimize: { en: 'Minimize support bar', fil: 'Itago muna ang tulong' },
  askHenryRestore: { en: 'Chat with Henry', fil: 'Magtanong kay Henry' },
  askHenryDrawerTitle: { en: 'Ask Henry', fil: 'Ask Henry' },
  askHenryDrawerSubtitle: { en: '24/7 PhilHealth Virtual Assistant', fil: '24/7 Gabay sa PhilHealth' },
  chatTabLabel: { en: 'Chat', fil: 'Chat' },
  hotlineTabLabel: { en: 'Hotlines & Callback', fil: 'Hotline at Callback' },
  chatPlaceholder: {
    en: 'Ask about Senior 60+, YAKAP, banks, or forms...',
    fil: 'Magtanong tungkol sa Senior 60+, YAKAP, bangko, o form...',
  },
  chatSendLabel: { en: 'Send message', fil: 'Ipadala ang mensahe' },
  callHotlineNow: { en: 'Call 24/7 Hotline: (02) 866-225-88', fil: 'Tumawag sa 24/7 Hotline: (02) 866-225-88' },
  mobileHotlinesTitle: { en: '24/7 Mobile Hotlines (Call and Text)', fil: '24/7 Mobile Hotlines (Tawag at Text)' },
  copyNumber: { en: 'Copy', fil: 'Kopyahin' },
  copiedNumber: { en: 'Copied', fil: 'Nakopya' },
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
    en: '© 2026 Philippine Health Insurance Corporation. All rights reserved. COMP 013 HCI Group 8 Prototype.',
    fil: '© 2026 Philippine Health Insurance Corporation. Nakalaan ang lahat ng karapatan. COMP 013 HCI Group 8 Prototype.',
  },
};
