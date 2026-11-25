import type { DownloadFormItem } from './types';

export const downloadForms: DownloadFormItem[] = [
  {
    id: 'pmrf',
    code: 'PMRF',
    category: 'member',
    title: {
      en: 'PhilHealth Member Registration Form (PMRF)',
      fil: 'PhilHealth Member Registration Form (PMRF)',
    },
    summary: {
      en: 'Used to register for a new PhilHealth PIN, enroll as a Senior Citizen 60+, update personal details, or declare dependents.',
      fil: 'Ginagamit sa pagkuha ng bagong PhilHealth PIN, pagpapatala ng Senior Citizen 60+, pag-update ng impormasyon, o pagdaragdag ng dependent.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/',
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
      officialUrl: 'https://www.philhealth.gov.ph/downloads/',
      officialLabel: { en: 'Download Official PMRF PDF', fil: 'I-download ang Opisyal na PMRF PDF' },
    },
  },
  {
    id: 'cf-1',
    code: 'CF-1',
    category: 'claim',
    title: {
      en: 'PhilHealth Claim Form 1 (CF-1)',
      fil: 'PhilHealth Claim Form 1 (CF-1)',
    },
    summary: {
      en: 'Member and employer certification form signed upon hospital confinement to authorize PhilHealth benefit deduction.',
      fil: 'Pormularyong pinipirmahan ng miyembro (at employer kung nagtatrabaho) sa ospital upang maibawas ang benepisyo.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/',
    quickView: {
      id: 'qv-cf1',
      title: { en: 'CF-1: PhilHealth Claim Form 1', fil: 'CF-1: PhilHealth Claim Form 1' },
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
      officialUrl: 'https://www.philhealth.gov.ph/downloads/',
      officialLabel: { en: 'Download Official CF-1 PDF', fil: 'I-download ang Opisyal na CF-1 PDF' },
    },
  },
  {
    id: 'cf-2',
    code: 'CF-2',
    category: 'claim',
    title: {
      en: 'PhilHealth Claim Form 2 (CF-2)',
      fil: 'PhilHealth Claim Form 2 (CF-2)',
    },
    summary: {
      en: 'Hospital and attending physician medical report form submitted by the accredited facility for benefit reimbursement.',
      fil: 'Ulat medikal ng ospital at doktor na isinusumite ng akreditadong pasilidad para sa pagbabayad ng benepisyo.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/',
    quickView: {
      id: 'qv-cf2',
      title: { en: 'CF-2: PhilHealth Claim Form 2', fil: 'CF-2: PhilHealth Claim Form 2' },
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
      officialUrl: 'https://www.philhealth.gov.ph/downloads/',
      officialLabel: { en: 'Download Official CF-2 PDF', fil: 'I-download ang Opisyal na CF-2 PDF' },
    },
  },
  {
    id: 'er1',
    code: 'ER1',
    category: 'employer',
    title: {
      en: 'Employer Data Record (ER1)',
      fil: 'Employer Data Record (ER1)',
    },
    summary: {
      en: 'Registration form for government agencies, private corporations, and household employers enrolling with PhilHealth.',
      fil: 'Pormularyo sa pagpaparehistro ng mga ahensya ng gobyerno, pribadong kumpanya, at amo ng kasambahay.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/',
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
      officialUrl: 'https://www.philhealth.gov.ph/downloads/',
      officialLabel: { en: 'Download Official ER1 PDF', fil: 'I-download ang Opisyal na ER1 PDF' },
    },
  },
  {
    id: 'er2',
    code: 'ER2',
    category: 'employer',
    title: {
      en: 'Report of Employee-Members (ER2)',
      fil: 'Report of Employee-Members (ER2)',
    },
    summary: {
      en: 'Submitted by employers to report newly hired, active, or separated employees under their company roster.',
      fil: 'Isinusumite ng mga employer upang iulat ang mga bago, aktibo, o umalis na empleyado.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/',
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
      officialUrl: 'https://www.philhealth.gov.ph/downloads/',
      officialLabel: { en: 'Download Official ER2 PDF', fil: 'I-download ang Opisyal na ER2 PDF' },
    },
  },
  {
    id: 'yakap-form',
    code: 'YAKAP',
    category: 'member',
    title: {
      en: 'PhilHealth YAKAP Primary Care Selection Form',
      fil: 'PhilHealth YAKAP Primary Care Selection Form',
    },
    summary: {
      en: 'Used by members and Senior Citizens to choose or transfer to an accredited YAKAP primary care clinic.',
      fil: 'Ginagamit ng mga miyembro at Senior Citizen upang pumili o lumipat ng akreditadong klinikang YAKAP.',
    },
    pdfUrl: 'https://www.philhealth.gov.ph/downloads/',
    quickView: {
      id: 'qv-yakap-form',
      title: { en: 'PhilHealth YAKAP Selection Form', fil: 'PhilHealth YAKAP Selection Form' },
      summary: {
        en: 'Assigns you and your qualified dependents to a chosen YAKAP clinic for free preventive check-ups and lab tests.',
        fil: 'Nagtatakda ng napili mong klinika ng YAKAP para sa libreng check-up at laboratory tests.',
      },
      sections: [
        {
          heading: { en: 'How to Submit', fil: 'Paano Isumite' },
          items: [
            { en: 'Submit directly at your chosen accredited YAKAP clinic or register online via the Member Portal.', fil: 'Isumite nang direkta sa napiling klinika ng YAKAP o magparehistro sa Member Portal.' },
          ],
        },
      ],
      officialUrl: 'https://www.philhealth.gov.ph/downloads/',
      officialLabel: { en: 'Open Official Downloads on philhealth.gov.ph', fil: 'Buksan sa philhealth.gov.ph' },
    },
  },
];
