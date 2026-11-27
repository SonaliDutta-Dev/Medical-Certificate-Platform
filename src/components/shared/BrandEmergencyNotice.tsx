'use client';

import React from 'react';
import { BrandConfig } from '@/types/brand';

interface BrandEmergencyNoticeProps {
  config: BrandConfig;
}

export const BrandEmergencyNotice: React.FC<BrandEmergencyNoticeProps> = ({ config }) => {
  const { emergencyNotice } = config;

  return (
    <section className="relative z-10 w-full py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="p-8 rounded-3xl bg-error-container text-on-error-container shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-error text-on-error flex items-center justify-center shrink-0 mt-0.5">
            <span className="material-symbols-outlined text-[26px]">emergency</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-on-error-container mb-1">
              {emergencyNotice.title}
            </h3>
            <p className="text-[15px] max-w-2xl leading-relaxed">{emergencyNotice.description}</p>
            <div className="flex flex-wrap gap-3 mt-3 text-sm font-bold tabular-nums">
              {emergencyNotice.highlights.map((item) => (
                <span key={item} className="bg-surface-container-lowest/85 px-3 py-1 rounded-lg">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full md:w-auto md:text-right shrink-0">
          <span className="text-[11px] uppercase tracking-wider block text-on-error-container/80 font-bold mb-1">
            {emergencyNotice.badgeTop}
          </span>
          <span className="text-error text-lg font-bold block">{emergencyNotice.badgeMain}</span>
        </div>
      </div>
    </section>
  );
};
