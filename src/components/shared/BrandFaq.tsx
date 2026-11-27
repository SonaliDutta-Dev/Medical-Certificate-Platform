'use client';

import React, { useState } from 'react';
import { BrandConfig } from '@/types/brand';

interface BrandFaqProps {
  config: BrandConfig;
}

export const BrandFaq: React.FC<BrandFaqProps> = ({ config }) => {
  const { faqSection, theme } = config;
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqSection.items[0]?.id ?? null);

  return (
    <section
      className="relative z-10 w-full py-20 px-6 lg:px-12 max-w-4xl mx-auto"
      id={faqSection.id}
    >
      <div className="text-center mb-16">
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme.badgeBg} ${theme.badgeText} text-[11px] font-bold uppercase tracking-wider mb-3`}
        >
          <span>{faqSection.badge}</span>
        </div>
        <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface tracking-tight">
          {faqSection.title}
        </h2>
        <p className="text-[15px] text-on-surface-variant mt-2">{faqSection.subtitle}</p>
      </div>

      <div className="space-y-4">
        {faqSection.items.map((faq) => {
          const isOpen = openFaqId === faq.id;
          return (
            <div key={faq.id} className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm">
              <button
                type="button"
                onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="text-lg font-semibold text-on-surface">{faq.question}</span>
                <span
                  className={`material-symbols-outlined ${theme.accentIcon} transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                >
                  expand_more
                </span>
              </button>
              {isOpen && (
                <div className="pt-4 text-on-surface-variant text-[15px] leading-relaxed border-t border-surface-container mt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
