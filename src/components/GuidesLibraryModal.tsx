import React, { useEffect, useState } from 'react';
import { SEA_CONDITIONS, SEA_GUIDES } from '../data/seaData';
import { EU_ARTICLES } from '../data/euData';
import { ClinicalGuide } from '../types';

interface GuidesLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: 'dr-certificate' | 'get-medical-certificate';
  initialMode?: 'guides' | 'conditions';
  initialGuideId?: string;
  onStartApplication: (country?: string, certType?: string) => void;
}

export const GuidesLibraryModal: React.FC<GuidesLibraryModalProps> = ({
  isOpen,
  onClose,
  brand,
  initialMode = 'guides',
  initialGuideId,
  onStartApplication,
}) => {
  const isSea = brand === 'dr-certificate';
  const guides = isSea ? SEA_GUIDES : EU_ARTICLES;

  const [mode, setMode] = useState<'guides' | 'conditions'>(initialMode);
  const [search, setSearch] = useState('');
  const [selectedGuide, setSelectedGuide] = useState<ClinicalGuide | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      if (initialGuideId) {
        const found = guides.find((g) => g.id === initialGuideId) || null;
        setSelectedGuide(found);
      } else {
        setSelectedGuide(guides[0] || null);
      }
    }
  }, [isOpen, initialMode, initialGuideId, guides]);

  if (!isOpen) return null;

  const filteredGuides = guides.filter(
    (g) =>
      g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.category.toLowerCase().includes(search.toLowerCase()) ||
      g.jurisdiction.toLowerCase().includes(search.toLowerCase())
  );

  const filteredConditions = SEA_CONDITIONS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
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
          className={`px-6 py-5 flex items-center justify-between ${
            isSea ? 'bg-primary text-on-primary' : 'bg-secondary text-on-secondary'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[24px]">menu_book</span>
            <div>
              <h2 id="guides-modal-title" className="text-lg font-bold">
                {isSea
                  ? 'DrCertificate Clinical Knowledge Base (93-Page Hub)'
                  : 'European Medical Jurisprudence Library (133 Articles)'}
              </h2>
              <p className="text-xs opacity-85">
                {isSea
                  ? 'ASEAN labor regulations, MOM Singapore circulars & verifiable ambulatory conditions'
                  : 'EU Directive 2011/24/EU, UK DWP Fit Notes & aviation medicine protocols'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guides library"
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
                  ? isSea
                    ? 'bg-primary text-on-primary'
                    : 'bg-secondary text-on-secondary'
                  : 'bg-surface-container-lowest text-on-surface-variant'
              }`}
            >
              {isSea ? 'Regional Guides' : 'Health & Legal Articles'}
            </button>
            {isSea && (
              <button
                type="button"
                onClick={() => setMode('conditions')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'conditions'
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant'
                }`}
              >
                Verifiable Conditions
              </button>
            )}
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter guides or conditions..."
            className="w-full sm:w-72 px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm"
          />
        </div>

        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {mode === 'conditions' && isSea ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredConditions.map((cond) => (
                <div
                  key={cond.id}
                  className="p-5 rounded-2xl bg-surface-container-low border border-surface-container flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-secondary mb-1">
                      {cond.category} · Typical Leave: {cond.typicalAbsence}
                    </div>
                    <h3 className="text-base font-bold text-on-surface mb-2">{cond.name}</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{cond.summary}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-700">
                      Telehealth Eligible
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onStartApplication('Singapore', 'Sick Leave Certificate (Medical Slip)');
                      }}
                      className="text-xs font-bold text-primary hover:underline cursor-pointer"
                    >
                      Start Triage
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-3">
                {filteredGuides.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGuide(g)}
                    className={`w-full text-left p-4 rounded-2xl border transition-colors cursor-pointer ${
                      selectedGuide?.id === g.id
                        ? isSea
                          ? 'bg-primary/5 border-primary'
                          : 'bg-secondary/5 border-secondary'
                        : 'bg-surface-container-low border-surface-container hover:bg-surface-container'
                    }`}
                  >
                    <div className="text-xs font-semibold text-secondary mb-1">
                      {g.category} · {g.readTime}
                    </div>
                    <div className="text-sm font-bold text-on-surface leading-snug">{g.title}</div>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-7">
                {selectedGuide ? (
                  <article className="p-6 rounded-2xl bg-surface-container-low border border-surface-container space-y-4">
                    <div className="text-xs font-semibold text-secondary">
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
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onStartApplication();
                        }}
                        className={`px-5 py-2.5 rounded-full text-xs font-semibold text-white cursor-pointer ${
                          isSea ? 'bg-primary' : 'bg-secondary'
                        }`}
                      >
                        Apply for Medical Certificate
                      </button>
                    </div>
                  </article>
                ) : (
                  <div className="p-8 text-center text-sm text-on-surface-variant">
                    Select an article to read the full clinical guidance.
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
