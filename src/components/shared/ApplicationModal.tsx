'use client';

import React, { useEffect, useState } from 'react';
import { BrandConfig } from '@/types/brand';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BrandConfig;
  initialCountry?: string;
  initialService?: string;
}

export const ApplicationModal: React.FC<ApplicationModalProps> = ({
  isOpen,
  onClose,
  config,
  initialCountry,
  initialService,
}) => {
  const defaultCountry = config.countriesSection.items[0]?.name ?? '';
  const defaultService = config.servicesSection.items[0]?.title ?? '';

  const [selectedCountry, setSelectedCountry] = useState(initialCountry || defaultCountry);
  const [selectedService, setSelectedService] = useState(initialService || defaultService);
  const [preferredDate, setPreferredDate] = useState(() => new Date().toISOString().slice(0, 10));

  useEffect(() => {
    if (isOpen) {
      setSelectedCountry(initialCountry || defaultCountry);
      setSelectedService(initialService || defaultService);
      setPreferredDate(new Date().toISOString().slice(0, 10));
    }
  }, [isOpen, initialCountry, initialService, defaultCountry, defaultService]);

  if (!isOpen) return null;

  const countryRecord = config.countriesSection.items.find((c) => c.name === selectedCountry);
  const serviceRecord = config.servicesSection.items.find((s) => s.title === selectedService);

  const feeSummary = serviceRecord?.priceDisplay || countryRecord?.priceDisplay || 'Confirmed on form';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/45 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-modal-title"
    >
      <div className="relative w-full max-w-xl rounded-3xl bg-surface-container-lowest shadow-2xl border border-outline-variant/40 overflow-hidden my-8">
        <div
          className={`px-6 py-5 flex items-center justify-between ${config.theme.brandBg} ${config.theme.brandOnBg}`}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[24px]">{config.logoIcon}</span>
            <div>
              <h2 id="application-modal-title" className="text-lg font-bold leading-tight">
                {config.applicationModal.title}
              </h2>
              <p className="text-xs opacity-85">{config.applicationModal.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application handoff"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="apply-country"
                className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5"
              >
                Country
              </label>
              <select
                id="apply-country"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface"
              >
                {config.countriesSection.items.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name} ({item.priceDisplay})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="apply-service"
                className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5"
              >
                Certificate Type
              </label>
              <select
                id="apply-service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface"
              >
                {config.servicesSection.items.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="apply-date"
              className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5"
            >
              Reference Start Date (For Your Planning)
            </label>
            <input
              id="apply-date"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface tabular-nums"
            />
          </div>

          <div className="p-4 rounded-2xl bg-surface-container-low border border-surface-container space-y-2">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Published Fee
              </span>
              <span className={`text-lg font-bold ${config.theme.brandText} tabular-nums`}>
                {feeSummary}
              </span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {config.applicationModal.pricingNote}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface-container/60 border border-surface-container space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-on-surface">
              Before You Continue
            </div>
            <ul className="space-y-1.5 text-xs text-on-surface-variant">
              {config.applicationModal.limitationsBullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span className={`material-symbols-outlined text-[15px] ${config.theme.accentIcon} shrink-0 mt-0.5`}>
                    info
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-on-surface-variant leading-relaxed">
            {config.applicationModal.consultationNote}
          </p>

          <div className="pt-3 border-t border-surface-container flex flex-col sm:flex-row items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <a
              href={config.applicationFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold ${config.theme.brandBg} ${config.theme.brandOnBg} ${config.theme.brandHoverBg} shadow-md transition-all`}
            >
              <span>{config.applicationModal.redirectButtonLabel}</span>
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
