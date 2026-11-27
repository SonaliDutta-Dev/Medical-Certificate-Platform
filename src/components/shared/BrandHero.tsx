'use client';

import React from 'react';
import { BrandConfig } from '@/types/brand';

interface BrandHeroProps {
  config: BrandConfig;
  onOpenApply: () => void;
  onSecondaryAction: () => void;
}

export const BrandHero: React.FC<BrandHeroProps> = ({
  config,
  onOpenApply,
  onSecondaryAction,
}) => {
  const { hero, theme } = config;

  const scrollToTarget = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative z-10 w-full pt-10 pb-20 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high/80 backdrop-blur-md shadow-sm mb-4">
        <span className={`material-symbols-outlined ${theme.accentIcon} text-[16px]`}>
          verified_user
        </span>
        <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider">
          {hero.eyebrow}
        </span>
        <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
        <span className="text-[11px] text-on-surface-variant font-medium">{hero.eyebrowMeta}</span>
      </div>

      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm mb-6">
        <span className={`w-2 h-2 rounded-full ${theme.brandBg}`}></span>
        <span className="text-[11px] text-on-surface font-semibold">{hero.secondaryBadge}</span>
      </div>

      <h1 className="font-display-serif text-[40px] sm:text-[56px] text-on-surface max-w-4xl tracking-tight leading-[1.08] mb-6 [text-wrap:balance]">
        {hero.headlinePrefix}{' '}
        <span className={`italic ${theme.brandText} font-normal`}>{hero.headlineHighlight}</span>
      </h1>

      <p className="text-[17px] sm:text-[18px] text-on-surface-variant max-w-2xl leading-relaxed mb-10">
        {hero.subtitle}
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mb-8">
        <button
          type="button"
          onClick={onOpenApply}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full ${theme.brandBg} ${theme.brandOnBg} ${theme.brandHoverBg} ${theme.brandShadow} text-sm font-semibold transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer tabular-nums`}
        >
          <span>{hero.primaryCta}</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>

        <button
          type="button"
          onClick={onSecondaryAction}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-surface-container-lowest text-on-surface text-sm font-semibold shadow-sm hover:bg-surface-container transition-all whitespace-nowrap cursor-pointer"
        >
          <span className={`material-symbols-outlined text-[18px] ${theme.accentIcon}`}>
            {hero.secondaryCtaAction === 'open-tools' ? 'apps' : 'explore'}
          </span>
          <span>{hero.secondaryCtaLabel}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 text-on-surface-variant text-[13px] font-medium mb-16">
        {hero.microProofs.map((proof) => (
          <div key={proof.text} className="flex items-center gap-1.5">
            <span className={`material-symbols-outlined ${theme.accentIcon} text-[16px]`}>
              {proof.icon}
            </span>
            <span>{proof.text}</span>
          </div>
        ))}
      </div>

      <div className="w-full max-w-5xl rounded-3xl bg-surface-container-lowest/90 backdrop-blur-2xl p-6 lg:p-10 shadow-[0_20px_50px_-10px_rgba(0,49,126,0.08)] relative">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-8 mb-8 border-b border-surface-container-high gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center ${theme.brandText} shrink-0`}>
              <span className="material-symbols-outlined text-[26px]">clinical_notes</span>
            </div>
            <div className="text-left">
              <span className={`text-[11px] font-bold uppercase tracking-wider ${theme.accentText}`}>
                {hero.centerpiece.eyebrow}
              </span>
              <h2 className="text-xl font-bold text-on-surface">{hero.centerpiece.title}</h2>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-surface-container px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            <span className="text-[11px] text-on-surface font-semibold">
              {hero.centerpiece.statusBadge}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {hero.centerpiece.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-5 rounded-2xl bg-surface-container-low/70 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase text-on-surface-variant font-bold tracking-wider">
                  {metric.label}
                </span>
                <span className={`material-symbols-outlined ${theme.accentIcon} text-[20px]`}>
                  {metric.icon}
                </span>
              </div>
              <div>
                <div className="font-display-serif text-[32px] leading-tight text-on-surface tabular-nums">
                  {metric.value}
                </div>
                <p className="text-[13px] text-on-surface-variant mt-1">{metric.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-surface-container-high flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-on-surface-variant text-[13px] text-left">
            <span className={`material-symbols-outlined text-[18px] ${theme.accentIcon}`}>
              travel_explore
            </span>
            <span>{hero.centerpiece.footerText}</span>
          </div>
          <button
            type="button"
            onClick={() => scrollToTarget(hero.centerpiece.footerLinkTarget)}
            className={`${theme.brandText} text-xs font-bold flex items-center gap-1 hover:underline whitespace-nowrap cursor-pointer`}
          >
            <span>{hero.centerpiece.footerLinkLabel}</span>
            <span className="material-symbols-outlined text-[16px]">south</span>
          </button>
        </div>
      </div>
    </section>
  );
};
