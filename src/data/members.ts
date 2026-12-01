import type { MemberCategory } from './types';

export const memberCategories: MemberCategory[] = [
  // Direct Contributors (5 cards in exact PDF order)
  {
    id: 'gov-private',
    group: 'direct',
    iconKey: 'employees',
    imageSrc: 'assets/members/gov-private.png',
    imageAlt: { en: 'Government and Private Employees official PhilHealth graphic', fil: 'Opisyal na larawan ng Government at Private Employees' },
    imageWidth: 355,
    imageHeight: 160,
    title: {
      en: 'Government & Private Employees',
      fil: 'Mga Empleyado sa Gobyerno at Pribado',
    },
    summary: {
      en: 'Workers in the government and private sectors who have established employee-employer relations.',
      fil: 'Mga manggagawa sa gobyerno at pribadong sektor na may pormal na relasyon ng empleyado at employer.',
    },
    quickView: {
      id: 'qv-gov-private',
      title: {
        en: 'Government and Private Employees',
        fil: 'Mga Empleyado sa Gobyerno at Pribado',
      },
      subtitle: { en: 'Direct Contributors', fil: 'Mga Direct Contributor' },
      summary: {
        en: 'Workers in the government and private sectors who have established employee-employer relations are qualified under this program.',
        fil: 'Kwalipikado sa programang ito ang mga manggagawa sa gobyerno at pribadong sektor na may relasyon ng empleyado at employer.',
      },
      sections: [
        {
          heading: { en: 'Who are Qualified?', fil: 'Sino ang mga Kwalipikado?' },
          items: [
            {
              term: { en: 'Government Employee', fil: 'Empleyado ng Gobyerno' },
              detail: {
                en: 'An employee of the government who renders services in any of the government branches, military or police force, political subdivisions, agencies or instrumentalities, including government-owned and-controlled corporations, financial institutions with original charter, Constitutional Commissions, occupying either an elective or appointive position, regardless of status of appointment.',
                fil: 'Empleyadong naglilingkod sa alinmang sangay ng pamahalaan, militar o pulisya, lokal na pamahalaan, ahensya, GOCC, institusyong pinansyal na may orihinal na tsarter, o Komisyong Konstitusyonal, halal man o itinalaga.',
              },
            },
            {
              term: { en: 'Private Employee (Philippines-based)', fil: 'Pribadong Empleyado (nakabase sa Pilipinas)' },
              detail: {
                en: 'Employees of corporations, partnerships, or single proprietorships, NGOs, cooperatives, non-profit organizations, social, civic, professional, or charitable institutions organized and based in the Philippines, including foreign-owned entities.',
                fil: 'Mga empleyado ng korporasyon, partnership, single proprietorship, NGO, kooperatiba, at mga organisasyong nakabase sa Pilipinas, kabilang ang pag-aari ng dayuhan.',
              },
            },
            {
              term: { en: 'Foreign Governments & International Organizations', fil: 'Dayuhang Pamahalaan at Pandaigdigang Organisasyon' },
              detail: {
                en: 'Filipino employees of foreign governments or international organizations with quasi-state status based in the Philippines, or foreign business organizations based abroad, that entered into an agreement with PhilHealth.',
                fil: 'Mga Pilipinong empleyado ng dayuhang pamahalaan, pandaigdigang organisasyon sa Pilipinas, o dayuhang negosyo sa abroad na may kasunduan sa PhilHealth.',
              },
            },
            {
              detail: {
                en: 'All other workers rendering services in government or private offices, such as project-based contractors.',
                fil: 'Lahat ng iba pang manggagawang nagbibigay ng serbisyo sa tanggapan ng gobyerno o pribado, tulad ng project-based contractors.',
              },
            },
            {
              detail: {
                en: 'Owners of Micro Enterprises and Owners of Small, Medium, and Large Enterprises.',
                fil: 'Mga may-ari ng Micro, Small, Medium, at Large Enterprises.',
              },
            },
            {
              term: { en: 'Household Help', fil: 'Kasambahay' },
              detail: {
                en: 'As defined in Republic Act No. 10361 or the "Kasambahay Law", and Family Drivers.',
                fil: 'Ayon sa Republic Act No. 10361 o "Kasambahay Law", at mga Family Driver.',
              },
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/formal/',
      officialLabel: { en: 'View Formal Economy on philhealth.gov.ph', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'self-earning',
    group: 'direct',
    iconKey: 'self-earning',
    imageSrc: 'assets/members/self-earning.png',
    imageAlt: { en: 'Self-Earning Individuals or Professional Practitioners official PhilHealth graphic', fil: 'Opisyal na larawan ng Self-Earning Individuals o Professional Practitioners' },
    imageWidth: 355,
    imageHeight: 160,
    title: {
      en: 'Self-Earning Individuals or Professional Practitioners',
      fil: 'Mga Self-Earning Individual o Propesyonal na Praktisyuner',
    },
    summary: {
      en: 'Individuals who work for themselves and act as both employer and employee, including licensed practitioners and informal sector earners.',
      fil: 'Mga indibidwal na nagtatrabaho para sa sarili, kabilang ang mga propesyonal, negosyante, at manggagawa sa impormal na sektor.',
    },
    quickView: {
      id: 'qv-self-earning',
      title: {
        en: 'Self-Earning Individuals or Professional Practitioners',
        fil: 'Mga Self-Earning Individual o Propesyonal na Praktisyuner',
      },
      subtitle: { en: 'Direct Contributors (Informal Economy)', fil: 'Mga Direct Contributor (Informal Economy)' },
      summary: {
        en: 'Those who work for themselves and are therefore both the employer and employee are qualified under this program (as listed on philhealth.gov.ph/members/informal/member.php). Note: Under R.A. 11223 and PhilHealth Circular No. 2026-0011, Overseas Filipino Workers (OFWs) also have their own dedicated registration and payment guidelines.',
        fil: 'Kwalipikado ang mga nagtatrabaho para sa sarili kung saan sila mismo ang employer at empleyado (mula sa opisyal na pahina ng PhilHealth Informal Economy). Paalala: Ang mga OFW ay may nakahiwalay na gabay sa ilalim ng Circular No. 2026-0011.',
      },
      sections: [
        {
          heading: { en: 'Who are Qualified?', fil: 'Sino ang mga Kwalipikado?' },
          items: [
            {
              term: { en: 'Self-Earning Individuals', fil: 'Self-Earning Individuals' },
              detail: {
                en: 'Individuals who render services or sell goods as a means of livelihood outside of an employer-employee relationship or as a career. These include professional practitioners such as doctors, lawyers, engineers, artists, architects, businesspersons, entrepreneurs, performers, news correspondents, professional athletes, coaches, trainers, and similar individuals.',
                fil: 'Mga indibidwal na nagbebenta ng produkto o nagbibigay ng serbisyo nang walang employer, kabilang ang mga doktor, abogado, inhinyero, artista, arkitekto, negosyante, atleta, coach, at iba pang propesyonal.',
              },
            },
            {
              term: { en: 'Informal Sector', fil: 'Impormal na Sektor' },
              detail: {
                en: 'Includes street hawkers, market vendors, pedicab and tricycle drivers, small construction workers, and home-based industries and services.',
                fil: 'Kabilang ang mga nagtitinda sa palengke at kalsada, drayber ng pedicab at traysikel, maliliit na manggagawa sa konstruksyon, at home-based industries.',
              },
            },
            {
              term: { en: 'Migrant Workers (Official Informal Economy Listing)', fil: 'Migrant Workers (Opisyal na Listahan)' },
              detail: {
                en: 'Documented or undocumented Filipinos who are engaged in a remunerated activity in another country of which they are not citizens (see also the Overseas Filipino Workers category for R.A. 11223 and Circular No. 2026-0011 rules).',
                fil: 'Mga dokumentado o di-dokumentadong Pilipino na nagtatrabaho sa ibang bansa (tingnan din ang kategoryang OFW para sa R.A. 11223 at Circular No. 2026-0011).',
              },
            },
            {
              term: { en: 'Filipinos With Dual Citizenship', fil: 'Mga Pilipinong may Dual Citizenship' },
              detail: {
                en: 'Filipinos who are also citizens of other countries.',
                fil: 'Mga Pilipinong mamamayan din ng ibang bansa.',
              },
            },
            {
              term: { en: 'Naturalized Filipino Citizens', fil: 'Mga Naturalized Filipino Citizen' },
              detail: {
                en: 'Those who have become Filipino citizens through naturalization as governed by Commonwealth Act No. 473 or the Revised Naturalization Law.',
                fil: 'Mga naging mamamayang Pilipino sa pamamagitan ng naturalization sa ilalim ng Commonwealth Act No. 473.',
              },
            },
            {
              term: { en: 'Citizens of Other Countries Working and/or Residing in the Philippines', fil: 'Mga Dayuhang Nagtatrabaho o Naninirahan sa Pilipinas' },
              detail: {
                en: 'Foreign citizens with valid working permits and/or Alien Certificate of Registrations (ACRs), working and/or residing in the Philippines.',
                fil: 'Mga dayuhan na may valid working permit at/o Alien Certificate of Registration (ACR) na nagtatrabaho o naninirahan sa Pilipinas.',
              },
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/informal/member.php',
      officialLabel: { en: 'View Official Informal Economy Page', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'kasambahay',
    group: 'direct',
    iconKey: 'kasambahay',
    imageSrc: 'assets/members/kasambahay.png',
    imageAlt: { en: 'Kasambahay official PhilHealth graphic', fil: 'Opisyal na larawan ng Kasambahay' },
    imageWidth: 355,
    imageHeight: 160,
    title: {
      en: 'Kasambahay',
      fil: 'Kasambahay',
    },
    summary: {
      en: 'Domestic workers under Republic Act No. 10361 (Batas Kasambahay) entitled to mandatory PhilHealth coverage as Direct Contributors.',
      fil: 'Mga kasambahay sa ilalim ng Republic Act No. 10361 (Batas Kasambahay) na may sapilitang sakop bilang Direct Contributor.',
    },
    quickView: {
      id: 'qv-kasambahay',
      title: { en: 'Kasambahay', fil: 'Kasambahay' },
      subtitle: { en: 'Republic Act No. 10361 (Batas Kasambahay)', fil: 'Republic Act No. 10361 (Batas Kasambahay)' },
      summary: {
        en: 'Under Republic Act No. 10361 (Domestic Workers Act or Batas Kasambahay), any person engaged in domestic work within an employment relationship, whether on a live-in or live-out arrangement, is qualified for mandatory PhilHealth coverage as a Direct Contributor.',
        fil: 'Sa ilalim ng Republic Act No. 10361 (Batas Kasambahay), ang sinumang nagtatrabaho sa sambahayan (live-in man o live-out) ay sakop ng PhilHealth bilang Direct Contributor.',
      },
      sections: [
        {
          heading: { en: 'Who are Qualified?', fil: 'Sino ang mga Kwalipikado?' },
          items: [
            {
              term: { en: 'General Househelp', fil: 'General Househelp' },
              detail: {
                en: 'An all-around domestic worker who handles daily household chores, cleaning, errands, and general home upkeep.',
                fil: 'Kasambahay na gumagawa ng pang-araw-araw na gawaing-bahay, paglilinis, at pag-aalaga ng tahanan.',
              },
            },
            {
              term: { en: 'Yaya (Nanny)', fil: 'Yaya (Nanny)' },
              detail: {
                en: 'A domestic worker employed primarily to care for, supervise, and attend to the needs of children or infants in the household.',
                fil: 'Kasambahay na pangunahing nag-aalaga at nagbabantay sa mga bata o sanggol sa tahanan.',
              },
            },
            {
              term: { en: 'Cook', fil: 'Tagapagluto (Cook)' },
              detail: {
                en: 'A domestic worker responsible for meal preparation, cooking, and kitchen maintenance for the household.',
                fil: 'Kasambahay na naghahanda at nagluluto ng pagkain at nag-aalaga ng kusina ng sambahayan.',
              },
            },
            {
              term: { en: 'Gardener', fil: 'Hardinero (Gardener)' },
              detail: {
                en: 'A domestic worker who tends to the household’s garden, plants, lawn, and outdoor premises.',
                fil: 'Kasambahay na nag-aalaga ng hardin, halaman, at bakuran ng tahanan.',
              },
            },
            {
              term: { en: 'Laundry Person', fil: 'Labandera / Labandero' },
              detail: {
                en: 'A domestic worker whose primary duty is washing, drying, ironing, and caring for household garments and linens.',
                fil: 'Kasambahay na pangunahing naglalaba, namamalantsa, at nag-aalaga ng mga damit ng sambahayan.',
              },
            },
            {
              term: { en: 'Other Regular Domestic Workers', fil: 'Iba Pang Regular na Kasambahay' },
              detail: {
                en: 'Any person who regularly performs domestic tasks for a single household on an occupational basis (whether live-in or live-out).',
                fil: 'Sinumang regular na gumagawa ng gawaing-bahay para sa iisang sambahayan (live-in man o live-out).',
              },
            },
          ],
        },
        {
          heading: { en: 'Excluded from Kasambahay (Classified Under Other Categories)', fil: 'Hindi Kasama sa Kasambahay (Ibang Kategorya)' },
          items: [
            {
              term: { en: 'Family Drivers', fil: 'Mga Family Driver' },
              detail: {
                en: 'Covered under the regular Employed Sector (Formal Employment) rather than R.A. 10361.',
                fil: 'Sakop ng regular na Employed Sector (Formal Employment) at hindi ng R.A. 10361.',
              },
            },
            {
              term: { en: 'Service Providers', fil: 'Mga Service Provider' },
              detail: {
                en: 'Workers hired through manpower agencies or as independent contractors without a direct household employer-employee relationship.',
                fil: 'Mga manggagawang kinuha sa manpower agency o bilang independent contractor na walang direktang relasyon sa amo.',
              },
            },
            {
              term: { en: 'Occasional / Sporadic Workers', fil: 'Paminsan-minsang Manggagawa' },
              detail: {
                en: 'Individuals who perform household tasks irregularly and not on an occupational basis.',
                fil: 'Mga gumagawa ng gawaing-bahay nang paminsan-minsan lamang at hindi regular na hanapbuhay.',
              },
            },
            {
              term: { en: 'Children under Foster Family Arrangement', fil: 'Mga Bata sa ilalim ng Foster Family Arrangement' },
              detail: {
                en: 'Minors living with a foster family receiving support in exchange for light household chores.',
                fil: 'Mga menor de edad na naninirahan sa foster family na tumatanggap ng suporta kapalit ng magagaan na gawaing-bahay.',
              },
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/formal/',
      officialLabel: { en: 'View Kasambahay Guidelines', fil: 'Tingnan ang Gabay sa philhealth.gov.ph' },
    },
  },
  {
    id: 'lifetime',
    group: 'direct',
    iconKey: 'lifetime',
    imageSrc: 'assets/members/lifetime.png',
    imageAlt: { en: 'Lifetime Members official PhilHealth graphic', fil: 'Opisyal na larawan ng Lifetime Members' },
    imageWidth: 355,
    imageHeight: 160,
    title: {
      en: 'Lifetime Members',
      fil: 'Mga Lifetime Member',
    },
    subtitle: {
      en: 'Retired, at least 60 years old, with 120 months of contributions',
      fil: 'Retirado, hindi bababa sa 60 taong gulang, at may 120 buwang kontribusyon',
    },
    summary: {
      en: 'Members who have reached retirement age and completed at least 120 monthly premium contributions for continuous coverage without further monthly payments.',
      fil: 'Mga miyembrong umabot sa edad ng pagreretiro at nakakumpleto ng 120 buwanang kontribusyon para sa tuloy-tuloy na sakop nang walang buwanang hulog.',
    },
    quickView: {
      id: 'qv-lifetime',
      title: {
        en: 'Lifetime Members: retired, at least 60 years old, with 120 months of contributions',
        fil: 'Mga Lifetime Member: retirado, hindi bababa sa 60 taong gulang, at may 120 buwang kontribusyon',
      },
      subtitle: { en: 'R.A. 7875 (as amended by R.A. 10606) & R.A. 11223', fil: 'R.A. 7875 (sinusugan ng R.A. 10606) at R.A. 11223' },
      summary: {
        en: 'Under Republic Act No. 7875 (as amended by R.A. 10606) and the Universal Health Care Act (R.A. 11223), members who have reached the required retirement age and completed at least 120 monthly premium contributions are entitled to continuous PhilHealth coverage without paying further monthly contributions.',
        fil: 'Sa ilalim ng R.A. 7875 (sinusugan ng R.A. 10606) at Universal Health Care Act (R.A. 11223), ang mga miyembrong umabot sa takdang edad ng pagreretiro at nakabayad ng hindi bababa sa 120 buwanang hulog ay may patuloy na sakop nang hindi na nagbabayad buwan-buwan.',
      },
      sections: [
        {
          heading: { en: 'Who are Qualified?', fil: 'Sino ang mga Kwalipikado?' },
          items: [
            {
              term: { en: 'Regular Retirees / Seniors (Aged 60 and Above)', fil: 'Regular na Retirado / Seniors (60 Taong Gulang Pataas)' },
              detail: {
                en: 'Individuals aged 60 years and above who have paid at least 120 monthly contributions with PhilHealth and the former Medicare Programs of SSS or GSIS.',
                fil: 'Mga indibidwal na 60 taong gulang pataas na nakapagbayad ng hindi bababa sa 120 buwanang kontribusyon sa PhilHealth at dating Medicare ng SSS o GSIS.',
              },
            },
            {
              term: { en: 'Uniformed Personnel (Aged 56 and Above)', fil: 'Uniformed Personnel (56 Taong Gulang Pataas)' },
              detail: {
                en: 'Retired uniformed personnel aged 56 years and above who have paid at least 120 monthly contributions with PhilHealth and the former Medicare Programs of SSS or GSIS.',
                fil: 'Mga retiradong uniformed personnel na 56 taong gulang pataas na may hindi bababa sa 120 buwanang hulog sa PhilHealth at dating Medicare ng SSS o GSIS.',
              },
            },
            {
              term: { en: 'SSS Underground Miner-Retirees (Aged 50 and Above)', fil: 'SSS Underground Miner-Retirees (50 Taong Gulang Pataas)' },
              detail: {
                en: 'Retired underground mine workers under SSS aged 50 years and above who have paid at least 120 monthly contributions with PhilHealth and the former Medicare Programs of SSS or GSIS.',
                fil: 'Mga retiradong underground mine workers sa ilalim ng SSS na 50 taong gulang pataas na may hindi bababa sa 120 buwanang hulog.',
              },
            },
            {
              term: { en: 'Pre-1995 SSS and GSIS Pensioners', fil: 'Pre-1995 SSS at GSIS Pensioners' },
              detail: {
                en: 'Individuals who were already SSS or GSIS pensioners prior to March 4, 1995 (the effectivity of the National Health Insurance Act).',
                fil: 'Mga indibidwal na pensioner na ng SSS o GSIS bago pa ang Marso 4, 1995 (ang pagkabisa ng National Health Insurance Act).',
              },
            },
          ],
        },
        {
          heading: { en: 'Related / Separate Categories (Not Lifetime Members)', fil: 'Kaugnay na Kategorya (Hindi Lifetime Member)' },
          items: [
            {
              term: { en: 'Early Retirees Below Age 60 (with 120+ Contributions)', fil: 'Mga Maagang Nagretiro na Wala Pang 60 Taong Gulang' },
              detail: {
                en: 'Members who have already completed 120 monthly contributions but have not yet reached age 60 (or 56 for uniformed personnel / 50 for underground miners) must continue paying premiums as Self-Earning / Individually Paying Members until they reach the qualifying age.',
                fil: 'Kailangan munang magpatuloy sa pagbabayad bilang Self-Earning Member hanggang sa umabot sa takdang edad ng pagreretiro.',
              },
            },
            {
              term: { en: 'Senior Citizens Without 120 Contributions', fil: 'Mga Senior Citizen na Walang 120 Buwang Hulog' },
              detail: {
                en: 'Filipinos aged 60 and above who have not completed 120 monthly contributions are covered separately under the mandatory Senior Citizens category (Indirect Contributors subsidized by the national government) rather than as Lifetime Members.',
                fil: 'Sakop sila nang hiwalay sa kategoryang Senior Citizens (Indirect Contributors na sagot ng pamahalaan) sa ilalim ng R.A. 10645.',
              },
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/lifetime/',
      officialLabel: { en: 'View Lifetime Members on philhealth.gov.ph', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'ofw',
    group: 'direct',
    iconKey: 'ofw',
    imageSrc: 'assets/members/ofw.png',
    imageAlt: { en: 'Overseas Filipino Workers official PhilHealth graphic', fil: 'Opisyal na larawan ng Overseas Filipino Workers' },
    imageWidth: 355,
    imageHeight: 160,
    title: {
      en: 'Overseas Filipino Workers (OFWs)',
      fil: 'Overseas Filipino Workers (OFWs)',
    },
    summary: {
      en: 'Land-based and sea-based Filipino migrant workers, dual citizens, and Filipinos living abroad entitled to continuous coverage in the Philippines and overseas.',
      fil: 'Mga OFW sa lupa at dagat, dual citizens, at mga Pilipinong naninirahan sa abroad na may patuloy na sakop sa Pilipinas at ibang bansa.',
    },
    quickView: {
      id: 'qv-ofw',
      title: {
        en: 'Overseas Filipino Workers (OFWs)',
        fil: 'Overseas Filipino Workers (OFWs)',
      },
      subtitle: {
        en: 'Universal Health Care Act (R.A. 11223) & PhilHealth Circular No. 2026-0011',
        fil: 'Universal Health Care Act (R.A. 11223) at PhilHealth Circular No. 2026-0011',
      },
      summary: {
        en: 'Under the Universal Health Care Act (R.A. 11223) and PhilHealth Circular No. 2026-0011, Overseas Filipinos, including migrant workers (OFWs), other Filipino nationals residing abroad, and their qualified dependents, are classified as Direct Contributors entitled to continuous PhilHealth coverage both in the Philippines and overseas.',
        fil: 'Sa ilalim ng R.A. 11223 at PhilHealth Circular No. 2026-0011, ang mga Overseas Filipinos, kabilang ang OFWs at kanilang dependents, ay mga Direct Contributor na may patuloy na sakop sa Pilipinas at sa abroad.',
      },
      sections: [
        {
          heading: { en: 'Who are Qualified?', fil: 'Sino ang mga Kwalipikado?' },
          items: [
            {
              term: { en: 'Land-Based OFWs', fil: 'Land-Based OFWs' },
              detail: {
                en: 'Documented or undocumented Filipino migrant workers employed abroad on land (including professionals, skilled workers, household service workers, and contract workers) who register directly and remit their own contributions.',
                fil: 'Mga dokumentado o di-dokumentadong Pilipinong manggagawa sa ibang bansa sa lupa na direktang nagrerehistro at nagbabayad ng sariling kontribusyon.',
              },
            },
            {
              term: { en: 'Sea-Based OFWs (Seafarers)', fil: 'Sea-Based OFWs (Seafarers)' },
              detail: {
                en: 'Filipino seafarers and other sea-based workers employed aboard international vessels whose membership reporting (via ER2) and monthly salary-deducted premium remittances are processed through their manning agency or employer.',
                fil: 'Mga Pilipinong marino at manggagawa sa barkong pang-internasyonal na ang pag-uulat (ER2) at buwanang hulog ay pinoproseso ng kanilang manning agency.',
              },
            },
            {
              term: { en: 'Filipinos with Dual Citizenship (R.A. 9225)', fil: 'Mga Pilipinong may Dual Citizenship (R.A. 9225)' },
              detail: {
                en: 'Natural-born Filipinos who have retained or re-acquired their Philippine citizenship under Republic Act No. 9225 and reside or work abroad.',
                fil: 'Mga katutubong Pilipino na nagpanatili o muling nakakuha ng pagkamamamayang Pilipino sa ilalim ng R.A. 9225 at naninirahan o nagtatrabaho sa abroad.',
              },
            },
            {
              term: { en: 'Other Filipinos Living Abroad', fil: 'Iba Pang Pilipinong Naninirahan sa Abroad' },
              detail: {
                en: 'Other Filipino nationals residing overseas outside a formal overseas employment contract (such as immigrants, permanent residents, or dependents living abroad), as well as overseas Filipinos in distress.',
                fil: 'Iba pang mamamayang Pilipino sa abroad (tulad ng immigrants, permanent residents, dependents sa abroad, at mga overseas Filipinos in distress).',
              },
            },
          ],
        },
        {
          heading: { en: 'Registration Requirements by Category', fil: 'Mga Kailangan sa Pagpaparehistro' },
          items: [
            {
              term: { en: 'Land-Based OFWs', fil: 'Land-Based OFWs' },
              detail: {
                en: 'Duly accomplished PhilHealth Member Registration Form (PMRF), valid ID and supporting documents for declared dependents, and a copy of the latest Overseas Employment Certificate (OEC), Job Order, Employment Contract, or other acceptable proof of overseas employment.',
                fil: 'Sinagutang PMRF, valid ID at dokumento ng dependents, at kopya ng pinakabagong OEC, Job Order, Employment Contract, o katibayan ng trabaho sa abroad.',
              },
            },
            {
              term: { en: 'Sea-Based OFWs', fil: 'Sea-Based OFWs' },
              detail: {
                en: 'Duly accomplished PMRF, Report of Employee Members (ER2) signed by the manning agency (member must already have an existing PhilHealth Identification Number/PIN), and a valid ID plus supporting documents for declared dependents (if applicable).',
                fil: 'Sinagutang PMRF, ER2 na pirmado ng manning agency (dapat may PhilHealth PIN na), valid ID, at dokumento ng mga dependent.',
              },
            },
            {
              term: { en: 'Dual Citizens & Other Filipinos Living Abroad', fil: 'Dual Citizens at Iba Pang Naninirahan sa Abroad' },
              detail: {
                en: 'Income Tax Return (ITR), duly notarized Affidavit of Income Declaration, or other acceptable supporting documents.',
                fil: 'Income Tax Return (ITR), notaryadong Affidavit of Income Declaration, o iba pang katanggap-tanggap na dokumento.',
              },
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/ofw/OFW-Brochure2025-English.pdf',
      officialLabel: { en: 'Read Official OFW Brochure (PDF)', fil: 'Basahin ang Opisyal na Gabay sa OFW (PDF)' },
    },
  },

  // Indirect Contributors (6 cards in exact PDF order)
  {
    id: 'indigents',
    group: 'indirect',
    iconKey: 'indigents',
    imageSrc: 'assets/members/indigents.png',
    imageAlt: { en: 'Indigents official PhilHealth graphic', fil: 'Opisyal na larawan ng Indigents' },
    imageWidth: 355,
    imageHeight: 160,
    title: {
      en: 'Indigents',
      fil: 'Mga Indigent',
    },
    summary: {
      en: 'Individuals and families with no visible or sufficient income whose premiums are fully subsidized by the National Government or sponsors.',
      fil: 'Mga pamilyang walang sapat na kita na ganap na binabayaran ng Pambansang Pamahalaan o ng mga sponsor ang kontribusyon.',
    },
    quickView: {
      id: 'qv-indigents',
      title: { en: 'Indigents', fil: 'Mga Indigent' },
      subtitle: { en: 'R.A. 10606 & R.A. 11223 (Indirect Contributors)', fil: 'R.A. 10606 at R.A. 11223 (Indirect Contributors)' },
      summary: {
        en: 'Under Republic Act No. 10606 (National Health Insurance Act of 2013) and the Universal Health Care Act (R.A. 11223), Indigents are classified as Indirect Contributors whose monthly PhilHealth premiums are fully subsidized by the National Government, or shouldered by another individual, government agency, or private entity.',
        fil: 'Sa ilalim ng R.A. 10606 at R.A. 11223, ang mga Indigent ay mga Indirect Contributor na ang buwanang kontribusyon ay ganap na sinasagot ng Pambansang Pamahalaan o ng sponsor.',
      },
      sections: [
        {
          heading: { en: 'Who are Qualified?', fil: 'Sino ang mga Kwalipikado?' },
          items: [
            {
              term: { en: 'DSWD-Identified Indigents (NHTS-PR / Listahanan)', fil: 'DSWD-Identified Indigents (NHTS-PR / Listahanan)' },
              detail: {
                en: 'Low-income individuals and families identified by the Department of Social Welfare and Development (DSWD) through the National Household Targeting System for Poverty Reduction (Listahanan), whose premiums are fully subsidized by the National Government.',
                fil: 'Mga pamilyang may mababang kita na natukoy ng DSWD sa pamamagitan ng Listahanan na sagot ng gobyerno ang buwanang hulog.',
              },
            },
            {
              term: { en: '4Ps Beneficiaries (Pantawid Pamilyang Pilipino Program)', fil: 'Mga Benepisyaryo ng 4Ps' },
              detail: {
                en: 'Qualified household beneficiaries under DSWD’s conditional cash transfer program who are automatically enrolled with full National Government premium subsidy.',
                fil: 'Mga kwalipikadong pamilya sa ilalim ng 4Ps na awtomatikong naka-enroll na may buong subsidiya ng pamahalaan.',
              },
            },
            {
              term: { en: 'Financially Incapable Point-of-Service (POS) Enrollees', fil: 'Point-of-Service (POS) Enrollees' },
              detail: {
                en: 'Unregistered Filipino patients certified by a government health facility’s Medical Social Worker as financially incapable of paying premiums, granting them immediate coverage subsidized by the National Government.',
                fil: 'Mga pasyenteng hindi pa nakarehistro na pinatunayan ng Medical Social Worker ng pampublikong ospital na walang kakayahang magbayad.',
              },
            },
          ],
        },
        {
          heading: { en: 'Related / Separate Sponsored Categories (Third-Party Paid)', fil: 'Mga Kategoryang Sponsored' },
          items: [
            {
              term: { en: 'LGU-Sponsored Members', fil: 'LGU-Sponsored Members' },
              detail: {
                en: 'Low-income residents enrolled and paid for by their Local Government Unit (barangay, city, municipality, or province).',
                fil: 'Mga residenteng ipinagbabayad ng kanilang Lokal na Pamahalaan (barangay, lungsod, bayan, o probinsya).',
              },
            },
            {
              term: { en: 'Privately or Agency-Sponsored Members', fil: 'Privately o Agency-Sponsored Members' },
              detail: {
                en: 'Individuals (such as orphaned or abandoned minors, out-of-school youth, or marginalized groups) whose premiums are paid for by private individuals, private companies, NGOs, legislators, or other government agencies.',
                fil: 'Mga indibidwal na ang kontribusyon ay binabayaran ng pribadong tao, kumpanya, NGO, o ahensya ng gobyerno.',
              },
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/sponsored/',
      officialLabel: { en: 'View Sponsored & Indigent Members', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: '4ps',
    group: 'indirect',
    iconKey: '4ps',
    imageSrc: 'assets/members/4ps.png',
    imageAlt: { en: 'Beneficiaries of Pantawid Pamilyang Pilipino Program (4Ps) official PhilHealth graphic', fil: 'Opisyal na larawan ng 4Ps Beneficiaries' },
    imageWidth: 355,
    imageHeight: 160,
    title: {
      en: 'Beneficiaries of Pantawid Pamilyang Pilipino Program (4Ps)',
      fil: 'Mga Benepisyaryo ng Pantawid Pamilyang Pilipino Program (4Ps)',
    },
    summary: {
      en: 'Qualified 4Ps household beneficiaries automatically enrolled as Indirect Contributors with full National Government premium subsidy.',
      fil: 'Mga kwalipikadong benepisyaryo ng 4Ps na awtomatikong sakop nang may buong subsidiya mula sa Pambansang Pamahalaan.',
    },
    quickView: {
      id: 'qv-4ps',
      title: {
        en: 'Beneficiaries of Pantawid Pamilyang Pilipino Program (4Ps)',
        fil: 'Mga Benepisyaryo ng Pantawid Pamilyang Pilipino Program (4Ps)',
      },
      subtitle: { en: 'Automatic Enrollment & Full Subsidy', fil: 'Awtomatikong Sakop at Buong Subsidiya' },
      summary: {
        en: 'Under the Universal Health Care Act (R.A. 11223) and DSWD’s conditional cash transfer program, qualified 4Ps household beneficiaries are automatically enrolled as Indirect Contributors whose monthly PhilHealth premiums are fully subsidized by the National Government, granting principal members and their qualified dependents access to inpatient, outpatient, and primary care benefits at no personal cost.',
        fil: 'Sa ilalim ng R.A. 11223 at programang 4Ps ng DSWD, ang mga benepisyaryo ng 4Ps ay awtomatikong naka-enroll bilang Indirect Contributor na may libreng benepisyo para sa pangunahing miyembro at mga dependent.',
      },
      sections: [
        {
          heading: { en: 'Hospital & Clinic Verification', fil: 'Beripikasyon sa Ospital o Klinika' },
          items: [
            {
              en: 'Present your 4Ps ID, PhilHealth MDR, or valid government ID at the hospital PhilHealth desk to generate your PBEF.',
              fil: 'Ipakita ang iyong 4Ps ID, PhilHealth MDR, o valid ID sa PhilHealth desk ng ospital para sa PBEF.',
            },
            {
              en: 'Eligible for No Balance Billing (NBB) when admitted to basic or ward accommodations in government hospitals.',
              fil: 'May karapatan sa No Balance Billing (NBB) sa basic/ward accommodation ng mga pampublikong ospital.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/sponsored/',
      officialLabel: { en: 'View Official Sponsored Page', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'senior-citizens',
    group: 'indirect',
    iconKey: 'senior',
    imageSrc: 'assets/members/senior.png',
    imageAlt: { en: 'Senior Citizens official PhilHealth graphic', fil: 'Opisyal na larawan ng Senior Citizens' },
    imageWidth: 355,
    imageHeight: 160,
    title: {
      en: 'Senior Citizens',
      fil: 'Mga Senior Citizen (60+)',
    },
    summary: {
      en: 'Automatic lifetime PhilHealth coverage for Filipino residents aged 60 years and above under R.A. 10645 with OSCA ID and hospital PBEF.',
      fil: 'Awtomatikong sakop ng PhilHealth para sa mga Pilipinong 60 taong gulang pataas sa ilalim ng R.A. 10645 gamit ang OSCA ID at PBEF.',
    },
    highlighted: true,
    highlightBadge: {
      en: 'Priority Senior Guide (R.A. 10645)',
      fil: 'Prayoridad na Gabay sa Senior (R.A. 10645)',
    },
    quickView: {
      id: 'qv-senior-citizens',
      title: {
        en: 'Senior Citizens',
        fil: 'Mga Senior Citizen (60 Taong Gulang Pataas)',
      },
      subtitle: {
        en: 'Republic Act No. 10645 | OSCA ID & PBEF Verification',
        fil: 'Republic Act No. 10645 | Gabay sa OSCA ID at PBEF',
      },
      summary: {
        en: 'Filipino Senior Citizens aged 60 years old and above receive automatic PhilHealth coverage under R.A. 10645, sourced from the Sin Tax Law (R.A. 10351).',
        fil: 'Ang mga Senior Citizen na 60 taong gulang pataas ay may awtomatikong sakop ng PhilHealth sa ilalim ng R.A. 10645.',
      },
      sections: [
        {
          heading: { en: 'Who are Qualified?', fil: 'Sino ang mga Kwalipikado?' },
          items: [
            {
              en: 'Filipino citizens who are residents of the Philippines, aged sixty (60) years or above and are not currently covered by any membership category of PhilHealth;',
              fil: 'Mga mamamayang Pilipino na naninirahan sa Pilipinas, 60 taong gulang pataas, at hindi pa sakop ng ibang kategorya ng PhilHealth;',
            },
            {
              en: 'Qualified dependents of senior citizen members who are also senior citizens themselves; and',
              fil: 'Mga kwalipikadong dependent ng miyembrong senior citizen na senior citizen din mismo; at',
            },
            {
              en: 'Qualified dependents of members belonging to other membership categories, with or without coverage, who are senior citizens themselves.',
              fil: 'Mga kwalipikadong dependent ng iba pang kategorya ng miyembro na senior citizen din mismo.',
            },
            {
              term: { en: 'Gainfully Employed Seniors', fil: 'Mga Senior na May Trabaho o Regular na Kita' },
              detail: {
                en: 'Senior Citizens who are gainfully employed or who continue to have regular sources of income shall continue to pay their premium contributions to PhilHealth under the applicable membership categories.',
                fil: 'Ang mga Senior Citizen na patuloy na nagtatrabaho o may regular na pinagkukunan ng kita ay magpapatuloy sa pagbabayad ng kontribusyon sa ilalim ng kaukulang kategorya.',
              },
            },
          ],
        },
        {
          heading: { en: 'Enrollment & Hospital Verification (OSCA / PBEF)', fil: 'Pagpaparehistro at Paggamit sa Ospital (OSCA / PBEF)' },
          items: [
            {
              term: { en: 'Option 1 (Through OSCA)', fil: 'Unang Paraan (Sa pamamagitan ng OSCA)' },
              detail: {
                en: 'Fill out one (1) copy of the PMRF and submit it to the Office for Senior Citizens Affairs (OSCA) in your city or municipality.',
                fil: 'Sagutan ang isang (1) kopya ng PMRF at isumite sa OSCA sa inyong lungsod o bayan.',
              },
            },
            {
              term: { en: 'Option 2 (Through PhilHealth LHIO)', fil: 'Ikalawang Paraan (Sa PhilHealth LHIO)' },
              detail: {
                en: 'Submit a PMRF with one 1x1 photo (taken within the last six months) and present your OSCA Senior Citizen ID or a valid government ID.',
                fil: 'Magsumite ng PMRF na may 1x1 photo at ipakita ang iyong OSCA Senior Citizen ID o valid government ID.',
              },
            },
            {
              term: { en: 'At the Hospital', fil: 'Sa Ospital' },
              detail: {
                en: 'Present your Senior Citizen ID, MDR, or valid proof of age so the hospital can print your PhilHealth Benefit Eligibility Form (PBEF) for automatic deduction and No Balance Billing in government hospital wards.',
                fil: 'Ipakita ang Senior Citizen ID, MDR, o patunay ng edad upang mai-print ng ospital ang iyong PBEF para sa agarang bawas sa bill at No Balance Billing sa pampublikong ward.',
              },
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/senior/',
      officialLabel: { en: 'View Official Senior Citizens Page', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
  {
    id: 'pwds',
    group: 'indirect',
    iconKey: 'pwd',
    imageSrc: 'assets/members/pwd.png',
    imageAlt: { en: 'Persons with Disability (PWDs) official PhilHealth graphic', fil: 'Opisyal na larawan ng Persons with Disability (PWDs)' },
    imageWidth: 355,
    imageHeight: 164,
    title: {
      en: 'Persons with Disability (PWDs)',
      fil: 'Mga Persons with Disability (PWDs)',
    },
    summary: {
      en: 'Automatic PhilHealth coverage under R.A. 11228 for all Filipinos registered in the DOH Philippine Registry of Persons with Disability (PRPWD).',
      fil: 'Awtomatikong sakop ng PhilHealth sa ilalim ng R.A. 11228 para sa lahat ng Pilipinong rehistrado sa DOH PRPWD.',
    },
    quickView: {
      id: 'qv-pwds',
      title: {
        en: 'Persons with Disability (PWDs)',
        fil: 'Mga Persons with Disability (PWDs)',
      },
      subtitle: { en: 'R.A. 11228 & Universal Health Care Act (R.A. 11223)', fil: 'R.A. 11228 at Universal Health Care Act (R.A. 11223)' },
      summary: {
        en: 'Under Republic Act No. 11228 and the Universal Health Care Act (R.A. 11223), all Filipinos registered in the DOH Philippine Registry of Persons with Disability (PRPWD) are automatically covered as Indirect Contributors, with their premiums fully funded by the National Government (or shared equally between their employer and the National Government if formally employed), alongside access to standard PhilHealth and exclusive PWD benefit packages.',
        fil: 'Sa ilalim ng R.A. 11228 at R.A. 11223, lahat ng Pilipinong rehistrado sa DOH PRPWD ay awtomatikong sakop bilang Indirect Contributor na sagot ng pamahalaan (o hati ng employer at pamahalaan kung may pormal na trabaho).',
      },
      sections: [
        {
          heading: { en: 'How to Avail', fil: 'Paano Gamitin' },
          items: [
            {
              en: 'Present your valid PWD ID issued by your LGU/PDAO and ensure your record is registered in the DOH PRPWD.',
              fil: 'Ipakita ang valid na PWD ID mula sa iyong LGU/PDAO at tiyaking rehistrado sa DOH PRPWD.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/circulars/2026/PC-2026-0017.pdf',
      officialLabel: { en: 'Read PWD Coverage Circular (PDF)', fil: 'Basahin ang Circular sa PWD (PDF)' },
    },
  },
  {
    id: 'solo-parent',
    group: 'indirect',
    iconKey: 'solo-parent',
    imageSrc: 'assets/members/solo-parent.png',
    imageAlt: { en: 'Solo Parent official PhilHealth graphic', fil: 'Opisyal na larawan ng Solo Parent' },
    imageWidth: 355,
    imageHeight: 160,
    title: {
      en: 'Solo Parent',
      fil: 'Solo Parent',
    },
    summary: {
      en: 'Solo parents with a valid Solo Parent Identification Card (SPIC) covered under R.A. 11861 and PhilHealth Circular No. 2026-0015.',
      fil: 'Mga solo parent na may valid na Solo Parent ID (SPIC) na sakop sa ilalim ng R.A. 11861 at PhilHealth Circular No. 2026-0015.',
    },
    quickView: {
      id: 'qv-solo-parent',
      title: { en: 'Solo Parent', fil: 'Solo Parent' },
      subtitle: {
        en: 'R.A. 11861 & PhilHealth Circular No. 2026-0015',
        fil: 'R.A. 11861 at PhilHealth Circular No. 2026-0015',
      },
      summary: {
        en: 'Under Republic Act No. 11861 (Expanded Solo Parents Welfare Act) and PhilHealth Circular No. 2026-0015, solo parents with a valid Solo Parent Identification Card (SPIC) are registered as Indirect Contributors whose premiums are shouldered by the National Government (or split equally between their employer and the National Government if employed in the formal sector), enabling them to cover their unmarried, unemployed children aged 22 and below, or eligible dependents up to the 4th civil degree listed on their SPIC, under their membership.',
        fil: 'Sa ilalim ng R.A. 11861 at PhilHealth Circular No. 2026-0015, ang mga solo parent na may valid na SPIC ay sakop bilang Indirect Contributor at maaaring isama ang mga walang asawa at walang trabahong anak edad 22 pababa o kwalipikadong dependent hanggang ika-4 na civil degree na nakalista sa SPIC.',
      },
      sections: [
        {
          heading: { en: 'Required Document', fil: 'Kailangang Dokumento' },
          items: [
            {
              en: 'Valid Solo Parent Identification Card (SPIC) issued by your local Social Welfare and Development Office.',
              fil: 'Valid na Solo Parent Identification Card (SPIC) mula sa inyong lokal na Social Welfare Office.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/circulars/2026/PC2026-0015.pdf',
      officialLabel: { en: 'Read Circular 2026-0015 (PDF)', fil: 'Basahin ang Circular 2026-0015 (PDF)' },
    },
  },
  {
    id: 'infants-children',
    group: 'indirect',
    iconKey: 'children',
    imageSrc: 'assets/members/children.png',
    imageAlt: { en: 'Infants and Children Under 21 Years Old official PhilHealth graphic', fil: 'Opisyal na larawan ng Infants and Children Under 21 Years Old' },
    imageWidth: 355,
    imageHeight: 160,
    title: {
      en: 'Infants and Children Under 21 Years Old',
      fil: 'Mga Sanggol at Batang Wala Pang 21 Taong Gulang',
    },
    summary: {
      en: 'Unmarried, unemployed children under 21 covered as Qualified Dependents, plus government-subsidized coverage for orphaned or abandoned minors.',
      fil: 'Mga anak na wala pang 21 taong gulang, walang asawa at trabaho bilang Qualified Dependents, at mga batang nasa pangangalaga ng DSWD.',
    },
    quickView: {
      id: 'qv-infants',
      title: {
        en: 'Infants and Children Under 21 Years Old',
        fil: 'Mga Sanggol at Batang Wala Pang 21 Taong Gulang',
      },
      subtitle: { en: 'Universal Health Care Act (R.A. 11223)', fil: 'Universal Health Care Act (R.A. 11223)' },
      summary: {
        en: 'Under the Universal Health Care Act (R.A. 11223), unmarried and unemployed legitimate, illegitimate, legally adopted, stepchildren, or foster children below 21 years of age, including newborns and infants, are automatically covered as Qualified Dependents of their enrolled parent or legal guardian at no extra premium cost, while orphaned, abandoned, or neglected minors under DSWD or accredited care facilities are enrolled separately as government-subsidized Indirect Contributors.',
        fil: 'Sa ilalim ng R.A. 11223, ang mga anak na wala pang 21 taong gulang (kabilang ang mga sanggol) na walang asawa at walang trabaho ay awtomatikong sakop bilang Qualified Dependents nang walang dagdag na bayad, habang ang mga ulila o pinabayaang menor de edad sa DSWD ay nakatala bilang Indirect Contributors.',
      },
      sections: [
        {
          heading: { en: 'Enrollment Reminder', fil: 'Paalala sa Pagpapatala' },
          items: [
            {
              en: 'Update your Member Data Record (MDR) using a PMRF and attach the child’s PSA birth certificate.',
              fil: 'I-update ang iyong MDR gamit ang PMRF at ilakip ang PSA birth certificate ng bata.',
            },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/members/',
      officialLabel: { en: 'View Members Guide on philhealth.gov.ph', fil: 'Tingnan sa philhealth.gov.ph' },
    },
  },
];
