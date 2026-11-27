'use client';

import React from 'react';
import { BrandConfig } from '@/types/brand';

interface BrandFooterProps {
  config: BrandConfig;
  onOpenApply: (country?: string, serviceTitle?: string) => void;
  onOpenGuides: (mode: 'guides' | 'conditions') => void;
  onOpenTools: () => void;
  onOpenLegal: (docId: string) => void;
}

export const BrandFooter: React.FC<BrandFooterProps> = ({
  config,
  onOpenApply,
  onOpenGuides,
  onOpenTools,
  onOpenLegal,
}) => {
  const { footer, theme } = config;
  const visibleCountries = config.countriesSection.items.slice(0, 10);

  return (
    <footer className="w-full bg-surface-container-low text-on-surface pt-16 pb-12 shadow-[0_-1px_12px_rgba(0,49,126,0.03)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-lg ${theme.brandBg} ${theme.brandOnBg} flex items-center justify-center`}
              >
                <span className="material-symbols-outlined text-[18px]">{config.logoIcon}</span>
              </div>
              <span className={`text-xl font-bold ${theme.brandText}`}>{config.brandName}</span>
            </div>
            <p className="text-[15px] text-on-surface-variant max-w-sm">{footer.description}</p>
            <div className="pt-2 text-on-surface-variant text-[13px] space-y-1">
              {footer.entityDetails.map((detail) => (
                <p key={detail.label}>
                  <strong className="text-on-surface font-semibold">{detail.label}:</strong>{' '}
                  {detail.value}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-base font-semibold text-on-surface mb-4">Certificate Types</h4>
            <ul className="space-y-2.5 text-[14px] text-on-surface-variant">
              {config.servicesSection.items.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onOpenApply(undefined, service.title)}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-on-surface mb-4">
              {config.countriesSection.badge}
            </h4>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-2 text-on-surface-variant text-[13px]">
              {visibleCountries.map((country) => (
                <li key={country.id}>
                  <button
                    type="button"
                    onClick={() => onOpenApply(country.name)}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    {country.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-on-surface mb-4">
              {footer.resourcesHeading}
            </h4>
            <ul className="space-y-2.5 text-[14px] text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenGuides('guides')}
                  className="hover:text-on-surface transition-colors cursor-pointer text-left"
                >
                  Featured Guides ({config.resourcesSection.guides.length})
                </button>
              </li>
              {config.resourcesSection.conditions && (
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGuides('conditions')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Common Conditions ({config.resourcesSection.conditions.length})
                  </button>
                </li>
              )}
              {config.toolsSection && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenTools}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Interactive Tools ({config.toolsSection.featuredTools.length})
                  </button>
                </li>
              )}
              <li>
                <a
                  href={config.officialSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-on-surface transition-colors"
                >
                  Official {config.brandName} Site ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-surface-container text-on-surface-variant text-[13px] mb-8 flex items-start gap-3">
          <span className={`material-symbols-outlined ${theme.accentIcon} text-[20px] shrink-0 mt-0.5`}>
            info
          </span>
          <p>{footer.emergencyDisclaimer}</p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-on-surface-variant text-[13px]">
          <div className="flex flex-wrap items-center gap-6">
            {config.legalDocs.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => onOpenLegal(doc.id)}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                {doc.label}
              </button>
            ))}
          </div>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
