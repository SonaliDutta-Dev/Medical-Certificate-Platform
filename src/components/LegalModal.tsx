import React from 'react';
import { LegalDocKey } from '../types';

interface LegalModalProps {
  docKey: LegalDocKey | null;
  onClose: () => void;
}

const LEGAL_DOCS: Record<
  LegalDocKey,
  { title: string; jurisdiction: string; paragraphs: string[] }
> = {
  'terms-sea': {
    title: 'Terms of Service (Southeast Asia Operations)',
    jurisdiction: 'Indian Jurisdiction & ASEAN Cross-Border Operations',
    paragraphs: [
      'DrCertificate operates as an asynchronous outpatient telehealth intake and medical evaluation routing service across 10 Southeast Asian jurisdictions.',
      'Certificates are issued strictly at the independent clinical discretion of a licensed medical practitioner following review of the patient’s submitted symptoms and history.',
      'DrCertificate is strictly limited to non-emergency ambulatory care and does not substitute for emergency hospital care.',
    ],
  },
  'terms-eu': {
    title: 'Terms of Service (Estonian Law & EU Operations)',
    jurisdiction: 'HealthVenture OÜ · Harju maakond, Tallinn, Estonia',
    paragraphs: [
      'GetMedicalCertificate is operated by HealthVenture OÜ, registered in Tallinn, Estonia, facilitating cross-border asynchronous medical consultations under EU Directive 2011/24/EU.',
      'Standard medical certificate requests carry a fixed €34.99 fee (€44.99 for complex bespoke visa or legal documentation).',
      'Practitioners retain full clinical autonomy to approve, request clarification, or decline any submission on safety grounds.',
    ],
  },
  'privacy-sea': {
    title: 'Privacy Policy & 15-Day Automated Purge',
    jurisdiction: 'ASEAN Data Protection & Encrypted Intake',
    paragraphs: [
      'All intake submissions are transmitted over 256-bit TLS encryption.',
      'Patient symptom records and supporting attachments are automatically and irreversibly purged 15 days after certificate dispatch, retaining only a cryptographic hash and serial reference number for employer verification.',
    ],
  },
  'privacy-eu': {
    title: 'GDPR Article 9 & 15-Day Auto-Deletion Guarantee',
    jurisdiction: 'EU General Data Protection Regulation (GDPR Art. 9)',
    paragraphs: [
      'Health data constitutes Special Category Data under GDPR Article 9. HealthVenture OÜ enforces data minimization and an automated 15-day purge window on all active clinical questionnaire payloads.',
      'Only the minimal cryptographic verification hash and practitioner license signature remain searchable via the Employer Verification Portal.',
    ],
  },
  'refund-sea': {
    title: '24-Hour Technical Fault Refund Policy',
    jurisdiction: 'DrCertificate Clinical Fee Policy',
    paragraphs: [
      'Clinical evaluations are professional medical determinations and are non-refundable once reviewed by a registered physician, regardless of outcome.',
      'Full refunds are issued exclusively in cases of verified technical dispatch faults reported within 24 hours of submission where no clinical assessment took place.',
    ],
  },
  'refund-eu': {
    title: 'European Consumer Fairness & Fee Refund Policy',
    jurisdiction: 'GetMedicalCertificate (€34.99 Flat Fee)',
    paragraphs: [
      'If an evaluating European doctor determines that a patient’s condition requires in-person emergency care or falls outside safe asynchronous telehealth protocols, the application is declined and the €34.99 consultation fee is refunded in full.',
    ],
  },
  'verification-protocol': {
    title: 'Cryptographic QR Verification Protocol',
    jurisdiction: 'Employer, Airline & University Registry',
    paragraphs: [
      'Every issued PDF includes a SHA-256 verification hash, practitioner license registration identifier, and direct QR lookup code.',
      'Employers, airlines, and academic registrars can validate authenticity instantaneously through the Verification Portal without accessing underlying patient symptom disclosures.',
    ],
  },
  'eu-directive': {
    title: 'EU Cross-Border Healthcare Directive 2011/24/EU Compliance',
    jurisdiction: 'European Union & UK GMC Alignment',
    paragraphs: [
      'Directive 2011/24/EU supports cross-border recognition of clinical assessments issued by accredited European medical practitioners across EU member states.',
      'For UK employees, private medical certificates from registered doctors satisfy Department for Work and Pensions (DWP) evidentiary requirements for absences exceeding the 7-day self-certification window.',
    ],
  },
};

export const LegalModal: React.FC<LegalModalProps> = ({ docKey, onClose }) => {
  if (!docKey) return null;
  const doc = LEGAL_DOCS[docKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="w-full max-w-xl rounded-3xl bg-surface-container-lowest shadow-2xl border border-outline-variant/40 overflow-hidden">
        <div className="px-6 py-4 bg-surface-container-low border-b border-surface-container flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-secondary">
              {doc.jurisdiction}
            </div>
            <h2 id="legal-modal-title" className="text-lg font-bold text-on-surface">
              {doc.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
        <div className="p-6 space-y-4">
          {doc.paragraphs.map((p, idx) => (
            <p key={idx} className="text-sm text-on-surface-variant leading-relaxed">
              {p}
            </p>
          ))}
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-primary text-on-primary text-xs font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
