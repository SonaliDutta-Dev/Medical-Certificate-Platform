import React, { useEffect, useState } from 'react';
import { ALL_19_TOOLS, EU_TERRITORIES } from '../data/euData';
import { IssuedCertificateRecord } from '../types';

export type ClinicalToolTab = 'ssp' | 'rules' | 'fit-to-fly' | 'verify' | 'directory';

interface ClinicalToolsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: ClinicalToolTab;
  initialVerifyId?: string;
  certificates: IssuedCertificateRecord[];
  onStartApplication: (country?: string, certType?: string) => void;
}

const SSP_RATES = {
  uk: {
    label: 'United Kingdom (SSP)',
    weeklyRate: 116.75,
    currency: '£',
    waitingDays: 3,
    note: 'Statutory Sick Pay begins on the 4th qualifying day of sickness (£116.75/week). Self-certification covers days 1–7; Fit Note required from Day 8.',
  },
  germany: {
    label: 'Germany (Entgeltfortzahlung)',
    weeklyRate: 0,
    currency: '€',
    waitingDays: 0,
    note: '100% of gross salary paid by employer for up to 6 weeks (42 calendar days) under EFZG. Krankmeldung typically required by Day 4.',
  },
  ireland: {
    label: 'Ireland (Statutory Sick Leave)',
    weeklyRate: 0,
    currency: '€',
    waitingDays: 0,
    note: '70% of normal daily gross pay capped at €110/day for up to 5 statutory days per year. Medical certificate required from Day 1.',
  },
  netherlands: {
    label: 'Netherlands (WULBZ)',
    weeklyRate: 0,
    currency: '€',
    waitingDays: 0,
    note: 'Minimum 70% of gross salary continued by employer for up to 104 weeks. No Day-1 GP certificate required for Dutch employers; clinical notes used for travel/academic claims.',
  },
};

export const ClinicalToolsModal: React.FC<ClinicalToolsModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'ssp',
  initialVerifyId = '',
  certificates,
  onStartApplication,
}) => {
  const [activeTab, setActiveTab] = useState<ClinicalToolTab>(initialTab);

  // SSP Calculator state
  const [sspJurisdiction, setSspJurisdiction] = useState<keyof typeof SSP_RATES>('uk');
  const [sickDays, setSickDays] = useState<number>(10);
  const [dailyGrossPay, setDailyGrossPay] = useState<number>(140);

  // Country rules filter
  const [ruleSearch, setRuleSearch] = useState('');

  // Fit-to-Fly checklist
  const [flyChecks, setFlyChecks] = useState({
    fever: false,
    earSinus: false,
    recentSurgery: false,
    respiratory: false,
    pregnancyLate: false,
  });

  // Verification Portal
  const [verifyInput, setVerifyInput] = useState(initialVerifyId || 'GMC-EU-2026-8841');
  const [verifyResult, setVerifyResult] = useState<IssuedCertificateRecord | null>(null);
  const [verifySearched, setVerifySearched] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      if (initialVerifyId) {
        setVerifyInput(initialVerifyId);
        const match = certificates.find(
          (c) => c.referenceId.toLowerCase() === initialVerifyId.trim().toLowerCase()
        );
        setVerifyResult(match || null);
        setVerifySearched(true);
      }
    }
  }, [isOpen, initialTab, initialVerifyId, certificates]);

  if (!isOpen) return null;

  const computeSspEstimate = () => {
    if (sspJurisdiction === 'uk') {
      const payableDays = Math.max(0, sickDays - 3);
      const dailySsp = 116.75 / 5;
      return `£${(payableDays * dailySsp).toFixed(2)}`;
    }
    if (sspJurisdiction === 'germany') {
      const coveredDays = Math.min(sickDays, 42);
      return `€${(coveredDays * dailyGrossPay).toFixed(2)}`;
    }
    if (sspJurisdiction === 'ireland') {
      const coveredDays = Math.min(sickDays, 5);
      const daily = Math.min(dailyGrossPay * 0.7, 110);
      return `€${(coveredDays * daily).toFixed(2)}`;
    }
    return `€${(sickDays * dailyGrossPay * 0.7).toFixed(2)}`;
  };

  const filteredRules = EU_TERRITORIES.filter(
    (t) =>
      t.name.toLowerCase().includes(ruleSearch.toLowerCase()) ||
      t.localTerm.toLowerCase().includes(ruleSearch.toLowerCase())
  );

  const hasFlightContraindication = Object.values(flyChecks).some(Boolean);

  const handleVerifyLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const match = certificates.find(
      (c) => c.referenceId.toLowerCase() === verifyInput.trim().toLowerCase()
    );
    setVerifyResult(match || null);
    setVerifySearched(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/45 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tools-modal-title"
    >
      <div className="relative w-full max-w-4xl rounded-3xl bg-surface-container-lowest shadow-2xl border border-outline-variant/40 overflow-hidden my-8">
        <div className="px-6 py-5 bg-secondary text-on-secondary flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[24px]">construction</span>
            <div>
              <h2 id="tools-modal-title" className="text-lg font-bold">
                19 Free Clinical &amp; Verification Tools
              </h2>
              <p className="text-xs opacity-85">
                Public Health Informatics · European Workforce &amp; Aviation Compliance
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close clinical tools"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-3 bg-surface-container-low border-b border-surface-container flex flex-wrap gap-2">
          {(
            [
              { id: 'ssp', label: 'SSP Calculator', icon: 'calculate' },
              { id: 'rules', label: '42-Country Rules', icon: 'gavel' },
              { id: 'fit-to-fly', label: 'Fit-to-Fly Checker', icon: 'flight_takeoff' },
              { id: 'verify', label: 'Employer QR Portal', icon: 'verified' },
              { id: 'directory', label: 'All 19 Tools', icon: 'apps' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-secondary text-on-secondary shadow-sm'
                  : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8 max-h-[72vh] overflow-y-auto">
          {activeTab === 'ssp' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-on-surface">
                  Statutory Sick Pay (SSP) &amp; Wage Continuity Calculator
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Estimate statutory employer sick-pay thresholds and determine when a medical
                  certificate is legally required.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Jurisdiction
                  </label>
                  <select
                    value={sspJurisdiction}
                    onChange={(e) => setSspJurisdiction(e.target.value as keyof typeof SSP_RATES)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface"
                  >
                    {Object.entries(SSP_RATES).map(([key, item]) => (
                      <option key={key} value={key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Consecutive Sick Days
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={90}
                    value={sickDays}
                    onChange={(e) => setSickDays(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Daily Gross Pay ({SSP_RATES[sspJurisdiction].currency})
                  </label>
                  <input
                    type="number"
                    min={20}
                    max={2000}
                    value={dailyGrossPay}
                    onChange={(e) => setDailyGrossPay(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface tabular-nums"
                  />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-secondary">
                    Estimated Statutory Entitlement
                  </div>
                  <div className="text-3xl font-bold text-on-surface mt-1 tabular-nums">
                    {computeSspEstimate()}
                  </div>
                  <p className="text-xs text-on-surface-variant mt-2 max-w-xl leading-relaxed">
                    {SSP_RATES[sspJurisdiction].note}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartApplication(
                      sspJurisdiction === 'uk'
                        ? 'United Kingdom'
                        : sspJurisdiction === 'germany'
                          ? 'Germany'
                          : sspJurisdiction === 'ireland'
                            ? 'Ireland'
                            : 'Netherlands',
                      'Sick Leave Certificate'
                    );
                  }}
                  className="px-5 py-2.5 rounded-full bg-secondary text-on-secondary text-xs font-semibold hover:bg-secondary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Fit Note (€34.99)
                </button>
              </div>
            </div>
          )}

          {activeTab === 'rules' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-on-surface">
                    Sick Leave Rules Across 42 European Jurisdictions
                  </h3>
                  <p className="text-sm text-on-surface-variant">
                    Self-certification limits, local certificate nomenclature, and employer filing
                    windows.
                  </p>
                </div>
                <input
                  type="text"
                  value={ruleSearch}
                  onChange={(e) => setRuleSearch(e.target.value)}
                  placeholder="Search country..."
                  className="w-full sm:w-64 px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm"
                />
              </div>

              <div className="overflow-x-auto rounded-2xl border border-surface-container">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider">
                      <th className="py-3 px-4 font-bold">Territory</th>
                      <th className="py-3 px-4 font-bold">Local Document</th>
                      <th className="py-3 px-4 font-bold">Self-Certification</th>
                      <th className="py-3 px-4 font-bold">Filing Deadline</th>
                      <th className="py-3 px-4 font-bold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container">
                    {filteredRules.map((t) => (
                      <tr key={t.id} className="hover:bg-surface-container-low/50">
                        <td className="py-3 px-4 font-semibold text-on-surface">{t.name}</td>
                        <td className="py-3 px-4 text-secondary font-medium">{t.localTerm}</td>
                        <td className="py-3 px-4 text-on-surface-variant tabular-nums">
                          {t.selfCertLimit}
                        </td>
                        <td className="py-3 px-4 text-on-surface-variant">{t.filingDeadline}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onStartApplication(t.name, 'Sick Leave Certificate');
                            }}
                            className="text-xs font-bold text-secondary hover:underline cursor-pointer"
                          >
                            Apply
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'fit-to-fly' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-on-surface">
                  IATA &amp; EASA Fit-to-Fly Aviation Health Checker
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Select any current clinical condition to evaluate cabin pressurization risks and
                  airline clearance requirements.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    key: 'fever',
                    label: 'Active fever (>38°C) or contagious viral illness',
                  },
                  {
                    key: 'earSinus',
                    label: 'Acute ear infection (otitis media) or severe sinus blockage',
                  },
                  {
                    key: 'recentSurgery',
                    label: 'Abdominal, thoracic, ocular, or dental surgery within 10 days',
                  },
                  {
                    key: 'respiratory',
                    label: 'Recent pneumothorax or resting shortness of breath',
                  },
                  {
                    key: 'pregnancyLate',
                    label: 'Single pregnancy >28 weeks (or >32 weeks twin) requiring Fit-to-Fly',
                  },
                ].map((item) => {
                  const k = item.key as keyof typeof flyChecks;
                  return (
                    <label
                      key={item.key}
                      className={`p-4 rounded-2xl border cursor-pointer flex items-start gap-3 transition-colors ${
                        flyChecks[k]
                          ? 'bg-secondary/5 border-secondary'
                          : 'bg-surface-container-low border-surface-container'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={flyChecks[k]}
                        onChange={(e) =>
                          setFlyChecks((prev) => ({ ...prev, [k]: e.target.checked }))
                        }
                        className="mt-0.5 rounded text-secondary"
                      />
                      <span className="text-sm font-medium text-on-surface">{item.label}</span>
                    </label>
                  );
                })}
              </div>

              <div
                className={`p-5 rounded-2xl border ${
                  hasFlightContraindication
                    ? 'bg-error-container/60 border-error/30 text-on-error-container'
                    : 'bg-surface-container-low border-surface-container text-on-surface'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider">
                      {hasFlightContraindication
                        ? 'Clinical Travel Assessment Recommended'
                        : 'No Selected Cabin Contraindications'}
                    </div>
                    <p className="text-sm mt-1">
                      {hasFlightContraindication
                        ? 'Selected indicators may cause barotrauma or carrier boarding refusal under IATA guidelines. Request a physician Unfit-to-Fly or Fit-to-Fly clearance.'
                        : 'If an airline requires gestational, post-illness, or insurance travel documentation, you can request a formal doctor evaluation.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onStartApplication(undefined, 'General Certificate');
                    }}
                    className="px-5 py-2.5 rounded-full bg-secondary text-on-secondary text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request Aviation Note
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'verify' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-on-surface">
                  Employer &amp; University Verification Portal
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Enter the cryptographic certificate reference ID printed beneath the QR seal to
                  confirm authenticity.
                </p>
              </div>

              <form onSubmit={handleVerifyLookup} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={verifyInput}
                  onChange={(e) => setVerifyInput(e.target.value)}
                  placeholder="e.g. GMC-EU-2026-8841 or DRC-SG-2026-4109"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm font-mono text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-secondary text-on-secondary text-sm font-semibold hover:bg-secondary-container transition-colors cursor-pointer"
                >
                  Verify Document
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
                <span>Sample valid references:</span>
                {certificates.slice(0, 4).map((cert) => (
                  <button
                    key={cert.referenceId}
                    type="button"
                    onClick={() => {
                      setVerifyInput(cert.referenceId);
                      setVerifyResult(cert);
                      setVerifySearched(true);
                    }}
                    className="font-mono font-semibold text-secondary hover:underline cursor-pointer"
                  >
                    {cert.referenceId}
                  </button>
                ))}
              </div>

              {verifySearched && (
                <div>
                  {verifyResult ? (
                    <div className="p-6 rounded-2xl bg-surface-container-low border border-emerald-300 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                          <span className="material-symbols-outlined text-[20px]">verified</span>
                          <span>Authentic Certificate Confirmed</span>
                        </div>
                        <span className="font-mono text-xs text-on-surface-variant">
                          SHA: {verifyResult.hash}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-xs text-on-surface-variant">Patient</div>
                          <div className="font-bold text-on-surface">{verifyResult.patientName}</div>
                        </div>
                        <div>
                          <div className="text-xs text-on-surface-variant">Jurisdiction</div>
                          <div className="font-bold text-on-surface">{verifyResult.country}</div>
                        </div>
                        <div>
                          <div className="text-xs text-on-surface-variant">Absence Window</div>
                          <div className="font-bold text-on-surface tabular-nums">
                            {verifyResult.validFrom} to {verifyResult.validTo}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-on-surface-variant">Document Type</div>
                          <div className="font-bold text-on-surface">
                            {verifyResult.certificateType}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-on-surface-variant">Signing Physician</div>
                          <div className="font-bold text-on-surface">
                            {verifyResult.practitionerName}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-on-surface-variant">Practitioner License</div>
                          <div className="font-mono font-bold text-primary">
                            {verifyResult.licenseNumber}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 rounded-2xl bg-error-container text-on-error-container text-sm font-medium">
                      No active record matched reference ID &ldquo;{verifyInput}&rdquo;. Verify the
                      exact alphanumeric code printed on the PDF certificate.
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'directory' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-on-surface">
                  Complete Suite: 19 Free Clinical &amp; Compliance Tools
                </h3>
                <p className="text-sm text-on-surface-variant">
                  Select any tool below to launch its interactive calculator, legislative database,
                  or verification workflow.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ALL_19_TOOLS.map((tool, idx) => (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setActiveTab(tool.interactiveTab || 'rules')}
                    className="text-left p-4 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors border border-surface-container flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="material-symbols-outlined text-secondary text-[22px]">
                          {tool.icon}
                        </span>
                        <span className="text-xs font-mono text-on-surface-variant tabular-nums">
                          {String(idx + 1).padStart(2, '0')}/19
                        </span>
                      </div>
                      <div className="text-sm font-bold text-on-surface">{tool.title}</div>
                      <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                        {tool.description}
                      </p>
                    </div>
                    <div className="mt-3 text-xs font-semibold text-secondary">
                      {tool.category} · {tool.badge}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
