'use client';

import React, { useEffect, useState } from 'react';
import { BrandConfig, GuideItem } from '@/types/brand';

interface GuidesModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BrandConfig;
  initialMode?: 'guides' | 'conditions';
  initialGuideId?: string;
  onStartApplication: () => void;
}

export const GuidesModal: React.FC<GuidesModalProps> = ({
  isOpen,
  onClose,
  config,
  initialMode = 'guides',
  initialGuideId,
  onStartApplication,
}) => {
  const guides = config.resourcesSection.guides;
  const conditions = config.resourcesSection.conditions ?? [];
  const hasConditions = conditions.length > 0;

  const [mode, setMode] = useState<'guides' | 'conditions'>(initialMode);
  const [search, setSearch] = useState('');
  const [selectedGuide, setSelectedGuide] = useState<GuideItem | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode === 'conditions' && hasConditions ? 'conditions' : 'guides');
      setSearch('');
      if (initialGuideId) {
        setSelectedGuide(guides.find((g) => g.id === initialGuideId) ?? guides[0] ?? null);
      } else {
        setSelectedGuide(guides[0] ?? null);
      }
    }
  }, [isOpen, initialMode, initialGuideId, guides, hasConditions]);

  if (!isOpen) return null;

  const q = search.toLowerCase().trim();
  const filteredGuides = guides.filter(
    (g) =>
      g.title.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q) ||
      g.jurisdiction.toLowerCase().includes(q)
  );
  const filteredConditions = conditions.filter(
    (c) => c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/45 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guides-modal-title"
    >
      <div className="relative w-full max-w-5xl rounded-3xl bg-surface-container-lowest shadow-2xl border border-outline-variant/40 overflow-hidden my-8">
        <div
          className={`px-6 py-5 flex items-center justify-between ${config.theme.brandBg} ${config.theme.brandOnBg}`}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[24px]">menu_book</span>
            <div>
              <h2 id="guides-modal-title" className="text-lg font-bold">
                {config.brandName} · {config.resourcesSection.title}
              </h2>
              <p className="text-xs opacity-85">{config.resourcesSection.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guides modal"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="px-6 py-3 bg-surface-container-low border-b border-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('guides')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'guides'
                  ? `${config.theme.brandBg} ${config.theme.brandOnBg}`
                  : 'bg-surface-container-lowest text-on-surface-variant'
              }`}
            >
              Featured Guides ({guides.length})
            </button>
            {hasConditions && (
              <button
                type="button"
                onClick={() => setMode('conditions')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'conditions'
                    ? `${config.theme.brandBg} ${config.theme.brandOnBg}`
                    : 'bg-surface-container-lowest text-on-surface-variant'
                }`}
              >
                Common Conditions ({conditions.length})
              </button>
            )}
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter guides..."
            className="w-full sm:w-72 px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm"
          />
        </div>

        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {mode === 'conditions' && hasConditions ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredConditions.map((cond) => (
                <div
                  key={cond.id}
                  className="p-5 rounded-2xl bg-surface-container-low border border-surface-container flex flex-col justify-between"
                >
                  <div>
                    <div className={`text-xs font-semibold ${config.theme.accentText} mb-1`}>
                      {cond.category} · {cond.typicalNote}
                    </div>
                    <h3 className="text-base font-bold text-on-surface mb-2">{cond.name}</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{cond.summary}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between">
                    <span className="text-xs font-semibold text-on-surface-variant">
                      Non-emergency only
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onStartApplication();
                      }}
                      className={`text-xs font-bold ${config.theme.brandText} hover:underline cursor-pointer`}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-3">
                {filteredGuides.map((guide) => (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => setSelectedGuide(guide)}
                    className={`w-full text-left p-4 rounded-2xl border transition-colors cursor-pointer ${
                      selectedGuide?.id === guide.id
                        ? `${config.theme.cardBgActive} ${config.theme.cardBorderActive}`
                        : 'bg-surface-container-low border-surface-container hover:bg-surface-container'
                    }`}
                  >
                    <div className={`text-xs font-semibold ${config.theme.accentText} mb-1`}>
                      {guide.category} · {guide.readTime}
                    </div>
                    <div className="text-sm font-bold text-on-surface leading-snug">
                      {guide.title}
                    </div>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-7">
                {selectedGuide ? (
                  <article className="p-6 rounded-2xl bg-surface-container-low border border-surface-container space-y-4">
                    <div className={`text-xs font-semibold ${config.theme.accentText}`}>
                      {selectedGuide.category} · {selectedGuide.jurisdiction} ·{' '}
                      {selectedGuide.readTime}
                    </div>
                    <h3 className="text-2xl font-display-serif text-on-surface leading-tight">
                      {selectedGuide.title}
                    </h3>
                    <p className="text-sm font-medium text-on-surface-variant">
                      {selectedGuide.excerpt}
                    </p>
                    <div className="space-y-3 pt-2 border-t border-surface-container">
                      {selectedGuide.body.map((para, idx) => (
                        <p key={idx} className="text-sm text-on-surface leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onStartApplication();
                        }}
                        className={`px-5 py-2.5 rounded-full text-xs font-semibold ${config.theme.brandBg} ${config.theme.brandOnBg} cursor-pointer`}
                      >
                        {config.primaryCtaLabel}
                      </button>
                      <a
                        href={selectedGuide.externalUrl || config.resourcesSection.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-xs font-semibold ${config.theme.brandText} hover:underline inline-flex items-center gap-1`}
                      >
                        <span>{config.resourcesSection.externalLabel}</span>
                        <span className="material-symbols-outlined text-[15px]">open_in_new</span>
                      </a>
                    </div>
                  </article>
                ) : (
                  <div className="p-8 text-center text-sm text-on-surface-variant">
                    Select a guide to read.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
