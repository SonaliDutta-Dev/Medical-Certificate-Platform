'use client';

import React, { useState } from 'react';
import { BrandConfig } from '@/types/brand';
import { ApplicationModal } from './ApplicationModal';
import { BrandCountries } from './BrandCountries';
import { BrandEmergencyNotice } from './BrandEmergencyNotice';
import { BrandFaq } from './BrandFaq';
import { BrandFooter } from './BrandFooter';
import { BrandHeader } from './BrandHeader';
import { BrandHero } from './BrandHero';
import { BrandHowItWorks } from './BrandHowItWorks';
import { BrandResources } from './BrandResources';
import { BrandServices } from './BrandServices';
import { ClinicalToolsModal, ClinicalToolTab } from './ClinicalToolsModal';
import { GuidesModal } from './GuidesModal';
import { LegalModal } from './LegalModal';

interface BrandHomepageProps {
  config: BrandConfig;
}

export const BrandHomepage: React.FC<BrandHomepageProps> = ({ config }) => {
  const [applyModal, setApplyModal] = useState<{
    isOpen: boolean;
    country?: string;
    service?: string;
  }>({ isOpen: false });

  const [guidesModal, setGuidesModal] = useState<{
    isOpen: boolean;
    mode: 'guides' | 'conditions';
    guideId?: string;
  }>({ isOpen: false, mode: 'guides' });

  const [toolsModal, setToolsModal] = useState<{
    isOpen: boolean;
    tab: ClinicalToolTab;
  }>({ isOpen: false, tab: 'note-checker' });

  const [legalDocId, setLegalDocId] = useState<string | null>(null);

  const openApply = (country?: string, service?: string) => {
    setApplyModal({ isOpen: true, country, service });
  };

  const handleHeroSecondary = () => {
    if (config.hero.secondaryCtaAction === 'open-tools' && config.toolsSection) {
      const el = document.getElementById(config.toolsSection.id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      const el = document.getElementById(config.countriesSection.id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeLegalDoc = config.legalDocs.find((d) => d.id === legalDocId) ?? null;

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <BrandHeader
        config={config}
        onOpenApply={() => openApply()}
        onOpenGuides={(mode) => setGuidesModal({ isOpen: true, mode })}
        onOpenTools={() => setToolsModal({ isOpen: true, tab: 'note-checker' })}
      />

      <main className="w-full pt-20 bg-surface flex-1">
        <div className="flex flex-col w-full relative overflow-hidden bg-surface">
          <div
            className={`absolute top-12 left-1/2 -translate-x-1/2 w-[780px] h-[480px] ${config.theme.heroGlowPrimary} rounded-full blur-[140px] pointer-events-none`}
          ></div>
          <div
            className={`absolute top-[42rem] right-[-10%] w-[520px] h-[520px] ${config.theme.heroGlowSecondary} rounded-full blur-[160px] pointer-events-none`}
          ></div>

          <BrandHero
            config={config}
            onOpenApply={() => openApply()}
            onSecondaryAction={handleHeroSecondary}
          />

          <BrandCountries
            config={config}
            onSelectCountry={(countryName) => openApply(countryName)}
          />

          <BrandServices
            config={config}
            onApplyService={(serviceTitle) => openApply(undefined, serviceTitle)}
          />

          <BrandHowItWorks config={config} onOpenApply={() => openApply()} />

          <BrandResources
            config={config}
            onOpenGuides={(mode, guideId) => setGuidesModal({ isOpen: true, mode, guideId })}
            onOpenTools={(tab = 'note-checker') => setToolsModal({ isOpen: true, tab })}
          />

          <BrandFaq config={config} />

          <BrandEmergencyNotice config={config} />
        </div>
      </main>

      <BrandFooter
        config={config}
        onOpenApply={(country, service) => openApply(country, service)}
        onOpenGuides={(mode) => setGuidesModal({ isOpen: true, mode })}
        onOpenTools={() => setToolsModal({ isOpen: true, tab: 'note-checker' })}
        onOpenLegal={(docId) => setLegalDocId(docId)}
      />

      <ApplicationModal
        isOpen={applyModal.isOpen}
        onClose={() => setApplyModal((prev) => ({ ...prev, isOpen: false }))}
        config={config}
        initialCountry={applyModal.country}
        initialService={applyModal.service}
      />

      <GuidesModal
        isOpen={guidesModal.isOpen}
        onClose={() => setGuidesModal((prev) => ({ ...prev, isOpen: false }))}
        config={config}
        initialMode={guidesModal.mode}
        initialGuideId={guidesModal.guideId}
        onStartApplication={() => openApply()}
      />

      {config.toolsSection && (
        <ClinicalToolsModal
          isOpen={toolsModal.isOpen}
          onClose={() => setToolsModal((prev) => ({ ...prev, isOpen: false }))}
          config={config}
          initialTab={toolsModal.tab}
          onStartApplication={(country, serviceTitle) => openApply(country, serviceTitle)}
        />
      )}

      <LegalModal doc={activeLegalDoc} config={config} onClose={() => setLegalDocId(null)} />
    </div>
  );
};
