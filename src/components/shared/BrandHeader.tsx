'use client';

import React, { useState } from 'react';
import { BrandConfig, BrandNavLink } from '@/types/brand';

interface BrandHeaderProps {
  config: BrandConfig;
  onOpenApply: () => void;
  onOpenGuides: (mode: 'guides' | 'conditions') => void;
  onOpenTools: () => void;
}

export const BrandHeader: React.FC<BrandHeaderProps> = ({
  config,
  onOpenApply,
  onOpenGuides,
  onOpenTools,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavAction = (item: BrandNavLink) => {
    setMobileMenuOpen(false);
    if (item.action === 'scroll') {
      const el = document.getElementById(item.target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (item.action === 'guides') {
      onOpenGuides('guides');
    } else if (item.action === 'conditions') {
      onOpenGuides('conditions');
    } else if (item.action === 'tools') {
      onOpenTools();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 bg-surface-container-lowest/85 backdrop-blur-xl ${config.theme.headerShadow}`}
    >
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div
              className={`w-9 h-9 rounded-xl ${config.theme.brandBg} ${config.theme.brandOnBg} flex items-center justify-center ${config.theme.brandShadow} shrink-0`}
            >
              <span className="material-symbols-outlined text-[20px]">{config.logoIcon}</span>
            </div>
            <div className="flex flex-col">
              <span
                className={`text-[18px] font-bold ${config.theme.brandText} tracking-tight leading-none whitespace-nowrap`}
              >
                {config.brandName}
              </span>
              <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                {config.tagline}
              </span>
            </div>
          </button>

          <span
            className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${config.theme.badgeBg} ${config.theme.badgeText} text-[11px] font-bold whitespace-nowrap`}
          >
            <span className="material-symbols-outlined text-[14px]">public</span>
            <span>{config.regionLabel}</span>
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary navigation">
          {config.navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavAction(item)}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenApply}
            className={`hidden sm:inline-flex items-center justify-center text-sm font-semibold ${config.theme.brandBg} ${config.theme.brandOnBg} ${config.theme.brandHoverBg} ${config.theme.brandShadow} px-5 py-2.5 rounded-full transition-all whitespace-nowrap cursor-pointer tabular-nums`}
          >
            {config.primaryCtaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-surface-container px-6 py-4 space-y-3 shadow-lg">
          <div className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
            {config.regionLabel}
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
            {config.navLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavAction(item)}
                className="text-left py-2 text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenApply();
            }}
            className={`w-full py-2.5 rounded-full ${config.theme.brandBg} ${config.theme.brandOnBg} text-sm font-semibold cursor-pointer`}
          >
            {config.primaryCtaLabel}
          </button>
        </div>
      )}
    </header>
  );
};
