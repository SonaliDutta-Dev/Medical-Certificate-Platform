import React, { useEffect, useState } from 'react';
import { SEA_COUNTRIES } from '../data/seaData';
import { EU_TERRITORIES } from '../data/euData';
import { IssuedCertificateRecord } from '../types';

interface IntakeModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: 'dr-certificate' | 'get-medical-certificate';
  initialCountry?: string;
  initialCertificateType?: string;
  onIssuedCertificate: (record: IssuedCertificateRecord) => void;
  onOpenVerification: (refId: string) => void;
}

const SYMPTOM_OPTIONS = [
  'Acute Viral Upper Respiratory Infection',
  'Acute Migraine / Severe Tension Headache',
  'Mild Acute Gastroenteritis',
  'Primary Dysmenorrhea / Acute Fatigue',
  'Acute Lumbar / Cervical Muscle Strain',
  'Middle Ear Barotrauma / Sinusitis (Travel)',
  'Post-Illness Recovery / Return-to-Work Fitness',
  'Competitive Marathon / Sports Fitness Clearance',
];

export const IntakeModal: React.FC<IntakeModalProps> = ({
  isOpen,
  onClose,
  brand,
  initialCountry,
  initialCertificateType,
  onIssuedCertificate,
  onOpenVerification,
}) => {
  const isSea = brand === 'dr-certificate';

  const [country, setCountry] = useState<string>(
    initialCountry || (isSea ? 'Singapore' : 'United Kingdom')
  );
  const [certType, setCertType] = useState<string>(
    initialCertificateType ||
      (isSea ? 'Sick Leave Certificate (Medical Slip)' : 'Sick Leave Certificate')
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [idReference, setIdReference] = useState('');
  const [symptom, setSymptom] = useState(SYMPTOM_OPTIONS[0]);
  const [clinicalNotes, setClinicalNotes] = useState('');
  const [startDate, setStartDate] = useState('2026-11-27');
  const [endDate, setEndDate] = useState('2026-11-29');
  const [redFlagConfirmed, setRedFlagConfirmed] = useState(false);
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<IssuedCertificateRecord | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCountry(initialCountry || (isSea ? 'Singapore' : 'United Kingdom'));
      setCertType(
        initialCertificateType ||
          (isSea ? 'Sick Leave Certificate (Medical Slip)' : 'Sick Leave Certificate')
      );
      setError(null);
      setSubmittedRecord(null);
    }
  }, [isOpen, initialCountry, initialCertificateType, isSea]);

  if (!isOpen) return null;

  const selectedSeaCountry = SEA_COUNTRIES.find((c) => c.name === country);
  const feeDisplay = isSea
    ? selectedSeaCountry?.price || 'S$35'
    : certType.toLowerCase().includes('general')
      ? '€34.99 / €44.99'
      : '€34.99';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || fullName.trim().length < 2) {
      setError('Please enter the patient’s full legal name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please provide a valid email address for encrypted PDF delivery.');
      return;
    }
    if (!idReference.trim()) {
      setError('Please enter a government ID or passport reference number.');
      return;
    }
    if (!redFlagConfirmed) {
      setError(
        'You must confirm this is a non-emergency outpatient request without acute emergency red flags.'
      );
      return;
    }
    if (!privacyAgreed) {
      setError('Please acknowledge the 15-day automated data purge and clinical review policy.');
      return;
    }

    const prefix = isSea ? 'DRC' : 'GMC';
    const countryCode = country.slice(0, 2).toUpperCase();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `${prefix}-${countryCode}-2026-${randomNum}`;
    const hash = Math.random().toString(16).slice(2, 18);

    const record: IssuedCertificateRecord = {
      referenceId,
      brand,
      patientName: fullName.trim(),
      country,
      certificateType: certType,
      issuedDate: '2026-11-27',
      validFrom: startDate,
      validTo: endDate,
      practitionerName: isSea ? 'Dr. Priya Nair, MBBS' : 'Dr. Elena Lindqvist, MD',
      licenseNumber: isSea ? 'SMC-M48291C' : 'EU-EE-MD-49201',
      status: 'Verified',
      hash,
    };

    onIssuedCertificate(record);
    setSubmittedRecord(record);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/45 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intake-modal-title"
    >
      <div className="relative w-full max-w-2xl rounded-3xl bg-surface-container-lowest shadow-2xl border border-outline-variant/40 overflow-hidden my-8">
        {/* Top bar */}
        <div
          className={`px-6 py-5 flex items-center justify-between border-b border-surface-container ${
            isSea ? 'bg-primary text-on-primary' : 'bg-secondary text-on-secondary'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[24px]">
              {isSea ? 'verified' : 'health_and_safety'}
            </span>
            <div>
              <h2 id="intake-modal-title" className="text-lg font-bold leading-tight">
                {isSea
                  ? 'DrCertificate Medical Intake (Zoho Portal)'
                  : 'GetMedicalCertificate Asynchronous Triage'}
              </h2>
              <p className="text-xs opacity-85">
                {isSea
                  ? 'Southeast Asia Independent Doctor Review · ~30 Min Turnaround'
                  : 'EU Directive 2011/24/EU & UK GMC Alignment · 15-Day GDPR Auto-Purge'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close intake form"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {submittedRecord ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-surface-container-low border border-surface-container-high">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[26px]">task_alt</span>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Clinical Intake Queued & Registered
                </span>
                <h3 className="text-xl font-bold text-on-surface mt-1">
                  Reference ID: <span className="font-mono">{submittedRecord.referenceId}</span>
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Assigned for independent physician review. Encrypted PDF confirmation is scheduled
                  for dispatch to <strong className="text-on-surface">{email}</strong>.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-surface-container/50 border border-surface-container">
              <div>
                <div className="text-xs font-semibold text-on-surface-variant">Patient</div>
                <div className="text-sm font-bold text-on-surface">{submittedRecord.patientName}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-on-surface-variant">Jurisdiction</div>
                <div className="text-sm font-bold text-on-surface">{submittedRecord.country}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-on-surface-variant">Certificate Type</div>
                <div className="text-sm font-bold text-on-surface">
                  {submittedRecord.certificateType}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-on-surface-variant">Absence / Validity</div>
                <div className="text-sm font-bold text-on-surface tabular-nums">
                  {submittedRecord.validFrom} to {submittedRecord.validTo}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-on-surface-variant">Reviewing Clinician</div>
                <div className="text-sm font-bold text-on-surface">
                  {submittedRecord.practitionerName} ({submittedRecord.licenseNumber})
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-on-surface-variant">Cryptographic Hash</div>
                <div className="text-xs font-mono font-bold text-primary break-all">
                  {submittedRecord.hash}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenVerification(submittedRecord.referenceId);
                }}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-colors cursor-pointer ${
                  isSea ? 'bg-primary hover:bg-primary-container' : 'bg-secondary hover:bg-secondary-container'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
                <span>Verify in Employer Portal</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 max-h-[80vh] overflow-y-auto">
            {error && (
              <div className="p-3.5 rounded-xl bg-error-container text-on-error-container text-sm font-medium flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5">error</span>
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Operating Jurisdiction
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {isSea
                    ? SEA_COUNTRIES.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.flag} {c.name} ({c.price})
                        </option>
                      ))
                    : EU_TERRITORIES.map((t) => (
                        <option key={t.id} value={t.name}>
                          {t.name} ({t.localTerm})
                        </option>
                      ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Certificate Category
                </label>
                <select
                  value={certType}
                  onChange={(e) => setCertType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {isSea ? (
                    <>
                      <option value="Sick Leave Certificate (Medical Slip)">
                        Sick Leave Certificate (Medical Slip)
                      </option>
                      <option value="Medical Fitness (Fit to Work)">
                        Medical Fitness (Fit to Work)
                      </option>
                      <option value="Unfit to Fly / Travel Assessment">
                        Unfit to Fly / Travel Assessment
                      </option>
                      <option value="General Medical Certificate">
                        General Medical Certificate
                      </option>
                    </>
                  ) : (
                    <>
                      <option value="Sick Leave Certificate">Sick Leave Certificate (€34.99)</option>
                      <option value="Fitness Certificate">Fitness Certificate (€34.99)</option>
                      <option value="Sports Certificate">Sports Certificate (€34.99)</option>
                      <option value="General Certificate">
                        General Certificate (€34.99 / €44.99)
                      </option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Patient Full Legal Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Matches passport or national ID"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Delivery Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="patient@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Gov ID / Passport Ref
                </label>
                <input
                  type="text"
                  value={idReference}
                  onChange={(e) => setIdReference(e.target.value)}
                  placeholder="Last 4–6 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Absence Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Absence End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Primary Clinical Indication
              </label>
              <select
                value={symptom}
                onChange={(e) => setSymptom(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {SYMPTOM_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Symptom Onset &amp; Context for Doctor Review
              </label>
              <textarea
                rows={3}
                value={clinicalNotes}
                onChange={(e) => setClinicalNotes(e.target.value)}
                placeholder="Describe onset timing, temperature if measured, and employer/institution requirements..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div className="space-y-2.5 pt-1">
              <label className="flex items-start gap-2.5 text-xs text-on-surface-variant cursor-pointer">
                <input
                  type="checkbox"
                  checked={redFlagConfirmed}
                  onChange={(e) => setRedFlagConfirmed(e.target.checked)}
                  className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary"
                />
                <span>
                  I confirm I am NOT experiencing chest pain, severe shortness of breath, stroke
                  signs, or uncontrolled bleeding (acute emergencies require{' '}
                  {isSea ? '995 / 911 / 999' : '112 / 999'}).
                </span>
              </label>

              <label className="flex items-start gap-2.5 text-xs text-on-surface-variant cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacyAgreed}
                  onChange={(e) => setPrivacyAgreed(e.target.checked)}
                  className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary"
                />
                <span>
                  I consent to asynchronous medical review and the automated 15-day clinical record
                  purge protocol.
                </span>
              </label>
            </div>

            <div className="pt-4 border-t border-surface-container flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-xs text-on-surface-variant font-medium">
                  Standard Assessment Fee
                </div>
                <div className="text-lg font-bold text-primary tabular-nums">{feeDisplay}</div>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-full bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white shadow-md transition-all cursor-pointer ${
                    isSea
                      ? 'bg-primary hover:bg-primary-container'
                      : 'bg-secondary hover:bg-secondary-container'
                  }`}
                >
                  <span>Submit for Doctor Review</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
