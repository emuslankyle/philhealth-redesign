import type { DownloadFormItem } from './types';

export const downloadForms: DownloadFormItem[] = [
  // Membership
  {
    id: 'pmrf',
    code: 'PMRF',
    category: 'member',
    fileType: 'PDF',
    fileSize: '695 KB',
    title: {
      en: 'PMRF: PhilHealth Member Registration Form',
      fil: 'PMRF: PhilHealth Member Registration Form',
    },
    summary: {
      en: 'Used to register for a new PhilHealth PIN, enroll as a Senior Citizen 60+, update personal details, or declare dependents.',
      fil: 'Ginagamit sa pagkuha ng bagong PhilHealth PIN, pagpapatala ng Senior Citizen 60+, pag-update ng impormasyon, o pagdaragdag ng dependent.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/membership/pmrf_012020.pdf',
    quickView: {
      id: 'qv-pmrf',
      title: { en: 'PMRF: PhilHealth Member Registration Form', fil: 'PMRF: PhilHealth Member Registration Form' },
      summary: {
        en: 'Primary registration and record-updating form for all individual PhilHealth members, including Senior Citizens and OFWs.',
        fil: 'Pangunahing pormularyo para sa pagpaparehistro at pag-update ng record ng lahat ng miyembro, kasama ang Senior Citizens at OFWs.',
      },
      sections: [
        {
          heading: { en: 'Required Attachments', fil: 'Mga Kailangang Ilakip' },
          items: [
            { en: 'One valid government-issued ID (for Senior Citizens: OSCA ID or any ID showing birth date).', fil: 'Isang valid government ID (para sa Senior Citizens: OSCA ID o anumang ID na may petsa ng kapanganakan).' },
            { en: 'PSA birth certificate or marriage certificate when adding or updating dependents.', fil: 'PSA birth certificate o marriage certificate kung magdaragdag ng dependent.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/membership/pmrf_012020.pdf',
      officialLabel: { en: 'Download Official PMRF (PDF, 695 KB)', fil: 'I-download ang Opisyal na PMRF (PDF, 695 KB)' },
    },
  },
  {
    id: 'pmrf-fn',
    code: 'PMRF-FN',
    category: 'member',
    fileType: 'PDF',
    fileSize: '64 KB',
    title: {
      en: 'PMRF-FN: PhilHealth Member Registration Form for Foreign Nationals',
      fil: 'PMRF-FN: PhilHealth Member Registration Form para sa Foreign Nationals',
    },
    summary: {
      en: 'Registration form for foreign nationals with valid working permits or Alien Certificate of Registration (ACR) working or residing in the Philippines.',
      fil: 'Pormularyo sa pagpaparehistro para sa mga dayuhang may valid na working permit o ACR na naninirahan sa Pilipinas.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/membership/PMRF_ForeignNatl.pdf',
    quickView: {
      id: 'qv-pmrf-fn',
      title: { en: 'PMRF-FN: Foreign Nationals Registration Form', fil: 'PMRF-FN: Foreign Nationals Registration Form' },
      summary: {
        en: 'For foreign citizens residing or working in the Philippines under PhilHealth guidelines.',
        fil: 'Para sa mga dayuhang naninirahan o nagtatrabaho sa Pilipinas sa ilalim ng mga alituntunin ng PhilHealth.',
      },
      sections: [
        {
          heading: { en: 'Required Attachments', fil: 'Mga Kailangang Ilakip' },
          items: [
            { en: 'Valid Alien Certificate of Registration (ACR I-Card) and passport.', fil: 'Valid Alien Certificate of Registration (ACR I-Card) at pasaporte.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/membership/PMRF_ForeignNatl.pdf',
      officialLabel: { en: 'Download PMRF-FN (PDF, 64 KB)', fil: 'I-download ang PMRF-FN (PDF, 64 KB)' },
    },
  },

  // Claims
  {
    id: 'csf',
    code: 'CSF',
    category: 'claim',
    fileType: 'PDF',
    fileSize: '103 KB',
    title: {
      en: 'Claim Signature Form (CSF)',
      fil: 'Claim Signature Form (CSF)',
    },
    summary: {
      en: 'Consolidated signature form required for processing inpatient and outpatient benefit claims.',
      fil: 'Opisyal na signature form para sa pagproseso ng inpatient at outpatient benefit claims.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/claim/ClaimSignatureForm_2018.pdf',
    quickView: {
      id: 'qv-csf',
      title: { en: 'Claim Signature Form (CSF)', fil: 'Claim Signature Form (CSF)' },
      summary: {
        en: 'Collects signatures of the member/representative, employer (if applicable), and health care facility.',
        fil: 'Naglalaman ng pirma ng miyembro o kinatawan, employer (kung mayroon), at ospital.',
      },
      sections: [
        {
          heading: { en: 'Filing Tip', fil: 'Paalala' },
          items: [
            { en: 'Verify your PhilHealth PIN and confinement dates before signing.', fil: 'Tiyaking tama ang iyong PhilHealth PIN at petsa ng pagkakaospital bago pumirma.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/claim/ClaimSignatureForm_2018.pdf',
      officialLabel: { en: 'Download CSF (PDF, 103 KB)', fil: 'I-download ang CSF (PDF, 103 KB)' },
    },
  },
  {
    id: 'cf-1',
    code: 'CF-1',
    category: 'claim',
    fileType: 'PDF',
    fileSize: '99 KB',
    title: {
      en: 'Claim Form 1: Member and Patient Information',
      fil: 'Claim Form 1: Impormasyon ng Miyembro at Pasyente',
    },
    summary: {
      en: 'Member and employer certification form signed upon hospital confinement to authorize PhilHealth benefit deduction.',
      fil: 'Pormularyong pinipirmahan ng miyembro (at employer kung nagtatrabaho) sa ospital upang maibawas ang benepisyo.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/claim/ClaimForm1_092018.pdf',
    quickView: {
      id: 'qv-cf1',
      title: { en: 'Claim Form 1 (CF-1): Member and Patient Information', fil: 'Claim Form 1 (CF-1)' },
      summary: {
        en: 'Certifies the member’s and patient’s eligibility during hospital admission or outpatient surgical availment.',
        fil: 'Nagpapatunay ng pagiging kwalipikado ng miyembro at pasyente sa panahon ng pagkakaospital.',
      },
      sections: [
        {
          heading: { en: 'Who Signs CF-1', fil: 'Sino ang Pumipirma sa CF-1' },
          items: [
            { en: 'Part I & II: Signed by the member (or authorized representative if patient is unable to sign).', fil: 'Bahagi I at II: Pinipirmahan ng miyembro (o awtorisadong kinatawan).' },
            { en: 'Part III: Signed by the employer (for employed members; not needed for Senior Citizens or self-earning members).', fil: 'Bahagi III: Pinipirmahan ng employer (hindi kailangan para sa Senior Citizens o self-earning).' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/claim/ClaimForm1_092018.pdf',
      officialLabel: { en: 'Download CF-1 (PDF, 99 KB)', fil: 'I-download ang CF-1 (PDF, 99 KB)' },
    },
  },
  {
    id: 'cf-2',
    code: 'CF-2',
    category: 'claim',
    fileType: 'PDF',
    fileSize: '147 KB',
    title: {
      en: 'Claim Form 2: Provider Information',
      fil: 'Claim Form 2: Impormasyon ng Ospital at Doktor',
    },
    summary: {
      en: 'Hospital and attending physician medical report form submitted by the accredited facility for benefit reimbursement.',
      fil: 'Ulat medikal ng ospital at doktor na isinusumite ng akreditadong pasilidad para sa pagbabayad ng benepisyo.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/claim/ClaimForm2_092018.pdf',
    quickView: {
      id: 'qv-cf2',
      title: { en: 'Claim Form 2 (CF-2): Provider Information', fil: 'Claim Form 2 (CF-2)' },
      summary: {
        en: 'Accomplished by the accredited hospital and attending doctor documenting diagnosis, procedures, and itemized charges.',
        fil: 'Sinasagutan ng akreditadong ospital at doktor na nagtatala ng diagnosis, gamutan, at bayarin.',
      },
      sections: [
        {
          heading: { en: 'Patient Reminder', fil: 'Paalala sa Pasyente' },
          items: [
            { en: 'Ensure the hospital billing section completes CF-2 and reflects the PhilHealth deduction on your Statement of Account.', fil: 'Tiyaking kumpleto ng ospital ang CF-2 at nakabawas ang benepisyo sa iyong Statement of Account.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/claim/ClaimForm2_092018.pdf',
      officialLabel: { en: 'Download CF-2 (PDF, 147 KB)', fil: 'I-download ang CF-2 (PDF, 147 KB)' },
    },
  },
  {
    id: 'cf-3',
    code: 'CF-3',
    category: 'claim',
    fileType: 'PDF',
    fileSize: '172 KB',
    title: {
      en: 'Claim Form 3: Patient’s Clinical Record',
      fil: 'Claim Form 3: Clinical Record ng Pasyente',
    },
    summary: {
      en: 'Clinical record summary accomplished by physicians for maternity care and selected case-rate claims.',
      fil: 'Buod ng clinical record na sinasagutan ng doktor para sa maternity care at piling claims.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/claim/PhilHealth_ClaimForm3.pdf',
    quickView: {
      id: 'qv-cf3',
      title: { en: 'Claim Form 3 (CF-3): Patient’s Clinical Record', fil: 'Claim Form 3 (CF-3)' },
      summary: {
        en: 'Documents patient clinical history and obstetrical/medical findings for qualifying claims.',
        fil: 'Nagtatala ng clinical history at mga natuklasang medikal para sa kwalipikadong claims.',
      },
      sections: [
        {
          heading: { en: 'Completed By', fil: 'Sino ang Sumasagot' },
          items: [
            { en: 'Attending physician or accredited maternity care provider.', fil: 'Dumating na doktor o akreditadong maternity care provider.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/claim/PhilHealth_ClaimForm3.pdf',
      officialLabel: { en: 'Download CF-3 (PDF, 172 KB)', fil: 'I-download ang CF-3 (PDF, 172 KB)' },
    },
  },
  {
    id: 'cf-4',
    code: 'CF-4',
    category: 'claim',
    fileType: 'PDF',
    fileSize: '292 KB',
    title: {
      en: 'Claim Form 4: Clinical Summary',
      fil: 'Claim Form 4: Clinical Summary',
    },
    summary: {
      en: 'Standardized clinical summary documenting course in the ward, diagnostics, and medications for hospital claims.',
      fil: 'Opisyal na clinical summary ng mga gamot, laboratoryo, at pag-aalaga sa pasyente sa ospital.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/claim/PhilHealth_ClaimForm4.pdf',
    quickView: {
      id: 'qv-cf4',
      title: { en: 'Claim Form 4 (CF-4): Clinical Summary', fil: 'Claim Form 4 (CF-4)' },
      summary: {
        en: 'Required clinical summary attached to electronic and manual hospital benefit claims.',
        fil: 'Kailangang clinical summary para sa mga eClaims at manual claims ng ospital.',
      },
      sections: [
        {
          heading: { en: 'Completed By', fil: 'Sino ang Sumasagot' },
          items: [
            { en: 'Hospital medical records and attending physician.', fil: 'Medical records ng ospital at attending physician.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/claim/PhilHealth_ClaimForm4.pdf',
      officialLabel: { en: 'Download CF-4 (PDF, 292 KB)', fil: 'I-download ang CF-4 (PDF, 292 KB)' },
    },
  },

  // Employers
  {
    id: 'er1',
    code: 'ER1',
    category: 'employer',
    fileType: 'PDF',
    fileSize: '103 KB',
    title: {
      en: 'ER1: Employer Data Record',
      fil: 'ER1: Employer Data Record',
    },
    summary: {
      en: 'Registration form for government agencies, private corporations, and employers enrolling with PhilHealth.',
      fil: 'Pormularyo sa pagpaparehistro ng mga ahensya ng gobyerno at pribadong kumpanya sa PhilHealth.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/employer/er1.pdf',
    quickView: {
      id: 'qv-er1',
      title: { en: 'ER1: Employer Data Record', fil: 'ER1: Employer Data Record' },
      summary: {
        en: 'Establishes an employer’s PhilHealth Employer Number (PEN) for remitting employee contributions.',
        fil: 'Nagbibigay ng PhilHealth Employer Number (PEN) para sa pagbabayad ng kontribusyon ng empleyado.',
      },
      sections: [
        {
          heading: { en: 'Supporting Documents', fil: 'Mga Kailangang Dokumento' },
          items: [
            { en: 'DTI, SEC, or CDA registration certificate and Mayor’s Permit (for private employers).', fil: 'DTI, SEC, o CDA registration at Mayor’s Permit (para sa pribadong employer).' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/employer/er1.pdf',
      officialLabel: { en: 'Download ER1 (PDF, 103 KB)', fil: 'I-download ang ER1 (PDF, 103 KB)' },
    },
  },
  {
    id: 'er2',
    code: 'ER2',
    category: 'employer',
    fileType: 'PDF',
    fileSize: '260 KB',
    title: {
      en: 'ER2: Report of Employee-Members',
      fil: 'ER2: Report of Employee-Members',
    },
    summary: {
      en: 'Submitted by employers to report newly hired, active, or separated employees under their company roster.',
      fil: 'Isinusumite ng mga employer upang iulat ang mga bago, aktibo, o umalis na empleyado.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/employer/er2.pdf',
    quickView: {
      id: 'qv-er2',
      title: { en: 'ER2: Report of Employee-Members', fil: 'ER2: Report of Employee-Members' },
      summary: {
        en: 'Links employee PhilHealth PINs to the employer’s PEN so monthly EPRS remittances post properly.',
        fil: 'Iniuugnay ang PIN ng mga empleyado sa PEN ng kumpanya upang maitala nang tama ang buwanang hulog.',
      },
      sections: [
        {
          heading: { en: 'Filing Tip', fil: 'Paalala sa Pagsusumite' },
          items: [
            { en: 'Attach completed PMRFs for newly hired employees without an existing PhilHealth PIN.', fil: 'Ilakip ang PMRF para sa mga bagong empleyadong wala pang PhilHealth PIN.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/employer/er2.pdf',
      officialLabel: { en: 'Download ER2 (PDF, 260 KB)', fil: 'I-download ang ER2 (PDF, 260 KB)' },
    },
  },
  {
    id: 'er3',
    code: 'ER3',
    category: 'employer',
    fileType: 'PDF',
    fileSize: '373 KB',
    title: {
      en: 'ER3: Employer Data Amendment Form',
      fil: 'ER3: Employer Data Amendment Form',
    },
    summary: {
      en: 'Used by registered employers to update company name, address, authorized signatory, or business status.',
      fil: 'Ginagamit ng rehistradong employer upang baguhin ang pangalan ng kumpanya, address, o kinatawan.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/employer/er3.pdf',
    quickView: {
      id: 'qv-er3',
      title: { en: 'ER3: Employer Data Amendment Form', fil: 'ER3: Employer Data Amendment Form' },
      summary: {
        en: 'Updates employer registration details in the PhilHealth database.',
        fil: 'Nag-a-update ng impormasyon ng employer sa sistema ng PhilHealth.',
      },
      sections: [
        {
          heading: { en: 'When to Use', fil: 'Kailan Ginagamit' },
          items: [
            { en: 'Change of business address, corporate name, ownership, or cessation of operations.', fil: 'Pagbabago ng address, pangalan ng negosyo, o pagtigil ng operasyon.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/employer/er3.pdf',
      officialLabel: { en: 'Download ER3 (PDF, 373 KB)', fil: 'I-download ang ER3 (PDF, 373 KB)' },
    },
  },
  {
    id: 'rf1',
    code: 'RF1',
    category: 'employer',
    fileType: 'PDF',
    fileSize: '79 KB',
    title: {
      en: 'RF1: Employer’s Remittance Report',
      fil: 'RF1: Employer’s Remittance Report',
    },
    summary: {
      en: 'Remittance reporting template used by employers to itemize monthly employee premium payments.',
      fil: 'Pormularyo ng pag-uulat ng buwanang kontribusyon ng mga empleyado.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/employer/rf1.pdf',
    quickView: {
      id: 'qv-rf1',
      title: { en: 'RF1: Employer’s Remittance Report', fil: 'RF1: Employer’s Remittance Report' },
      summary: {
        en: 'Itemizes monthly PhilHealth contributions per employee for employer remittance records.',
        fil: 'Nagtatala ng buwanang kontribusyon ng bawat empleyado.',
      },
      sections: [
        {
          heading: { en: 'Online Alternative', fil: 'Online na Opsyon' },
          items: [
            { en: 'Registered employers are encouraged to use EPRS (eprs01.philhealth.gov.ph) for electronic remittance.', fil: 'Gamitin ang EPRS (eprs01.philhealth.gov.ph) para sa elektronikong remittance.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/employer/rf1.pdf',
      officialLabel: { en: 'Download RF1 (PDF, 79 KB)', fil: 'I-download ang RF1 (PDF, 79 KB)' },
    },
  },

  // Kasambahay & Payment
  {
    id: 'kasambahay-urf',
    code: 'KURF',
    category: 'member',
    fileType: 'PDF',
    fileSize: '140 KB',
    title: {
      en: 'Kasambahay Unified Registration Form',
      fil: 'Kasambahay Unified Registration Form',
    },
    summary: {
      en: 'Unified registration form for domestic workers (Kasambahay) across SSS, PhilHealth, and Pag-IBIG.',
      fil: 'Pinagsamang registration form para sa mga Kasambahay sa SSS, PhilHealth, at Pag-IBIG.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/kasambahay/Kasambahay_Unified_Registration_Form.pdf',
    quickView: {
      id: 'qv-kurf',
      title: { en: 'Kasambahay Unified Registration Form', fil: 'Kasambahay Unified Registration Form' },
      summary: {
        en: 'Used by household employers to register domestic workers under R.A. 10361.',
        fil: 'Ginagamit ng mga amo sa pagpaparehistro ng kasambahay sa ilalim ng R.A. 10361.',
      },
      sections: [
        {
          heading: { en: 'Coverage Note', fil: 'Paalala' },
          items: [
            { en: 'Applies to general househelp, yaya, cook, gardener, laundry person, and other regular domestic workers.', fil: 'Sakop ang general househelp, yaya, tagapagluto, hardinero, at labandera.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/kasambahay/Kasambahay_Unified_Registration_Form.pdf',
      officialLabel: { en: 'Download KURF (PDF, 140 KB)', fil: 'I-download ang KURF (PDF, 140 KB)' },
    },
  },
  {
    id: 'ppps-aca',
    code: 'PPPS',
    category: 'payment',
    fileType: 'PDF',
    fileSize: '397 KB',
    title: {
      en: 'PPPS: PhilHealth Premium Payment Slip (for ACAs)',
      fil: 'PPPS: PhilHealth Premium Payment Slip (para sa ACAs)',
    },
    summary: {
      en: 'Payment slip used when remitting PhilHealth premiums through Accredited Collecting Agents.',
      fil: 'Payment slip na ginagamit sa pagbabayad ng kontribusyon sa Accredited Collecting Agents.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/employer/ppps_aca.pdf',
    quickView: {
      id: 'qv-ppps',
      title: { en: 'PPPS: PhilHealth Premium Payment Slip (for ACAs)', fil: 'PPPS: PhilHealth Premium Payment Slip' },
      summary: {
        en: 'Accompanies over-the-counter premium payments together with your Statement of Premium Account (SPA).',
        fil: 'Ginagamit sa over-the-counter na pagbabayad kasama ng iyong Statement of Premium Account (SPA).',
      },
      sections: [
        {
          heading: { en: 'Before Paying', fil: 'Bago Magbayad' },
          items: [
            { en: 'Pre-validation partners (*) require an SPA generated via spagen.philhealth.gov.ph.', fil: 'Ang mga partner na may (*) ay nangangailangan ng SPA mula sa spagen.philhealth.gov.ph.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/employer/ppps_aca.pdf',
      officialLabel: { en: 'Download PPPS (PDF, 397 KB)', fil: 'I-download ang PPPS (PDF, 397 KB)' },
    },
  },
  {
    id: 'poaf',
    code: 'POAF',
    category: 'payment',
    fileType: 'PDF',
    fileSize: '302 KB',
    title: {
      en: 'PhilHealth Online Access Form (POAF) for Collecting Agents',
      fil: 'PhilHealth Online Access Form (POAF)',
    },
    summary: {
      en: 'Application form for Accredited Collecting Agents requesting access to PhilHealth online reporting portals.',
      fil: 'Form para sa mga Accredited Collecting Agent na humihiling ng akses sa online portal.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/aca/poaf.pdf',
    quickView: {
      id: 'qv-poaf',
      title: { en: 'PhilHealth Online Access Form (POAF)', fil: 'PhilHealth Online Access Form (POAF)' },
      summary: {
        en: 'Used by accredited collecting agents to enroll authorized personnel in eCRS.',
        fil: 'Ginagamit ng mga collecting agent para sa akses sa eCRS.',
      },
      sections: [
        {
          heading: { en: 'Official Portal', fil: 'Opisyal na Portal' },
          items: [
            { en: 'Submit completed form to PhilHealth Treasury / Collecting Partner unit.', fil: 'Isumite sa PhilHealth Treasury / Collecting Partner unit.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/aca/poaf.pdf',
      officialLabel: { en: 'Download POAF (PDF, 302 KB)', fil: 'I-download ang POAF (PDF, 302 KB)' },
    },
  },

  // Accreditation & E-Claims
  {
    id: 'herf',
    code: 'HERF',
    category: 'accreditation',
    fileType: 'PDF',
    fileSize: '1.12 MB',
    title: {
      en: 'HCI Engagement Registration Form (HERF)',
      fil: 'HCI Engagement Registration Form (HERF)',
    },
    summary: {
      en: 'E-Claims engagement registration form for Health Care Institutions connecting to PhilHealth electronic claims.',
      fil: 'Pormularyo para sa mga ospital at pasilidad na sasali sa PhilHealth e-Claims.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/eclaims/HERF.pdf',
    quickView: {
      id: 'qv-herf',
      title: { en: 'HCI Engagement Registration Form (HERF)', fil: 'HCI Engagement Registration Form (HERF)' },
      summary: {
        en: 'Registers a Health Care Institution with a certified Health IT Provider for electronic claims submission.',
        fil: 'Inirerehistro ang ospital o klinika kasama ang sertipikadong Health IT Provider para sa e-Claims.',
      },
      sections: [
        {
          heading: { en: 'Who Submits', fil: 'Sino ang Nagsusumite' },
          items: [
            { en: 'Accredited hospitals, infirmaries, birthing homes, and outpatient clinics.', fil: 'Mga akreditadong ospital, infirmary, birthing home, at klinika.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/eclaims/HERF.pdf',
      officialLabel: { en: 'Download HERF (PDF, 1.12 MB)', fil: 'I-download ang HERF (PDF, 1.12 MB)' },
    },
  },
  {
    id: 'pdr-hf',
    code: 'PDR-HF',
    category: 'accreditation',
    fileType: 'PDF',
    fileSize: '995 KB',
    title: {
      en: 'Provider Data Record for Health Care Facilities (Fillable)',
      fil: 'Provider Data Record para sa Health Care Facilities (Fillable)',
    },
    summary: {
      en: 'Official fillable accreditation data record for hospitals, clinics, and other institutional health facilities.',
      fil: 'Opisyal na fillable form para sa akreditasyon ng mga ospital at pasilidad pangkalusugan.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/accreditation/ANNEXB_PDR-HF-230804_FILLABLE.pdf',
    quickView: {
      id: 'qv-pdr-hf',
      title: { en: 'Provider Data Record for Health Care Facilities', fil: 'Provider Data Record para sa Health Care Facilities' },
      summary: {
        en: 'Annex B fillable form for initial, renewal, or updating of Health Care Facility accreditation.',
        fil: 'Annex B fillable form para sa bago o renewal ng akreditasyon ng pasilidad.',
      },
      sections: [
        {
          heading: { en: 'Format', fil: 'Pormat' },
          items: [
            { en: 'Fillable PDF (995 KB) hosted directly on philhealth.gov.ph/downloads/.', fil: 'Fillable PDF (995 KB) mula sa philhealth.gov.ph/downloads/.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/accreditation/ANNEXB_PDR-HF-230804_FILLABLE.pdf',
      officialLabel: { en: 'Download PDR-HF (PDF, 995 KB)', fil: 'I-download ang PDR-HF (PDF, 995 KB)' },
    },
  },
  {
    id: 'pdr-hcprof',
    code: 'PDR-HCP',
    category: 'accreditation',
    fileType: 'PDF',
    fileSize: '804 KB',
    title: {
      en: 'Provider Data Record for Health Care Professionals (Fillable)',
      fil: 'Provider Data Record para sa Health Care Professionals (Fillable)',
    },
    summary: {
      en: 'Annex B fillable form (PC 2023-0024) for doctors, dentists, midwives, and allied professionals applying for PhilHealth accreditation.',
      fil: 'Annex B fillable form (PC 2023-0024) para sa mga doktor at propesyonal sa kalusugan.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/accreditation/ANNEXB_PDRforHCProf_PC2023-0024_FILLABLE_20250121.pdf',
    quickView: {
      id: 'qv-pdr-hcprof',
      title: { en: 'Provider Data Record for Health Care Professionals', fil: 'Provider Data Record para sa Health Care Professionals' },
      summary: {
        en: 'Fillable accreditation application and data updating form under PhilHealth Circular No. 2023-0024.',
        fil: 'Fillable form para sa akreditasyon ng mga propesyonal sa ilalim ng PhilHealth Circular No. 2023-0024.',
      },
      sections: [
        {
          heading: { en: 'Portal Option', fil: 'Online na Opsyon' },
          items: [
            { en: 'Professionals can also check status and generate e-IDs via partners.philhealth.gov.ph/portal.', fil: 'Maaari ring gamitin ang partners.philhealth.gov.ph/portal.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/accreditation/ANNEXB_PDRforHCProf_PC2023-0024_FILLABLE_20250121.pdf',
      officialLabel: { en: 'Download PDR-HCP (PDF, 804 KB)', fil: 'I-download ang PDR-HCP (PDF, 804 KB)' },
    },
  },

  // Special Benefits & YAKAP
  {
    id: 'pdd-reg',
    code: 'DIALYSIS',
    category: 'special',
    fileType: 'PDF',
    fileSize: '214 KB',
    title: {
      en: 'PhilHealth Dialysis Database (PDD) Registration Form',
      fil: 'PhilHealth Dialysis Database (PDD) Registration Form',
    },
    summary: {
      en: 'Enrollment form for Chronic Kidney Disease Stage 5 patients availing of PhilHealth hemodialysis sessions.',
      fil: 'Registration form para sa mga pasyenteng may CKD Stage 5 na gumagamit ng hemodialysis benefits.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/claim/PDD_RegistrationForm.pdf',
    quickView: {
      id: 'qv-pdd',
      title: { en: 'PhilHealth Dialysis Database Registration Form', fil: 'PhilHealth Dialysis Database Registration Form' },
      summary: {
        en: 'Registers CKD Stage 5 patients in the PhilHealth Dialysis Database for annual hemodialysis session coverage.',
        fil: 'Inirerehistro ang mga pasyenteng may CKD Stage 5 sa PhilHealth Dialysis Database.',
      },
      sections: [
        {
          heading: { en: 'Where Submitted', fil: 'Saan Isinusumite' },
          items: [
            { en: 'Submit through your accredited freestanding dialysis center or hospital dialysis unit.', fil: 'Isumite sa iyong akreditadong dialysis center o ospital.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/claim/PDD_RegistrationForm.pdf',
      officialLabel: { en: 'Download PDD Form (PDF, 214 KB)', fil: 'I-download ang PDD Form (PDF, 214 KB)' },
    },
  },
  {
    id: 'yakap-faqs',
    code: 'YAKAP',
    category: 'special',
    fileType: 'PDF',
    fileSize: '213 KB',
    title: {
      en: 'Frequently Asked Questions on PhilHealth YAKAP',
      fil: 'Frequently Asked Questions on PhilHealth YAKAP',
    },
    summary: {
      en: 'Official PhilHealth YAKAP FAQ guide explaining registration, FPE, 13 laboratory tests, 6 cancer screenings, and GAMOT medicines.',
      fil: 'Opisyal na gabay at mga madalas itanong tungkol sa pagpaparehistro at benepisyo ng PhilHealth YAKAP.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/yakap/yakap-faqs-31-july-2025.pdf',
    quickView: {
      id: 'qv-yakap-faqs',
      title: { en: 'Frequently Asked Questions on PhilHealth YAKAP', fil: 'Frequently Asked Questions on PhilHealth YAKAP' },
      summary: {
        en: 'Official reference PDF published July 31, 2025 detailing YAKAP benefits and clinic selection.',
        fil: 'Opisyal na sangguniang PDF na inilathala noong Hulyo 31, 2025 tungkol sa YAKAP.',
      },
      sections: [
        {
          heading: { en: 'Highlights Covered', fil: 'Mga Tampok na Nilalaman' },
          items: [
            { en: 'How to register via eGovPH, Member Portal, or YAKAP Clinic.', fil: 'Paano magparehistro sa eGovPH, Member Portal, o YAKAP Clinic.' },
            { en: 'Coverage of consultations, laboratories, cancer screenings, and GAMOT medicines.', fil: 'Sakop ng konsultasyon, laboratoryo, cancer screening, at GAMOT.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/yakap/yakap-faqs-31-july-2025.pdf',
      officialLabel: { en: 'Download YAKAP FAQs (PDF, 213 KB)', fil: 'I-download ang YAKAP FAQs (PDF, 213 KB)' },
    },
  },
];
