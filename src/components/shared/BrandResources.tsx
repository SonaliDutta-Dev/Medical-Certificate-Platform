'use client';

import React from 'react';
import { BrandConfig } from '@/types/brand';
import { ClinicalToolTab } from './ClinicalToolsModal';

interface BrandResourcesProps {
  config: BrandConfig;
  onOpenGuides: (mode: 'guides' | 'conditions', guideId?: string) => void;
  onOpenTools: (tab?: ClinicalToolTab) => void;
}

export const BrandResources: React.FC<BrandResourcesProps> = ({
  config,
  onOpenGuides,
  onOpenTools,
}) => {
  const { toolsSection, resourcesSection, theme } = config;

  return (
    <>
      {toolsSection && (
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 w-full" id={toolsSection.id}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme.badgeBg} ${theme.badgeText} text-[11px] font-bold mb-3`}
              >
                <span className="material-symbols-outlined text-[15px]">construction</span>
                <span>{toolsSection.badge}</span>
              </div>
              <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface">
                {toolsSection.title}
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-2 max-w-2xl">
                {toolsSection.subtitle}
              </p>
            </div>
            <a
              href={toolsSection.externalToolsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 text-sm font-semibold ${theme.brandText} hover:underline whitespace-nowrap`}
            >
              <span>{toolsSection.externalToolsLabel}</span>
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {toolsSection.featuredTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => onOpenTools(tool.id)}
                className="text-left group bg-surface-container-lowest p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl ${theme.softBg} ${theme.brandText} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}
                  >
                    <span className="material-symbols-outlined text-[24px]">{tool.icon}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-bold inline-block mb-3">
                    {tool.category}
                  </span>
                  <h3 className="text-lg font-semibold text-on-surface mb-2">{tool.title}</h3>
                  <p className="text-[13px] text-on-surface-variant leading-relaxed">
                    {tool.description}
                  </p>
                </div>
                <div className="pt-6 mt-4 flex items-center justify-between w-full">
                  <span className={`text-[11px] ${theme.accentText} font-bold`}>{tool.badge}</span>
                  <span
                    className={`material-symbols-outlined ${theme.accentIcon} text-[20px] group-hover:translate-x-1 transition-transform`}
                  >
                    east
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      <section
        className="relative z-10 w-full py-20 bg-surface-container-low px-6 lg:px-12"
        id={resourcesSection.id}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme.badgeBg} ${theme.badgeText} text-[11px] font-bold uppercase tracking-wider mb-3`}
              >
                <span>{resourcesSection.badge}</span>
              </div>
              <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface tracking-tight">
                {resourcesSection.title}
              </h2>
              <p className="text-[15px] text-on-surface-variant max-w-2xl mt-2">
                {resourcesSection.subtitle}
              </p>
            </div>
            <a
              href={resourcesSection.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 text-sm font-semibold ${theme.brandText} hover:underline whitespace-nowrap`}
            >
              <span>{resourcesSection.externalLabel}</span>
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {resourcesSection.guides.map((guide) => (
              <button
                key={guide.id}
                type="button"
                onClick={() => onOpenGuides('guides', guide.id)}
                className="text-left p-6 rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`w-2 h-2 rounded-full ${theme.brandBg}`}></span>
                    <span
                      className={`text-[11px] ${theme.accentText} font-bold uppercase tracking-wider`}
                    >
                      {guide.category}
                    </span>
                  </div>
                  <h3
                    className={`text-base font-semibold text-on-surface mb-2 leading-snug group-hover:${theme.accentText} transition-colors`}
                  >
                    {guide.title}
                  </h3>
                  <p className="text-[13px] text-on-surface-variant line-clamp-3 mb-4">
                    {guide.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-surface-container flex items-center justify-between text-on-surface-variant text-[13px]">
                  <span>{guide.readTime}</span>
                  <span className={`material-symbols-outlined text-[16px] ${theme.accentIcon}`}>
                    arrow_forward
                  </span>
                </div>
              </button>
            ))}
          </div>

          {resourcesSection.conditions && resourcesSection.conditions.length > 0 && (
            <div className="p-6 rounded-2xl bg-surface-container flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className={`material-symbols-outlined ${theme.accentIcon} text-[24px]`}>
                  medical_information
                </span>
                <span className="text-base font-semibold text-on-surface">
                  {resourcesSection.conditionsTitle} ({resourcesSection.conditions.length} listed)
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenGuides('conditions')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-container-lowest ${theme.brandText} text-xs font-bold shadow-sm transition-all whitespace-nowrap cursor-pointer`}
              >
                <span>View Common Conditions</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
