'use client';

import React from 'react';
import { BrandConfig } from '@/types/brand';

interface BrandHowItWorksProps {
  config: BrandConfig;
  onOpenApply: () => void;
}

export const BrandHowItWorks: React.FC<BrandHowItWorksProps> = ({ config, onOpenApply }) => {
  const { howItWorksSection, theme } = config;

  return (
    <section
      className="relative z-10 w-full py-20 px-6 lg:px-12 max-w-7xl mx-auto"
      id={howItWorksSection.id}
    >
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme.badgeBg} ${theme.badgeText} text-[11px] font-bold uppercase tracking-wider mb-3`}
        >
          <span>{howItWorksSection.badge}</span>
        </div>
        <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface tracking-tight">
          {howItWorksSection.title}
        </h2>
        <p className="text-[15px] text-on-surface-variant mt-2">{howItWorksSection.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {howItWorksSection.steps.map((step, idx) => (
          <div
            key={step.numberLabel}
            className="p-8 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-all"
          >
            <div className="mb-8">
              <div
                className={`w-10 h-10 rounded-xl ${theme.stepCircleClasses[idx]} font-bold flex items-center justify-center text-lg mb-6 tabular-nums`}
              >
                {step.numberLabel}
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-3">{step.title}</h3>
              <p className="text-[15px] text-on-surface-variant leading-relaxed">
                {step.description}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low text-on-surface-variant text-[13px] font-medium flex items-center gap-2">
              <span className={`material-symbols-outlined ${theme.accentIcon} text-[18px]`}>
                {step.footerIcon}
              </span>
              <span>{step.footerLabel}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 rounded-3xl bg-surface-container flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-2xl bg-surface-container-lowest ${theme.brandText} flex items-center justify-center shrink-0`}
          >
            <span className="material-symbols-outlined text-[26px]">edit_note</span>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-on-surface">
              {howItWorksSection.ctaBanner.title}
            </h4>
            <p className="text-[13px] text-on-surface-variant">
              {howItWorksSection.ctaBanner.subtitle}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenApply}
          className={`px-8 py-3.5 rounded-full ${theme.brandBg} ${theme.brandOnBg} ${theme.brandHoverBg} text-sm font-semibold whitespace-nowrap transition-all shadow-md cursor-pointer`}
        >
          {howItWorksSection.ctaBanner.buttonLabel}
        </button>
      </div>
    </section>
  );
};
