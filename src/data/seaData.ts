import {
  CertificatePortfolio,
  ClinicalCondition,
  ClinicalGuide,
  FaqItem,
  SeaCountry,
} from '../types';

export const SEA_COUNTRIES: SeaCountry[] = [
  {
    id: 'singapore',
    name: 'Singapore',
    flag: '🇸🇬',
    currencyLabel: 'Singapore Dollar (SGD)',
    currencyCode: 'SGD',
    price: 'S$35',
    description:
      'Strictly tailored to Singapore Ministry of Manpower (MOM) electronic sick leave acceptance protocols and corporate human resources standards.',
    complianceBadge: 'MOM Aligned',
    applyLabel: 'Apply (SGD)',
    keywords: 'singapore sgd s$35 mom electronic mc',
  },
  {
    id: 'philippines',
    name: 'Philippines',
    flag: '🇵🇭',
    currencyLabel: 'Philippine Peso (PHP)',
    currencyCode: 'PHP',
    price: '₱650',
    description:
      'Optimized for BPO, IT-BPM, corporate enterprise, and university absence protocols across Metro Manila, Cebu, Davao, and nationwide.',
    complianceBadge: 'BPO / Enterprise',
    applyLabel: 'Apply (PHP)',
    keywords: 'philippines php ₱650 manila cebu davao bpo fit to work',
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    flag: '🇲🇾',
    currencyLabel: 'Malaysian Ringgit (MYR)',
    currencyCode: 'MYR',
    price: 'RM85',
    description:
      'Standard outpatient clinical absence documentation conforming to Malaysian employment regulation guidelines for private and public sector staff.',
    complianceBadge: 'Employment Act Compliant',
    applyLabel: 'Apply (MYR)',
    keywords: 'malaysia myr rm85 kuala lumpur penang',
  },
  {
    id: 'indonesia',
    name: 'Indonesia',
    flag: '🇮🇩',
    currencyLabel: 'Indonesian Rupiah (IDR)',
    currencyCode: 'IDR',
    price: 'Rp250.000',
    description:
      'Surat Sakit & medical leave consultation certificate formatted for workplace and higher-education notification across Indonesia.',
    complianceBadge: 'Surat Keterangan Sakit',
    applyLabel: 'Apply (IDR)',
    keywords: 'indonesia idr rp250000 surat sakit jakarta bali',
  },
  {
    id: 'thailand',
    name: 'Thailand',
    flag: '🇹🇭',
    currencyLabel: 'Thai Baht (THB)',
    currencyCode: 'THB',
    price: '฿850',
    description:
      'Registered physician assessment documentation for employment sick leave, school absences, and domestic airline unfit-to-travel filing.',
    complianceBadge: 'Medical Certificate (ใบรับรองแพทย์)',
    applyLabel: 'Apply (THB)',
    keywords: 'thailand thb ฿850 bangkok phuket chiang mai',
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    flag: '🇻🇳',
    currencyLabel: 'Vietnamese Dong (VND)',
    currencyCode: 'VND',
    price: '₫550.000',
    description:
      'Clinical outpatient assessment slip verifying work incapacitation or educational deferrals in Hanoi, Ho Chi Minh City, and regional centers.',
    complianceBadge: 'Giấy Khám Sức Khỏe',
    applyLabel: 'Apply (VND)',
    keywords: 'vietnam vnd ₫550000 hanoi ho chi minh city',
  },
  {
    id: 'cambodia',
    name: 'Cambodia',
    flag: '🇰🇭',
    currencyLabel: 'USD / Riel Tier',
    currencyCode: 'USD',
    price: '$25',
    description:
      'Phnom Penh and provincial coverage for international NGO staff, commercial employees, and academic fitness clearance.',
    complianceBadge: 'National Coverage',
    applyLabel: 'Apply (USD)',
    keywords: 'cambodia usd khr phnom penh siem reap',
  },
  {
    id: 'laos',
    name: 'Laos',
    flag: '🇱🇦',
    currencyLabel: 'Lao Kip (LAK Eqv.)',
    currencyCode: 'USD',
    price: '$22',
    description:
      'Vientiane and national medical certification for telecommuters, hospitality personnel, and inter-regional travelers.',
    complianceBadge: 'Standard Review',
    applyLabel: 'Apply',
    keywords: 'laos lak vientiane',
  },
  {
    id: 'myanmar',
    name: 'Myanmar',
    flag: '🇲🇲',
    currencyLabel: 'MMK Equivalent',
    currencyCode: 'USD',
    price: '$20',
    description:
      'Remote triage evaluation and non-emergency certification clearance for cross-border and multinational corporate employees.',
    complianceBadge: 'Yangon / Remote',
    applyLabel: 'Apply',
    keywords: 'myanmar mmk yangon mandalay',
  },
  {
    id: 'brunei',
    name: 'Brunei Darussalam',
    flag: '🇧🇳',
    currencyLabel: 'Brunei Dollar (BND)',
    currencyCode: 'BND',
    price: 'B$40.00',
    description:
      'Bandar Seri Begawan corporate medical validation and fitness evaluation for technical consultants, energy sector workforce, and education departments.',
    complianceBadge: 'Standard Consultation',
    applyLabel: 'Apply (BND)',
    keywords: 'brunei bnd b$40 bandar seri begawan',
    fullSpan: true,
  },
];

export const SEA_CERTIFICATES: CertificatePortfolio[] = [
  {
    id: 'sick-leave',
    title: 'Sick Leave Certificate (Medical Slip)',
    icon: 'event_busy',
    accentColor: 'primary',
    description:
      'Official absence certification for acute illnesses (gastroenteritis, migraine, viral respiratory tract infections) precluding standard workplace or university attendance.',
    bullets: [
      'Recognized by major employers across BPO, logistics, and tech hubs',
      'Standard coverage for 1 to 3 days dependent upon clinical triage severity',
      'Includes direct digital practitioner verification badge and timestamp',
    ],
    categoryLabel: 'Category: Absence Triage',
    ctaLabel: 'Apply Now',
  },
  {
    id: 'fitness',
    title: 'Medical Fitness (Fit to Work)',
    icon: 'fitness_center',
    accentColor: 'secondary',
    description:
      'Evaluated return-to-work or pre-employment clinical clearance affirming patient recovery from recent non-contagious ailments or light duty qualifications.',
    bullets: [
      'Post-illness return clearance adhering to company HR risk standards',
      'Documentation of physical readiness for office or academic settings',
      'Optional restrictions notation (e.g. lifting limits, hybrid deferrals)',
    ],
    categoryLabel: 'Category: Re-entry Clearance',
    ctaLabel: 'Apply Now',
  },
  {
    id: 'unfit-to-fly',
    title: 'Unfit to Fly / Travel Assessment',
    icon: 'flight_takeoff',
    accentColor: 'tertiary',
    description:
      'Medical evaluation certifying acute travel contraindications (severe ear barotrauma, contagious fever, acute gastrointestinal disorders) for airlines & insurers.',
    bullets: [
      'Structured for claim filing with regional carriers (SIA, AirAsia, Cebu Pacific)',
      'Explicit non-emergency flight contraindication criteria documentation',
      'Travel insurance policy reimbursement documentation format',
    ],
    categoryLabel: 'Category: Aviation & Insurance',
    ctaLabel: 'Apply Now',
  },
  {
    id: 'general',
    title: 'General Medical Certificate',
    icon: 'description',
    accentColor: 'primary',
    description:
      'Formal independent clinical verification for academic exams, administrative deadline extensions, judicial summons excuses, or consular visas.',
    bullets: [
      'Formalized institution-ready presentation with practitioner register numbers',
      'Customizable justification field reflecting reported medical history',
      'Secure tamper-evident digital seal and registry lookup hash',
    ],
    categoryLabel: 'Category: Institutional Clearance',
    ctaLabel: 'Apply Now',
  },
];

export const SEA_GUIDES: ClinicalGuide[] = [
  {
    id: 'sg-mom-mc',
    brand: 'dr-certificate',
    category: 'Singapore MOH & MOM',
    readTime: '6 min read',
    title: 'Singapore MOM Regulations on Telemedicine Medical Certificates',
    jurisdiction: 'Singapore',
    excerpt:
      'Detailed breakdown of Ministry of Manpower circulars regarding valid electronic MCs issued through licensed telehealth providers in Singapore.',
    body: [
      'Under Singapore Ministry of Manpower (MOM) Employment Act guidelines, employers are required to recognize paid outpatient sick leave supported by medical certificates issued by registered medical practitioners, including electronic MCs from telemedicine consultations.',
      'To remain compliant with enterprise HR audit protocols, an electronic MC must display the practitioner’s full name, medical registration number, consultation timestamp, recommended rest dates, and a tamper-evident verification mechanism such as a cryptographic QR code.',
      'DrCertificate evaluations follow asynchronous clinical triage protocols where an independent doctor reviews reported symptoms, red-flag exclusions, and absence duration before digitally signing any certificate.',
    ],
  },
  {
    id: 'ph-bpo-fit',
    brand: 'dr-certificate',
    category: 'Philippines BPO',
    readTime: '8 min read',
    title: 'Philippines BPO Absence Guidelines & Fit-to-Work Clearance',
    jurisdiction: 'Philippines',
    excerpt:
      'Standard operating procedures for IT-BPO shift employees returning to high-density floor environments post-infectious GI or respiratory episodes.',
    body: [
      'Across Metro Manila, Cebu, and Davao IT-BPM hubs, HR teams distinguish sharply between an initial Sick Leave Certificate (explaining unscheduled absence) and a Fit-to-Work clearance required prior to resuming floor shifts.',
      'For acute gastroenteritis, influenza-like illness, or conjunctivitis, occupational health teams typically mandate symptom-free clearance for 24 hours before badge reactivation.',
      'Our Fit-to-Work certificates specify recovery status, infectious clearance, and any temporary ergonomic or shift-timing accommodations recommended by the evaluating physician.',
    ],
  },
  {
    id: 'asean-unfit-fly',
    brand: 'dr-certificate',
    category: 'Aviation Medicine',
    readTime: '5 min read',
    title: 'Understanding Unfit-to-Fly Criteria for Regional Airlines',
    jurisdiction: 'ASEAN Regional',
    excerpt:
      'IATA and ASEAN airline protocols on cabin altitude risk, recent middle ear barotrauma, infectious staging, and travel insurance claims.',
    body: [
      'Commercial aircraft cabins are pressurized to an equivalent altitude of 6,000 to 8,000 feet, causing trapped gases in the middle ear, sinuses, or gastrointestinal tract to expand by up to 30%.',
      'Passengers experiencing acute otitis media, severe sinusitis, febrile viral illness, or acute gastroenteritis risk tympanic perforation or in-flight clinical deterioration.',
      'Regional carriers including Singapore Airlines, AirAsia, and Cebu Pacific accept dated Unfit-to-Fly documentation citing non-emergency clinical contraindications and specific non-travel windows for fare rebooking or travel insurance claims.',
    ],
  },
  {
    id: 'sea-25-conditions',
    brand: 'dr-certificate',
    category: 'Clinical Scope',
    readTime: '11 min read',
    title: '25 Verifiable Non-Emergency Conditions in Telehealth',
    jurisdiction: 'All 10 ASEAN Nations',
    excerpt:
      'Comprehensive list of appropriate ambulatory diagnoses: acute migraine, mild gastrointestinal upset, pharyngitis, allergic rhinitis, and sprains.',
    body: [
      'Asynchronous telehealth triage is clinically safe and effective for self-limiting, non-emergency ambulatory conditions that do not require immediate physical auscultation, imaging, or emergency intervention.',
      'Commonly evaluated categories include acute tension headaches and migraines, uncomplicated upper respiratory tract infections, mild acute gastroenteritis without dehydration red flags, dysmenorrhea, acute lumbar strain, and allergic flares.',
      'Any submission presenting emergency red flags—such as chest pain, neurological deficit, high persistent fever with neck stiffness, or severe dyspnea—is automatically routed away from certificate issuance toward local emergency services.',
    ],
  },
  {
    id: 'id-surat-sakit',
    brand: 'dr-certificate',
    category: 'Indonesia Labor',
    readTime: '5 min read',
    title: 'Surat Keterangan Sakit Compliance for Indonesian Enterprises',
    jurisdiction: 'Indonesia',
    excerpt:
      'How Indonesian Undang-Undang Ketenagakerjaan recognizes remote physician sick-leave notes across Jakarta, Surabaya, and Bali.',
    body: [
      'Indonesian corporate HR departments require a dated Surat Keterangan Sakit indicating the clinician’s registration credentials and the exact calendar days of advised rest.',
      'Our Indonesian assessment workflow generates bilingual documentation suitable for both local Indonesian HR teams and multinational regional headquarters.',
    ],
  },
  {
    id: 'my-employment-act',
    brand: 'dr-certificate',
    category: 'Malaysia Labor',
    readTime: '6 min read',
    title: 'Malaysian Employment Act Sick Leave & Private Practitioner MCs',
    jurisdiction: 'Malaysia',
    excerpt:
      'Entitlement tiers under Section 60F of the Employment Act 1955 and HR verification standards for outpatient certificates.',
    body: [
      'Under Section 60F of Malaysia’s Employment Act, employees are entitled to paid sick leave upon examination by a registered medical practitioner. Private HR departments increasingly validate digital certificates via QR registry lookups.',
    ],
  },
];

export const SEA_CONDITIONS: ClinicalCondition[] = [
  { id: 'c1', name: 'Acute Migraine & Tension Headache', category: 'Neurological', typicalAbsence: '1–2 days', summary: 'Photophobia, nausea, or incapacitating unilateral headache unresponsive to OTC analgesics.', telehealthEligible: true },
  { id: 'c2', name: 'Acute Viral Gastroenteritis (Mild)', category: 'Gastrointestinal', typicalAbsence: '1–3 days', summary: 'Nausea, cramping, or loose stools without signs of severe dehydration or bloody stool.', telehealthEligible: true },
  { id: 'c3', name: 'Upper Respiratory Tract Infection', category: 'Respiratory', typicalAbsence: '1–3 days', summary: 'Rhinorrhea, sore throat, low-grade fever, and malaise without shortness of breath.', telehealthEligible: true },
  { id: 'c4', name: 'Acute Pharyngitis / Tonsillitis', category: 'ENT', typicalAbsence: '1–3 days', summary: 'Painful swallowing and fatigue impairing vocal work (BPO/teaching).', telehealthEligible: true },
  { id: 'c5', name: 'Primary Dysmenorrhea', category: 'Gynecological', typicalAbsence: '1–2 days', summary: 'Acute menstrual cramping and systemic fatigue restricting sedentary or physical work.', telehealthEligible: true },
  { id: 'c6', name: 'Acute Lumbar / Cervical Strain', category: 'Musculoskeletal', typicalAbsence: '1–3 days', summary: 'Mechanical back or neck spasm without radiculopathy or trauma red flags.', telehealthEligible: true },
  { id: 'c7', name: 'Allergic Rhinitis / Urticaria Flare', category: 'Immunology', typicalAbsence: '1–2 days', summary: 'Acute histamine reaction requiring sedating antihistamines or rest.', telehealthEligible: true },
  { id: 'c8', name: 'Otitis Media / Barotrauma Risk', category: 'Aviation / ENT', typicalAbsence: '2–5 days', summary: 'Eustachian tube dysfunction creating unfit-to-fly contraindication for cabin pressurization.', telehealthEligible: true },
  { id: 'c9', name: 'Mild Anxiety / Acute Stress Reaction', category: 'Mental Health', typicalAbsence: '1–3 days', summary: 'Situational acute stress or sleep deprivation requiring short-term recovery.', telehealthEligible: true },
  { id: 'c10', name: 'Bacterial Conjunctivitis (Mild)', category: 'Ophthalmology', typicalAbsence: '2–3 days', summary: 'Contagious ocular discharge precluding shared office or food-service attendance.', telehealthEligible: true },
  { id: 'c11', name: 'Post-Viral Fatigue & Recovery', category: 'General', typicalAbsence: '1–2 days', summary: 'Ongoing asthenia following dengue, influenza, or COVID-19 recovery.', telehealthEligible: true },
  { id: 'c12', name: 'Minor Ankle / Wrist Sprain', category: 'Musculoskeletal', typicalAbsence: '1–3 days', summary: 'Non-weight-bearing soft tissue injury affecting commute or manual duties.', telehealthEligible: true },
];

export const SEA_FAQS: FaqItem[] = [
  {
    id: 'sea-faq-1',
    question: 'How does the doctor review process operate?',
    answer:
      'Once your online intake application is completed, a licensed medical doctor in our accredited network reviews your symptoms, medical declaration, and history. If the assessment confirms an ambulatory illness warranting rest or travel deference, the doctor authorizes and signs your digital certificate. If additional clinical context is necessary, the practitioner may contact you directly for clarification.',
  },
  {
    id: 'sea-faq-2',
    question: 'What happens if my certificate request is declined?',
    answer:
      'Clinical evaluations are professional medical determinations and are strictly non-refundable once reviewed by a practitioner, regardless of whether a certificate is granted or denied. Doctors uphold regulatory duty of care. Full refunds are processed exclusively in instances of a verified technical dispatch fault reported within 24 hours of submission where no clinical assessment took place.',
  },
  {
    id: 'sea-faq-3',
    question: 'What are the active doctor triage operating hours?',
    answer:
      'Our doctor evaluation desk operates between 9:00 AM – 9:00 PM IST (Monday through Saturday) and 10:00 AM – 8:00 PM IST (Sunday). Submissions made during operational windows are typically evaluated in approximately 30 minutes. Applications submitted outside of shift hours are queued and prioritized by the earliest duty practitioner the following morning.',
  },
  {
    id: 'sea-faq-4',
    question: 'Are these certificates accepted by employers in Singapore and the Philippines?',
    answer:
      'Yes. In Singapore, certificates comply with Ministry of Manpower guidelines governing electronic sick leaves from registered telemedicine practitioners. In the Philippines, documents include standard physician medical license accreditation suitable for BPO, multinational corporate human resources, and university academic excuse protocols.',
  },
  {
    id: 'sea-faq-5',
    question: 'How is patient privacy and personal health data protected?',
    answer:
      'All clinical records are collected via encrypted transmission compliant with regional privacy laws. Patient medical questionnaire entries are permanently expunged via an automated 15-day purge protocol following certificate dispatch, retaining solely an encrypted hash and serial verification number in our registry to facilitate employer lookup.',
  },
];
