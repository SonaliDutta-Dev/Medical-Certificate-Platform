'use client';

import React from 'react';
import { BrandConfig, LegalDocEntry } from '@/types/brand';

interface LegalModalProps {
  doc: LegalDocEntry | null;
  config: BrandConfig;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ doc, config, onClose }) => {
  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="w-full max-w-xl rounded-3xl bg-surface-container-lowest shadow-2xl border border-outline-variant/40 overflow-hidden">
        <div className="px-6 py-4 bg-surface-container-low border-b border-surface-container flex items-center justify-between gap-4">
          <div>
            <div className={`text-xs font-bold uppercase tracking-wider ${config.theme.accentText}`}>
              {doc.jurisdiction}
            </div>
            <h2 id="legal-modal-title" className="text-lg font-bold text-on-surface">
              {doc.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="p-6 space-y-4">
          {doc.paragraphs.map((p, idx) => (
            <p key={idx} className="text-sm text-on-surface-variant leading-relaxed">
              {p}
            </p>
          ))}
          <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-4">
            <a
              href={doc.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-xs font-semibold ${config.theme.brandText} hover:underline inline-flex items-center gap-1`}
            >
              <span>Read full policy on {config.brandName}</span>
              <span className="material-symbols-outlined text-[15px]">open_in_new</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className={`px-5 py-2 rounded-full ${config.theme.brandBg} ${config.theme.brandOnBg} text-xs font-semibold cursor-pointer`}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
