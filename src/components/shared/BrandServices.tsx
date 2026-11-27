'use client';

import React from 'react';
import { BrandConfig } from '@/types/brand';

interface BrandServicesProps {
  config: BrandConfig;
  onApplyService: (serviceTitle: string) => void;
}

export const BrandServices: React.FC<BrandServicesProps> = ({ config, onApplyService }) => {
  const { servicesSection, theme } = config;

  return (
    <section
      className="relative z-10 w-full py-20 bg-surface-container-low px-6 lg:px-12"
      id={servicesSection.id}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme.badgeBg} ${theme.badgeText} text-[11px] font-bold uppercase tracking-wider mb-3`}
          >
            <span>{servicesSection.badge}</span>
          </div>
          <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface tracking-tight">
            {servicesSection.title}
          </h2>
          <p className="text-[15px] text-on-surface-variant mt-3">{servicesSection.subtitle}</p>
        </div>

        <div
          className={`grid gap-6 ${
            servicesSection.columns === 3
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {servicesSection.items.map((service) => (
            <div
              key={service.id}
              className="p-8 rounded-3xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl ${theme.softBg} ${theme.brandText} flex items-center justify-center shrink-0`}
                  >
                    <span className="material-symbols-outlined text-[24px]">{service.icon}</span>
                  </div>
                  {service.priceDisplay && (
                    <span className={`text-lg font-bold ${theme.brandText} tabular-nums`}>
                      {service.priceDisplay}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-on-surface mb-1">{service.title}</h3>
                {service.subtitle && (
                  <p className="text-xs font-semibold text-on-surface-variant mb-3">
                    {service.subtitle}
                  </p>
                )}
                <p className="text-[15px] text-on-surface-variant leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[13px] font-medium text-on-surface"
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${theme.accentIcon}`}
                      >
                        check_small
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-surface-container flex items-center justify-between gap-4">
                <a
                  href={service.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-on-surface-variant uppercase font-bold tracking-wider hover:underline"
                >
                  {service.categoryLabel} ↗
                </a>
                <button
                  type="button"
                  onClick={() => onApplyService(service.title)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer ${theme.serviceButtonClass}`}
                >
                  <span>{service.ctaLabel}</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
