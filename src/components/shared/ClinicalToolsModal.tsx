'use client';

import React, { useEffect, useState } from 'react';
import { BrandConfig } from '@/types/brand';

export type ClinicalToolTab = 'note-checker' | 'ssp' | 'rules' | 'fit-to-fly';

interface ClinicalToolsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BrandConfig;
  initialTab?: ClinicalToolTab;
  onStartApplication: (country?: string, serviceTitle?: string) => void;
}

const SSP_RATES = {
  uk: {
    label: 'United Kingdom (SSP)',
    currency: '£',
    note: 'Statutory Sick Pay begins on the 4th qualifying day of sickness (£116.75/week reference). Self-certification covers days 1–7; Fit Note from day 8.',
  },
  germany: {
    label: 'Germany (Entgeltfortzahlung)',
    currency: '€',
    note: '100% of gross salary continued by employer for up to 6 weeks (42 calendar days) under EFZG. Krankmeldung usually needed by day 4.',
  },
  ireland: {
    label: 'Ireland (Statutory Sick Leave)',
    currency: '€',
    note: '70% of normal daily gross pay capped at €110/day for up to 5 statutory days per year. Medical certificate required from day 1.',
  },
  netherlands: {
    label: 'Netherlands (WULBZ)',
    currency: '€',
    note: 'Minimum 70% of gross salary continued by employer under WULBZ. Dutch employers use Arbodienst; private notes apply to study or travel claims.',
  },
};

export const ClinicalToolsModal: React.FC<ClinicalToolsModalProps> = ({
  isOpen,
  onClose,
  config,
  initialTab = 'note-checker',
  onStartApplication,
}) => {
  const [activeTab, setActiveTab] = useState<ClinicalToolTab>(initialTab);
  const countries = config.countriesSection.items;

  // Tool 1: Do I need a doctor's note yet?
  const [checkerCountry, setCheckerCountry] = useState(countries[0]?.name ?? 'United Kingdom');
  const [absenceDays, setAbsenceDays] = useState(4);

  // Tool 2: SSP Estimator
  const [sspJurisdiction, setSspJurisdiction] = useState<keyof typeof SSP_RATES>('uk');
  const [sickDays, setSickDays] = useState(10);
  const [dailyGrossPay, setDailyGrossPay] = useState(140);

  // Tool 3: 42-Country Rules search
  const [ruleSearch, setRuleSearch] = useState('');

  // Tool 4: Fit-to-Fly checklist
  const [flyChecks, setFlyChecks] = useState({
    fever: false,
    earSinus: false,
    recentSurgery: false,
    respiratory: false,
    pregnancyLate: false,
  });

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen || !config.toolsSection) return null;

  const selectedCountryItem = countries.find((c) => c.name === checkerCountry) ?? countries[0];

  const computeSspEstimate = () => {
    if (sspJurisdiction === 'uk') {
      const payableDays = Math.max(0, sickDays - 3);
      return `£${(payableDays * (116.75 / 5)).toFixed(2)}`;
    }
    if (sspJurisdiction === 'germany') {
      return `€${(Math.min(sickDays, 42) * dailyGrossPay).toFixed(2)}`;
    }
    if (sspJurisdiction === 'ireland') {
      return `€${(Math.min(sickDays, 5) * Math.min(dailyGrossPay * 0.7, 110)).toFixed(2)}`;
    }
    return `€${(sickDays * dailyGrossPay * 0.7).toFixed(2)}`;
  };

  const filteredRules = countries.filter(
    (t) =>
      t.name.toLowerCase().includes(ruleSearch.toLowerCase()) ||
      t.badgeText.toLowerCase().includes(ruleSearch.toLowerCase()) ||
      t.description.toLowerCase().includes(ruleSearch.toLowerCase())
  );

  const hasFlightFlag = Object.values(flyChecks).some(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/45 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tools-modal-title"
    >
      <div className="relative w-full max-w-4xl rounded-3xl bg-surface-container-lowest shadow-2xl border border-outline-variant/40 overflow-hidden my-8">
        <div
          className={`px-6 py-5 ${config.theme.brandBg} ${config.theme.brandOnBg} flex items-center justify-between`}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[24px]">construction</span>
            <div>
              <h2 id="tools-modal-title" className="text-lg font-bold">
                {config.toolsSection.title}
              </h2>
              <p className="text-xs opacity-85">
                4 interactive client-side tools · Informational guidance only
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tools modal"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="px-6 py-3 bg-surface-container-low border-b border-surface-container flex flex-wrap gap-2">
          {(
            [
              { id: 'note-checker', label: 'Doctor’s Note Check', icon: 'help_center' },
              { id: 'ssp', label: 'Sick Pay Estimator', icon: 'calculate' },
              { id: 'rules', label: '42-Country Rules', icon: 'gavel' },
              { id: 'fit-to-fly', label: 'Fit-to-Fly Checklist', icon: 'flight_takeoff' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? `${config.theme.brandBg} ${config.theme.brandOnBg} shadow-sm`
                  : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto space-y-6">
          {activeTab === 'note-checker' && selectedCountryItem && (
            <div className="space-y-5">
              <div>
                <h3 className="text-xl font-bold text-on-surface">
                  Do I Need a Doctor’s Note Yet?
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Select your European country and current absence days to check typical
                  self-certification and filing rules. Always confirm your employer’s policy.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Country
                  </label>
                  <select
                    value={checkerCountry}
                    onChange={(e) => setCheckerCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface"
                  >
                    {countries.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Days Absent
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={absenceDays}
                    onChange={(e) => setAbsenceDays(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface tabular-nums"
                  />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className={`text-xs font-bold uppercase tracking-wider ${config.theme.accentText}`}>
                    {selectedCountryItem.name} · {selectedCountryItem.badgeText}
                  </div>
                  <div className="text-lg font-bold text-on-surface mt-1">
                    {selectedCountryItem.secondaryMetaLabel}: {selectedCountryItem.secondaryMetaValue}
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1 max-w-xl leading-relaxed">
                    {selectedCountryItem.description} (Entered absence: {absenceDays} day
                    {absenceDays === 1 ? '' : 's'}.)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartApplication(selectedCountryItem.name, 'Sick Leave Certificate');
                  }}
                  className={`px-5 py-2.5 rounded-full ${config.theme.brandBg} ${config.theme.brandOnBg} text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer`}
                >
                  Apply (€34.99)
                </button>
              </div>
            </div>
          )}

          {activeTab === 'ssp' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-on-surface">
                  Statutory Sick Pay Estimator (UK, DE, IE, NL)
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Indicative estimator for 4 major jurisdictions. For the full 42-country sick pay
                  suite, visit getmedicalcertificate.com/free-tools/.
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
                    min={0}
                    max={2000}
                    value={dailyGrossPay}
                    onChange={(e) => setDailyGrossPay(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface tabular-nums"
                  />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className={`text-xs font-bold uppercase tracking-wider ${config.theme.accentText}`}>
                    Indicative Statutory Estimate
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
                  className={`px-5 py-2.5 rounded-full ${config.theme.brandBg} ${config.theme.brandOnBg} text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer`}
                >
                  Apply (€34.99)
                </button>
              </div>
            </div>
          )}

          {activeTab === 'rules' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-on-surface">
                    Sick Leave Rules Across 42 European Countries
                  </h3>
                  <p className="text-sm text-on-surface-variant">
                    Search local certificate terms and self-certification/filing windows.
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
                      <th className="py-3 px-4 font-bold">Country</th>
                      <th className="py-3 px-4 font-bold">Local Term</th>
                      <th className="py-3 px-4 font-bold">Rule Window</th>
                      <th className="py-3 px-4 font-bold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container">
                    {filteredRules.map((item) => (
                      <tr key={item.id} className="hover:bg-surface-container-low/50">
                        <td className="py-3 px-4 font-semibold text-on-surface">{item.name}</td>
                        <td className={`py-3 px-4 ${config.theme.accentText} font-medium`}>
                          {item.badgeText}
                        </td>
                        <td className="py-3 px-4 text-on-surface-variant tabular-nums">
                          {item.secondaryMetaLabel}: {item.secondaryMetaValue}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onStartApplication(item.name, 'Sick Leave Certificate');
                            }}
                            className={`text-xs font-bold ${config.theme.brandText} hover:underline cursor-pointer`}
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
                <h3 className="text-xl font-bold text-on-surface">Fit-to-Fly Readiness Checklist</h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Check any active symptoms or conditions below to see whether airline medical
                  clearance or an Unfit-to-Travel evaluation may apply.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { key: 'fever', label: 'Active fever (>38°C) or contagious viral illness' },
                  { key: 'earSinus', label: 'Acute ear infection or severe sinus blockage' },
                  { key: 'recentSurgery', label: 'Recent abdominal, chest, eye, or dental surgery' },
                  { key: 'respiratory', label: 'Resting shortness of breath or recent pneumothorax' },
                  { key: 'pregnancyLate', label: 'Late pregnancy (>28 wks single / >32 wks twin)' },
                ].map((item) => {
                  const k = item.key as keyof typeof flyChecks;
                  return (
                    <label
                      key={item.key}
                      className={`p-4 rounded-2xl border cursor-pointer flex items-start gap-3 transition-colors ${
                        flyChecks[k]
                          ? `${config.theme.cardBgActive} ${config.theme.cardBorderActive}`
                          : 'bg-surface-container-low border-surface-container'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={flyChecks[k]}
                        onChange={(e) =>
                          setFlyChecks((prev) => ({ ...prev, [k]: e.target.checked }))
                        }
                        className="mt-0.5 rounded"
                      />
                      <span className="text-sm font-medium text-on-surface">{item.label}</span>
                    </label>
                  );
                })}
              </div>

              <div
                className={`p-5 rounded-2xl border ${
                  hasFlightFlag
                    ? 'bg-error-container/60 border-error/30 text-on-error-container'
                    : 'bg-surface-container-low border-surface-container text-on-surface'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider">
                      {hasFlightFlag
                        ? 'Medical Review Recommended Before Flying'
                        : 'No Checklist Flags Selected'}
                    </div>
                    <p className="text-sm mt-1">
                      {hasFlightFlag
                        ? 'Selected factors may require physician review for Fit-to-Fly clearance or an Unfit-to-Travel certificate.'
                        : 'If an airline or insurer requires written clearance, a registered doctor can evaluate your request.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onStartApplication(undefined, 'Unfit to Travel / Fit to Fly');
                    }}
                    className={`px-5 py-2.5 rounded-full ${config.theme.brandBg} ${config.theme.brandOnBg} text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer`}
                  >
                    Apply for Travel Review
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-surface-container flex items-center justify-between text-xs text-on-surface-variant">
            <span>Informational utilities only—does not replace clinical assessment.</span>
            <a
              href={config.toolsSection.externalToolsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`font-semibold ${config.theme.brandText} hover:underline inline-flex items-center gap-1`}
            >
              <span>All Free Tools on getmedicalcertificate.com</span>
              <span className="material-symbols-outlined text-[14px]">open_in_new</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
