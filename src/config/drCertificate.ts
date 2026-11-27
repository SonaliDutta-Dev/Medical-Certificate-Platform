import { BrandConfig } from '@/types/brand';

export const drCertificateConfig: BrandConfig = {
  id: 'dr-certificate',
  slug: '/dr-certificate',
  brandName: 'DrCertificate',
  shortMark: 'Dr',
  logoIcon: 'verified',
  tagline: 'Southeast Asia Telehealth',
  regionLabel: 'Southeast Asia · 10 Countries',
  officialSiteUrl: 'https://drcertificate.com/',
  officialEmail: 'care@drcertificate.com',
  applicationFormUrl: 'https://forms.drcertificate.com/',
  metadata: {
    title: 'DrCertificate | Medical Certificates Across 10 Southeast Asian Countries',
    description:
      'Doctor-reviewed online medical certificates across 10 Southeast Asian countries. Reviewed by certified doctors (MBBS, MD, or MS) and emailed as PDF if approved.',
  },
  theme: {
    headerShadow: 'shadow-[0_1px_8px_rgba(0,49,126,0.06)]',
    brandText: 'text-primary',
    brandBg: 'bg-primary',
    brandHoverBg: 'hover:bg-primary-container',
    brandOnBg: 'text-on-primary',
    brandShadow: 'shadow-[0_4px_14px_rgba(30,72,157,0.25)]',
    softBg: 'bg-surface-container',
    softHoverBg: 'hover:bg-surface-container-high',
    badgeBg: 'bg-surface-container-high',
    badgeText: 'text-primary',
    accentText: 'text-primary',
    accentIcon: 'text-primary',
    ringFocus: 'focus:ring-primary',
    cardBorderActive: 'border-primary',
    cardBgActive: 'bg-primary/5',
    heroGlowPrimary: 'bg-primary-container/10',
    heroGlowSecondary: 'bg-secondary/5',
    stepCircleClasses: [
      'bg-surface-container text-primary',
      'bg-surface-container text-primary',
      'bg-surface-container text-primary',
    ],
    serviceButtonClass: 'bg-surface-container-high text-primary hover:bg-primary hover:text-on-primary',
  },
  navLinks: [
    { label: 'Services', action: 'scroll', target: 'sea-services' },
    { label: 'Countries', action: 'scroll', target: 'sea-countries' },
    { label: 'How It Works', action: 'scroll', target: 'sea-how-it-works' },
    { label: 'Guides', action: 'guides', target: 'guides' },
    { label: 'Conditions', action: 'conditions', target: 'conditions' },
    { label: 'FAQs', action: 'scroll', target: 'sea-faqs' },
  ],
  primaryCtaLabel: 'Apply Now',
  hero: {
    eyebrow: 'Southeast Asia Online Medical Certificates',
    eyebrowMeta: '10 Countries Covered',
    secondaryBadge: 'Reviewed by certified doctors (MBBS, MD, or MS) · Ages 16+',
    headlinePrefix: 'Medical certificates,',
    headlineHighlight: 'without the unnecessary hassle.',
    subtitle:
      'Fill in a short online form from your phone or laptop across 10 Southeast Asian countries. A certified doctor reviews your request and emails your PDF certificate if approved.',
    primaryCta: 'Apply Now',
    secondaryCtaLabel: 'Explore 10 SEA Countries',
    secondaryCtaAction: 'scroll-countries',
    microProofs: [
      { icon: 'verified_user', text: 'Certified doctor (MBBS, MD, or MS)' },
      { icon: 'chat', text: 'Digital chat review (no video/in-person)' },
      { icon: 'mail', text: 'PDF emailed if approved (~30 mins)' },
    ],
    centerpiece: {
      eyebrow: 'DrCertificate Clinical Workflow',
      title: 'Individual Doctor Assessment · Single-Use Official PDFs',
      statusBadge: '365 Days · Fitness Hours 9 AM–9 PM IST (Mon–Sat)',
      metrics: [
        {
          label: 'Typical Turnaround',
          value: '~30 Mins',
          description: 'Average time from payment & complete details to decision',
          icon: 'schedule',
        },
        {
          label: 'Southeast Asia Coverage',
          value: '10 Countries',
          description: 'Singapore (25 SGD), Philippines (399 PHP*), Malaysia (30 MYR) & 7 more',
          icon: 'public',
        },
        {
          label: 'Consultation Format',
          value: 'Digital Chat',
          description: 'Every request assessed individually; approval is never guaranteed',
          icon: 'mark_chat_read',
        },
      ],
      footerText:
        'Check country pricing below or confirm the exact dynamic fee at the bottom of the application form before paying.',
      footerLinkLabel: 'View 10 Countries & Pricing',
      footerLinkTarget: 'sea-countries',
    },
  },
  countriesSection: {
    id: 'sea-countries',
    badge: 'Regional Availability',
    title: '10 Southeast Asian Countries',
    subtitle:
      'Published rates on DrCertificate: 25 SGD in Singapore, 399 PHP in the Philippines (349 PHP shown on the Philippines page), and 30 MYR in Malaysia. Pricing for the remaining 7 countries is dynamic and shown at checkout.',
    searchPlaceholder: 'Search country or currency...',
    searchAriaLabel: 'Search Southeast Asian country or currency',
    initialFeaturedOnly: false,
    emptySearchMessage: 'No country matched your search. DrCertificate serves all 10 Southeast Asian countries listed.',
    items: [
      {
        id: 'singapore',
        name: 'Singapore',
        badgeText: 'SGD · Published Rate',
        priceDisplay: '25 SGD',
        description:
          'Online medical certificates for workplaces, colleges, schools, and travel in Singapore. Employers can request verification via official channels.',
        secondaryMetaLabel: 'Coverage',
        secondaryMetaValue: 'Singapore',
        keywords: 'singapore sgd 25 mc sick leave fitness',
        externalUrl: 'https://drcertificate.com/sg/medical-certificates-online-in-singapore/',
      },
      {
        id: 'philippines',
        name: 'Philippines',
        badgeText: 'PHP · Published Rate',
        priceDisplay: '399 PHP*',
        description:
          'Doctor-reviewed certificates for residents, BPO/corporate employees, and students in the Philippines. (*Homepage table: 399 PHP; PH country page: 349 PHP.)',
        secondaryMetaLabel: 'Checkout',
        secondaryMetaValue: 'Confirmed on form',
        keywords: 'philippines php pesos 399 349 bpo manila cebu',
        externalUrl: 'https://drcertificate.com/ph/medical-certificates-online-in-philippines/',
      },
      {
        id: 'malaysia',
        name: 'Malaysia',
        badgeText: 'MYR · Published Rate',
        priceDisplay: '30 MYR',
        description:
          'Non-emergency outpatient medical certificates for workplace sick leave, fitness, and academic requirements in Malaysia.',
        secondaryMetaLabel: 'Coverage',
        secondaryMetaValue: 'Malaysia',
        keywords: 'malaysia myr 30 rm kuala lumpur',
        externalUrl: 'https://drcertificate.com/',
      },
      {
        id: 'indonesia',
        name: 'Indonesia',
        badgeText: 'Dynamic Pricing',
        priceDisplay: 'At checkout',
        description:
          'Online doctor review for non-emergency sick leave, fitness, unfit-to-fly, and general medical certificates in Indonesia.',
        secondaryMetaLabel: 'Pricing',
        secondaryMetaValue: 'Shown on form',
        keywords: 'indonesia jakarta bali dynamic checkout',
        externalUrl: 'https://drcertificate.com/',
      },
      {
        id: 'thailand',
        name: 'Thailand',
        badgeText: 'Dynamic Pricing',
        priceDisplay: 'At checkout',
        description:
          'Individual clinical review for workplace, university, and travel medical certificates across Thailand.',
        secondaryMetaLabel: 'Pricing',
        secondaryMetaValue: 'Shown on form',
        keywords: 'thailand bangkok phuket chiang mai',
        externalUrl: 'https://drcertificate.com/',
      },
      {
        id: 'vietnam',
        name: 'Vietnam',
        badgeText: 'Dynamic Pricing',
        priceDisplay: 'At checkout',
        description:
          'Certified doctor assessment for sick leave, general fitness, and administrative medical documentation in Vietnam.',
        secondaryMetaLabel: 'Pricing',
        secondaryMetaValue: 'Shown on form',
        keywords: 'vietnam hanoi ho chi minh city',
        externalUrl: 'https://drcertificate.com/vn/medical-certificates-online-in-vietnam/',
      },
      {
        id: 'cambodia',
        name: 'Cambodia',
        badgeText: 'Dynamic Pricing',
        priceDisplay: 'At checkout',
        description:
          'Online medical review for non-emergency absence, fitness, and travel certificates in Cambodia.',
        secondaryMetaLabel: 'Pricing',
        secondaryMetaValue: 'Shown on form',
        keywords: 'cambodia phnom penh',
        externalUrl: 'https://drcertificate.com/cb/medical-certificates-online-in-cambodia/',
      },
      {
        id: 'laos',
        name: 'Laos',
        badgeText: 'Dynamic Pricing',
        priceDisplay: 'At checkout',
        description:
          'Remote certified doctor assessment for non-emergency medical certificate requests in Laos.',
        secondaryMetaLabel: 'Pricing',
        secondaryMetaValue: 'Shown on form',
        keywords: 'laos vientiane',
        externalUrl: 'https://drcertificate.com/',
      },
      {
        id: 'myanmar',
        name: 'Myanmar',
        badgeText: 'Dynamic Pricing',
        priceDisplay: 'At checkout',
        description:
          'Digital chat assessment for eligible non-emergency workplace, academic, and travel certificate needs.',
        secondaryMetaLabel: 'Pricing',
        secondaryMetaValue: 'Shown on form',
        keywords: 'myanmar yangon',
        externalUrl: 'https://drcertificate.com/mn/medical-certificates-online-in-myanmar/',
      },
      {
        id: 'brunei',
        name: 'Brunei',
        badgeText: 'Dynamic Pricing',
        priceDisplay: 'At checkout',
        description:
          'Online assessment by certified doctors for sick leave, fitness, unfit-to-fly, and general certificates in Brunei.',
        secondaryMetaLabel: 'Pricing',
        secondaryMetaValue: 'Shown on form',
        keywords: 'brunei darussalam bandar seri begawan',
        fullSpan: true,
        externalUrl: 'https://drcertificate.com/br/medical-certificates-online-in-brunei/',
      },
    ],
  },
  servicesSection: {
    id: 'sea-services',
    badge: '4 Certificate Types',
    title: 'Choose the Certificate You Need',
    subtitle:
      'Every request is assessed individually by a certified doctor (MBBS, MD, or MS). Issuing a certificate, its content, and its duration are solely at the reviewing doctor’s discretion.',
    columns: 2,
    items: [
      {
        id: 'sick-leave',
        title: 'Sick Leave Certificate',
        subtitle: 'Workplace, college, or school absence',
        icon: 'event_busy',
        description:
          'Documents a period of illness for your workplace, college, or school, subject to their acceptance policies. Typically up to 7 days for generic symptoms.',
        bullets: [
          'Office leave and work-from-home absence documentation',
          'College or school medical absence requests',
          'Addressed to the organisation you submit it to (single-use)',
        ],
        categoryLabel: 'Sick Leave',
        ctaLabel: 'Apply for Sick Leave',
        externalUrl: 'https://drcertificate.com/sick-leave-certificate/',
      },
      {
        id: 'medical-fitness',
        title: 'Medical Fitness Certificate',
        subtitle: 'Jobs, admissions, travel, or sports',
        icon: 'fitness_center',
        description:
          'For jobs, university admission, travel, or physical activities where a doctor’s opinion on your fitness is requested. Fitness notes are generally valid for 30 days.',
        bullets: [
          'Joining a new job or pre-employment clearance',
          'College and university admissions',
          'Sports and physical activity participation',
        ],
        categoryLabel: 'Medical Fitness',
        ctaLabel: 'Apply for Medical Fitness',
        externalUrl: 'https://drcertificate.com/medical-fitness-certificate/',
      },
      {
        id: 'unfit-to-fly',
        title: 'Unfit to Fly Certificate',
        subtitle: 'Illness or recovery before a flight',
        icon: 'flight_takeoff',
        description:
          'For when illness, injury, or another health concern means you should not travel by air. Note: DrCertificate certificates cannot be used for insurance claims.',
        bullets: [
          'Evaluates non-emergency illness before scheduled travel',
          'Documents medical advice against air travel during recovery',
          'Accepted subject to your airline’s individual policy',
        ],
        categoryLabel: 'Air Travel',
        ctaLabel: 'Apply for Unfit to Fly',
        externalUrl: 'https://drcertificate.com/unfit-to-fly/',
      },
      {
        id: 'general-medical',
        title: 'General Medical Certificate',
        subtitle: 'Personal or administrative needs',
        icon: 'description',
        description:
          'For other personal or official administrative needs where a doctor’s certificate is requested. Cannot be used for submission in India, legal proceedings, or insurance.',
        bullets: [
          'Personal records and administrative deferrals',
          'Includes doctor registration number, digital signature, and date',
          'Verifiable by recipient organisations through official email channels',
        ],
        categoryLabel: 'General Medical',
        ctaLabel: 'Apply for General Medical',
        externalUrl: 'https://drcertificate.com/general-medical-certificate/',
      },
    ],
  },
  howItWorksSection: {
    id: 'sea-how-it-works',
    badge: 'How It Works',
    title: 'Three Simple Steps, With a Doctor Checking Every Request',
    subtitle:
      'Service operates 365 days a year. Fitness cases are reviewed 9:00 AM–9:00 PM IST (Mon–Sat) and 10:00 AM–8:00 PM IST (Sun).',
    steps: [
      {
        numberLabel: '01',
        title: 'Fill in the Online Application',
        description:
          'Provide your full name, age (16+), contact details, email address, certificate type, and accurate health details on the secure DrCertificate application form.',
        footerLabel: '100% online from phone or laptop',
        footerIcon: 'smartphone',
      },
      {
        numberLabel: '02',
        title: 'Certified Doctor Reviews Your Request',
        description:
          'A registered doctor (MBBS, MD, or MS) reviews your submission. Consultations happen via secure digital chat only (no video or in-person visits); vitals may be requested by email.',
        footerLabel: 'No diagnosis, treatment, or prescriptions',
        footerIcon: 'verified',
      },
      {
        numberLabel: '03',
        title: 'Receive Your Certificate by Email, If Approved',
        description:
          'If medically appropriate, your single-use PDF certificate with doctor registration number, signature, and date is emailed in ~30 minutes. Payments are non-refundable if declined.',
        footerLabel: 'Organisations verify via official channels',
        footerIcon: 'mark_email_read',
      },
    ],
    ctaBanner: {
      title: 'Confirm acceptance with your employer, school, or airline before paying.',
      subtitle:
        'Each organisation sets its own acceptance rules, and payment pays for the doctor’s assessment rather than a guaranteed certificate.',
      buttonLabel: 'Open Application Handoff',
    },
  },
  resourcesSection: {
    id: 'sea-guides',
    badge: 'Guides & Common Conditions',
    title: 'Applicant Guides & Supported Conditions',
    subtitle:
      'Verified guides and common non-emergency conditions covered on DrCertificate. Full regional articles are hosted on drcertificate.com/guides/.',
    externalLabel: 'Open Full Guides on drcertificate.com',
    externalUrl: 'https://drcertificate.com/guides/',
    guides: [
      {
        id: 'how-to-get-certificate',
        category: 'Process',
        readTime: '3 min read',
        title: 'How to Get an Online Medical Certificate in Southeast Asia',
        jurisdiction: 'All 10 SEA Countries',
        excerpt:
          'What details to prepare before applying, how digital chat review works, and how PDF certificates are delivered.',
        body: [
          'Applicants aged 16 and over in the 10 supported Southeast Asian countries complete the online form with their full name, age, contact details, certificate type, dates, and accurate symptom information.',
          'A certified doctor (MBBS, MD, or MS) reviews each submission individually and may request vitals or follow-up details via secure digital chat or email.',
          'If approved, the single-use PDF certificate is sent to your email address. Because payments cover the doctor’s clinical review, fees are non-refundable even if declined.',
        ],
        externalUrl: 'https://drcertificate.com/guides/',
      },
      {
        id: 'what-certificate-includes',
        category: 'Verification',
        readTime: '3 min read',
        title: 'What a Valid Medical Certificate Should Include',
        jurisdiction: 'Employer & Academic',
        excerpt:
          'Standard fields included on an approved DrCertificate PDF and how recipient organisations verify authenticity.',
        body: [
          'Each approved certificate includes the patient’s name, issue date, doctor’s assessment, advised rest or validity period, doctor’s qualification, registration number, and digital signature.',
          'Organisations can request verification through official institutional email channels to care@drcertificate.com with the applicant copied; clinical disclosures are never shared without consent.',
        ],
        externalUrl: 'https://drcertificate.com/guides/',
      },
      {
        id: 'sick-leave-vs-fitness',
        category: 'Eligibility',
        readTime: '3 min read',
        title: 'Sick Leave Certificate vs. Medical Fitness Certificate',
        jurisdiction: 'Workplace & Study',
        excerpt:
          'Understanding which document matches absence reporting versus return-to-work, admissions, or physical activity clearance.',
        body: [
          'A Sick Leave Certificate documents a period of illness (typically up to 7 days for generic symptoms, at the doctor’s discretion) for employers, schools, or colleges.',
          'A Medical Fitness Certificate confirms fitness for joining a new job, university admission, or physical activities and is generally valid for 30 days.',
        ],
        externalUrl: 'https://drcertificate.com/guides/',
      },
      {
        id: 'if-doctor-declines',
        category: 'Policy',
        readTime: '2 min read',
        title: 'What Happens If the Doctor Declines Your Request',
        jurisdiction: 'All 10 SEA Countries',
        excerpt:
          'Why doctors decline roughly 2% of submissions and how the non-refundable review fee policy applies.',
        body: [
          'Every request is assessed independently by a certified doctor, who may decline a submission when details do not match, symptoms are inconsistent, or an in-person hospital visit is safer.',
          'Because payment funds the independent physician review rather than a guaranteed document, declined requests are non-refundable. Only verified technical billing faults reported within 24 hours are eligible for refund review.',
        ],
        externalUrl: 'https://drcertificate.com/refund-cancellation-policy/',
      },
    ],
    conditionsTitle: 'Common Non-Emergency Conditions Listed on DrCertificate',
    conditions: [
      {
        id: 'fever',
        name: 'Fever',
        category: 'General',
        typicalNote: 'Doctor’s discretion',
        summary: 'Uncomplicated mild-to-moderate fever without emergency red-flag symptoms.',
      },
      {
        id: 'flu',
        name: 'Flu',
        category: 'Respiratory',
        typicalNote: 'Up to 7 days (generic)',
        summary: 'Influenza-like malaise, body aches, and fatigue suitable for outpatient rest.',
      },
      {
        id: 'cold-cough',
        name: 'Cold and Cough',
        category: 'Respiratory',
        typicalNote: 'Up to 7 days (generic)',
        summary: 'Mild upper respiratory symptoms without breathing difficulty or chest pain.',
      },
      {
        id: 'back-pain',
        name: 'Back Pain',
        category: 'Musculoskeletal',
        typicalNote: 'Doctor’s discretion',
        summary: 'Non-traumatic mechanical back discomfort restricting desk or physical work.',
      },
      {
        id: 'food-poisoning',
        name: 'Food Poisoning',
        category: 'Gastrointestinal',
        typicalNote: 'Doctor’s discretion',
        summary: 'Mild acute stomach upset without severe dehydration or persistent high fever.',
      },
      {
        id: 'migraine',
        name: 'Migraine',
        category: 'Neurological',
        typicalNote: 'Doctor’s discretion',
        summary: 'Recurring or acute headache episodes precluding screen or workplace duties.',
      },
    ],
  },
  faqSection: {
    id: 'sea-faqs',
    badge: 'Frequently Asked Questions',
    title: 'DrCertificate Policies, Pricing & Eligibility',
    subtitle: 'Answers aligned directly with drcertificate.com.',
    items: [
      {
        id: 'sea-faq-1',
        question: 'When will I receive my medical certificate?',
        answer:
          'It usually takes about 30 minutes from payment and complete details to a decision. For fitness cases, doctors review requests from 9:00 AM to 9:00 PM IST Monday to Saturday, and 10:00 AM to 8:00 PM IST on Sunday. Approved certificates are emailed as a PDF.',
      },
      {
        id: 'sea-faq-2',
        question: 'What does an online medical certificate cost?',
        answer:
          'Published rates on DrCertificate are 25 SGD in Singapore, 399 PHP (349 PHP shown on the Philippines page) in the Philippines, and 30 MYR in Malaysia. For Indonesia, Thailand, Vietnam, Cambodia, Laos, Myanmar, and Brunei, the exact dynamic price is shown at the bottom of the application form before checkout.',
      },
      {
        id: 'sea-faq-3',
        question: 'What happens if the doctor does not issue my certificate?',
        answer:
          'The reviewing doctor decides independently whether a certificate is medically appropriate and may decline a request (for example, if details do not match or an in-person visit is needed). Payments are non-refundable, including when a request is declined, except for verified technical faults reported within 24 hours.',
      },
      {
        id: 'sea-faq-4',
        question: 'What can DrCertificate certificates NOT be used for?',
        answer:
          'DrCertificate is strictly for non-emergency situations for applicants aged 16 and older in the 10 listed Southeast Asian countries. Certificates cannot be used for submission in India, for legal or litigation purposes, or for insurance claims. Doctors do not diagnose, treat, or prescribe.',
      },
      {
        id: 'sea-faq-5',
        question: 'Do consultations require a video call, and how is my data handled?',
        answer:
          'No video or in-person visit is conducted; consultations occur exclusively via secure digital chat (and vitals may be requested via a secure email link). Per the Privacy Policy, personal and consultation data is stored on encrypted servers and generally deleted or anonymised 15 days after the transaction unless law requires longer.',
      },
    ],
  },
  emergencyNotice: {
    title: 'Not for Medical Emergencies · Outpatient Assessment Only',
    description:
      'If you have chest pain, trouble breathing, heavy bleeding, or other urgent symptoms, do not use this service. Go to the nearest emergency department or call your local emergency number immediately.',
    highlights: [
      'Singapore: 995',
      'Philippines: 911',
      'Malaysia: 999',
      'Indonesia: 112 / 118',
      'Thailand: 1669',
    ],
    badgeTop: 'Ages 16+ · Non-Emergency',
    badgeMain: 'No India / Legal / Insurance Use',
  },
  applicationModal: {
    title: 'Continue to DrCertificate Application',
    subtitle: 'Official form hosted at forms.drcertificate.com',
    pricingNote:
      'Exact local fee and currency are confirmed at the bottom of the official DrCertificate form before payment via Stripe.',
    consultationNote:
      'Note: This Next.js frontend does not process payments or simulate doctor approval. Submitting below opens the live DrCertificate form directly.',
    limitationsBullets: [
      'Consultations are via secure digital chat only (no video or in-person visits).',
      'Doctors do not diagnose, treat, or prescribe medications.',
      'Not valid for submission in India, legal litigation, or insurance claims.',
      'Payments are strictly non-refundable, including if the doctor declines the request.',
    ],
    redirectButtonLabel: 'Proceed to forms.drcertificate.com',
  },
  footer: {
    description:
      'Online platform connecting people aged 16+ in 10 Southeast Asian countries with independent certified doctors (MBBS, MD, or MS).',
    entityDetails: [
      { label: 'Held By', value: 'Health Venture OU' },
      {
        label: 'Address',
        value: 'KMC Armstrong Corporate Center, H.V. Dela Costa, Salcedo Village, Makati City, 1227 Metro Manila, Philippines',
      },
      { label: 'Governing Law', value: 'Republic of India (Courts at Cuttack, Odisha)' },
      { label: 'Support Email', value: 'care@drcertificate.com' },
    ],
    resourcesHeading: 'Guides & Conditions',
    legalHeading: 'Legal & Verification',
    emergencyDisclaimer:
      'DrCertificate is not for medical emergencies. Issuing a certificate is always at the reviewing doctor’s discretion, and acceptance depends on the recipient organisation’s policies.',
    copyright: '© 2026 DrCertificate. All rights reserved.',
  },
  legalDocs: [
    {
      id: 'terms',
      label: 'Terms of Use (Indian Law)',
      title: 'Terms of Use — DrCertificate.com',
      jurisdiction: 'Laws of the Republic of India · Exclusive Jurisdiction: Cuttack, Odisha',
      externalUrl: 'https://drcertificate.com/terms-of-use/',
      paragraphs: [
        'DrCertificate.com operates solely as a digital platform connecting users aged 16+ with independent licensed medical professionals (MBBS, MD, or MS). The platform does not provide medical diagnosis, treatment, or prescriptions.',
        'All consultations occur exclusively via secure digital chat—no in-person or video consultations are provided. Approved certificates are delivered electronically as PDFs.',
        'Certificates cannot be used for submission in India, fraudulent purposes, insurance claims, or legal litigation. All contractual obligations and disputes are governed by the laws of the Republic of India with exclusive jurisdiction at Cuttack, Odisha.',
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy Policy (15-Day Retention)',
      title: 'Privacy & Data Protection Policy',
      jurisdiction: 'Encrypted Servers · 15-Day Retention Window',
      externalUrl: 'https://drcertificate.com/privacy-policy/',
      paragraphs: [
        'DrCertificate collects only essential personal, medical, transactional (Stripe), and technical data needed to facilitate medical consultations and prevent misuse.',
        'Personal and consultation data is stored on encrypted servers and generally retained for fifteen (15) days post-transaction, after which it is deleted or anonymized unless law requires longer retention. User data is never sold or rented.',
      ],
    },
    {
      id: 'refund',
      label: 'Refund & Cancellation Policy',
      title: 'Payments, Refund & Cancellation Policy',
      jurisdiction: 'HealthVenture · DrCertificate.com',
      externalUrl: 'https://drcertificate.com/refund-cancellation-policy/',
      paragraphs: [
        'Payment is for the independent medical assessment and does not guarantee certificate issuance. All payments are final and strictly non-refundable, including in cases of doctor rejection, user error, change of intent, or third-party non-acceptance.',
        'The sole exception is a verified technical fault reported within 24 hours of payment by emailing care@drcertificate.com with transaction proof where no review took place.',
      ],
    },
    {
      id: 'verification',
      label: 'Verification for Organisations',
      title: 'Institutional Verification Procedure',
      jurisdiction: 'care@drcertificate.com',
      externalUrl: 'https://drcertificate.com/terms-of-use/',
      paragraphs: [
        'Employers, schools, and airlines can verify certificate authenticity only by sending an official request from an institutional email domain to care@drcertificate.com with the applicant copied.',
        'Verification confirms issuance date and validity period without disclosing sensitive clinical notes unless the applicant provides explicit written consent.',
      ],
    },
  ],
};
