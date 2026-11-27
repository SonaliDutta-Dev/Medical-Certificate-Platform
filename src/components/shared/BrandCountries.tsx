'use client';

import React, { useState } from 'react';
import { BrandConfig } from '@/types/brand';

interface BrandCountriesProps {
  config: BrandConfig;
  onSelectCountry: (countryName: string) => void;
}

export const BrandCountries: React.FC<BrandCountriesProps> = ({ config, onSelectCountry }) => {
  const { countriesSection, theme } = config;
  const [search, setSearch] = useState('');
  const [showAll, setShowAll] = useState(!countriesSection.initialFeaturedOnly);

  const q = search.toLowerCase().trim();
  const filtered = q
    ? countriesSection.items.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.badgeText.toLowerCase().includes(q) ||
          c.priceDisplay.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.keywords.toLowerCase().includes(q)
      )
    : showAll
      ? countriesSection.items
      : countriesSection.items.filter((c) => c.featured);

  return (
    <section
      className="relative z-10 w-full py-20 px-6 lg:px-12 max-w-7xl mx-auto"
      id={countriesSection.id}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme.badgeBg} ${theme.badgeText} text-[11px] font-bold uppercase tracking-wider mb-3`}
          >
            <span>{countriesSection.badge}</span>
          </div>
          <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface tracking-tight">
            {countriesSection.title}
          </h2>
          <p className="text-[15px] text-on-surface-variant max-w-2xl mt-2">
            {countriesSection.subtitle}
          </p>
        </div>

        <div className="w-full md:w-80">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">
              search
            </span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={countriesSection.searchPlaceholder}
              aria-label={countriesSection.searchAriaLabel}
              type="text"
              className={`w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest text-on-surface rounded-xl text-[13px] focus:outline-none focus:ring-2 ${theme.ringFocus} shadow-sm placeholder:text-outline`}
            />
          </div>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div
          className={`grid gap-5 ${
            countriesSection.items.length > 12
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filtered.map((country) => (
            <div
              key={country.id}
              className={`p-6 rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex flex-col justify-between group ${
                country.fullSpan && !q ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3
                      className={`text-lg font-bold text-on-surface group-hover:${theme.accentText} transition-colors`}
                    >
                      {country.name}
                    </h3>
                    <span className="text-[11px] font-semibold text-on-surface-variant">
                      {country.badgeText}
                    </span>
                  </div>
                  <span
                    className={`text-sm sm:text-base ${theme.brandText} font-bold tabular-nums whitespace-nowrap`}
                  >
                    {country.priceDisplay}
                  </span>
                </div>
                <p className="text-[13px] text-on-surface-variant leading-relaxed">
                  {country.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between gap-2 text-[12px]">
                <span className="text-on-surface-variant font-medium truncate">
                  {country.secondaryMetaLabel}: {country.secondaryMetaValue}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCountry(country.name)}
                  className={`${theme.brandText} font-semibold hover:underline inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 cursor-pointer`}
                >
                  <span>Apply</span>
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            </div>
          ))}

          {!q && countriesSection.initialFeaturedOnly && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="bg-surface-container hover:bg-surface-container-high p-6 rounded-2xl flex flex-col justify-center items-center text-center shadow-xs transition-colors cursor-pointer"
            >
              <span className={`material-symbols-outlined ${theme.accentIcon} text-[28px] mb-1`}>
                {showAll ? 'expand_less' : 'public'}
              </span>
              <span className="text-base font-semibold text-on-surface">
                {showAll ? countriesSection.collapseLabel : countriesSection.expandLabel}
              </span>
              <p className="text-[13px] text-on-surface-variant mt-1">
                {showAll ? countriesSection.collapseHelper : countriesSection.expandHelper}
              </p>
            </button>
          )}
        </div>
      ) : (
        <div className="py-12 text-center text-on-surface-variant text-[15px] bg-surface-container-low rounded-2xl">
          {countriesSection.emptySearchMessage}
        </div>
      )}
    </section>
  );
};
