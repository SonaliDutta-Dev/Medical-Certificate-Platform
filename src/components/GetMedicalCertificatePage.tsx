import React, { useState } from 'react';
import {
  EU_ARTICLES,
  EU_CERTIFICATES,
  EU_CORE_TOOLS,
  EU_FAQS,
  EU_TERRITORIES,
} from '../data/euData';
import { BrandRoute, LegalDocKey } from '../types';
import { ClinicalToolTab } from './ClinicalToolsModal';

interface GetMedicalCertificatePageProps {
  onNavigate: (route: BrandRoute) => void;
  onOpenIntake: (country?: string, certType?: string) => void;
  onOpenTools: (tab?: ClinicalToolTab) => void;
  onOpenArticles: (guideId?: string) => void;
  onOpenLegal: (docKey: LegalDocKey) => void;
}

export const GetMedicalCertificatePage: React.FC<GetMedicalCertificatePageProps> = ({
  onNavigate,
  onOpenIntake,
  onOpenTools,
  onOpenArticles,
  onOpenLegal,
}) => {
  const [countrySearch, setCountrySearch] = useState('');
  const [showAllTerritories, setShowAllTerritories] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const query = countrySearch.toLowerCase().trim();
  const displayedTerritories = query
    ? EU_TERRITORIES.filter(
        (t) =>
          t.name.toLowerCase().includes(query) ||
          t.localTerm.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query) ||
          t.keywords.toLowerCase().includes(query)
      )
    : showAllTerritories
      ? EU_TERRITORIES
      : EU_TERRITORIES.filter((t) => t.featured);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-surface-container-lowest/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(9,82,208,0.06)]">
        <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-secondary text-on-secondary flex items-center justify-center shadow-[0_2px_8px_rgba(9,82,208,0.25)] shrink-0">
                <span className="material-symbols-outlined text-[20px]">health_and_safety</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[18px] font-bold text-secondary tracking-tight leading-none whitespace-nowrap">
                  GetMedicalCertificate
                </span>
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                  EU &amp; UK Clinical Service
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('hub')}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container hover:bg-surface-container-high text-secondary text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer"
              title="Return to HealthVentures Hub"
            >
              <span className="material-symbols-outlined text-[14px]">swap_horiz</span>
              <span>Europe &amp; UK · 42 Countries</span>
            </button>
          </div>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              type="button"
              onClick={() => scrollToSection('eu-certificates')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Certificates
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('eu-countries')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              42 Countries
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('eu-how-it-works')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => onOpenTools('directory')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Free Tools
            </button>
            <button
              type="button"
              onClick={() => onOpenArticles()}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Health Articles
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('eu-faqs')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              FAQs
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('dr-certificate')}
              className="hidden md:inline-flex items-center gap-1 text-xs font-semibold text-on-surface-variant hover:text-secondary px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              title="Switch to Southeast Asia"
            >
              <span>SEA</span>
              <span className="material-symbols-outlined text-[15px]">open_in_new</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenIntake()}
              className="hidden sm:inline-flex items-center justify-center text-sm font-semibold bg-secondary text-on-secondary px-5 py-2.5 rounded-full shadow-[0_4px_14px_rgba(9,82,208,0.25)] hover:bg-secondary-container transition-all whitespace-nowrap cursor-pointer tabular-nums"
            >
              Get Certificate (€34.99)
            </button>
            <button
              type="button"
              onClick={() => onOpenTools('verify')}
              aria-label="Employer Verification Portal"
              title="Employer Verification Portal"
              className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface-container-lowest border-t border-surface-container px-6 py-4 space-y-2 shadow-lg">
            <div className="flex flex-wrap gap-2 pb-2 border-b border-surface-container">
              <button
                type="button"
                onClick={() => onNavigate('hub')}
                className="text-xs font-bold text-secondary px-3 py-1.5 rounded-full bg-surface-container"
              >
                &larr; HealthVentures Hub
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dr-certificate')}
                className="text-xs font-bold text-primary px-3 py-1.5 rounded-full bg-surface-container"
              >
                Switch to Southeast Asia
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
              <button
                type="button"
                onClick={() => scrollToSection('eu-certificates')}
                className="text-left py-2 text-on-surface-variant"
              >
                Certificates
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('eu-countries')}
                className="text-left py-2 text-on-surface-variant"
              >
                42 Countries
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('eu-how-it-works')}
                className="text-left py-2 text-on-surface-variant"
              >
                How It Works
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTools('directory');
                }}
                className="text-left py-2 text-on-surface-variant"
              >
                Free Tools (19)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenArticles();
                }}
                className="text-left py-2 text-on-surface-variant"
              >
                Health Articles
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('eu-faqs')}
                className="text-left py-2 text-on-surface-variant"
              >
                FAQs
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenIntake();
              }}
              className="w-full py-2.5 rounded-full bg-secondary text-on-secondary text-sm font-semibold"
            >
              Get Certificate (€34.99)
            </button>
          </div>
        )}
      </header>

      <main className="w-full pt-20 bg-surface flex-1">
        <div className="flex flex-col w-full">
          {/* Radial ambient luminous blur behind hero */}
          <div className="relative w-full overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[520px] bg-gradient-to-b from-primary/10 via-secondary/5 to-transparent blur-3xl pointer-events-none"></div>

            {/* Editorial Intro & Region Pill */}
            <section className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 pt-10 pb-8 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high/80 backdrop-blur-md shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
                  European Telehealth Documentation Network
                </span>
                <span className="text-outline-variant">·</span>
                <span className="text-[11px] text-on-surface-variant font-medium">
                  42 Sovereign Jurisdictions
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm mb-6">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  verified_user
                </span>
                <span className="text-[11px] text-on-surface font-semibold">
                  Standardized Doctor Review · EU Directive 2011/24/EU &amp; UK GMC Alignment
                </span>
              </div>

              <h1 className="font-display-serif text-[40px] md:text-[62px] md:leading-[68px] text-on-surface max-w-4xl tracking-tight mb-6 [text-wrap:balance]">
                Medical Certificates Across{' '}
                <span className="italic text-secondary font-normal">Europe &amp; the UK.</span>
              </h1>

              <p className="text-[17px] sm:text-[18px] text-on-surface-variant max-w-2xl leading-relaxed mb-8">
                Licensed medical documentation evaluated by registered European doctors.
                Standardized pricing at €34.99 with structured digital delivery for workplace sick
                leave, fitness assessments, and sports clearances.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => onOpenIntake()}
                  className="inline-flex items-center gap-2 text-sm font-semibold bg-secondary text-on-secondary px-8 py-3.5 rounded-full shadow-[0_8px_20px_rgba(9,82,208,0.25)] hover:bg-secondary-container transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer tabular-nums"
                >
                  <span className="material-symbols-outlined text-[20px]">assignment</span>
                  <span>Apply Online (€34.99)</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('clinical-tools')}
                  className="inline-flex items-center gap-2 text-sm font-semibold bg-surface-container-lowest text-on-surface px-6 py-3.5 rounded-full shadow-sm hover:bg-surface-container transition-all whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px] text-secondary">apps</span>
                  <span>Explore 19 Free Clinical Tools</span>
                </button>
              </div>

              <div className="inline-flex flex-wrap items-center justify-center gap-3 text-on-surface-variant text-[13px] bg-surface-container/60 px-4 py-2 rounded-xl tabular-nums">
                <div className="flex items-center gap-1.5 text-secondary font-semibold">
                  <span className="material-symbols-outlined text-[16px]">euro</span>
                  <span>€34.99 Flat Fee</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">timer</span>
                  <span>~30 Min Doctor Review</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">lock</span>
                  <span>Cryptographic PDF &amp; QR</span>
                </div>
              </div>
            </section>

            {/* Glassmorphic Visual Showcase Container */}
            <section className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 py-4">
              <div className="relative rounded-3xl bg-gradient-to-b from-surface-container-lowest/90 to-surface-container-lowest/60 backdrop-blur-2xl p-6 lg:p-10 shadow-[0_20px_50px_rgba(9,82,208,0.08)] overflow-hidden">
                <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-secondary-container/30 blur-2xl pointer-events-none"></div>
                <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none"></div>

                <div className="relative z-10 flex flex-col lg:flex-row items-stretch justify-between gap-8">
                  {/* Left side overview */}
                  <div className="flex-1 flex flex-col justify-between space-y-6">
                    <div className="flex items-center justify-between pb-4 gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-secondary text-on-secondary flex items-center justify-center font-bold shrink-0">
                          <span className="material-symbols-outlined text-[22px]">
                            health_and_safety
                          </span>
                        </div>
                        <div>
                          <h2 className="text-lg font-semibold text-on-surface">
                            Registered Clinical Dispatch
                          </h2>
                          <p className="text-[13px] text-on-surface-variant">
                            EU Cross-Border Healthcare Directive 2011/24/EU
                          </p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold whitespace-nowrap shrink-0">
                        Active Queue
                      </span>
                    </div>

                    <div className="p-6 rounded-2xl bg-surface-container-low">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                            Verified Document Registry
                          </span>
                          <p className="font-display-serif text-[24px] text-on-surface mt-1">
                            Direct Verification Framework
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenTools('verify')}
                          className="w-10 h-10 rounded-full bg-surface-container-highest hover:bg-secondary hover:text-on-secondary flex items-center justify-center text-primary transition-colors cursor-pointer"
                          title="Open Verification Portal"
                        >
                          <span className="material-symbols-outlined text-[20px]">qr_code_2</span>
                        </button>
                      </div>
                      <p className="text-[15px] text-on-surface-variant mb-4 leading-relaxed">
                        Every certificate includes a tamper-proof cryptographic token, doctor&apos;s
                        jurisdiction license identification, and live QR code verifiable by
                        European employers and academic registrars.
                      </p>
                      <div className="grid grid-cols-3 gap-3 pt-3">
                        <div className="bg-surface-container-lowest p-3 rounded-xl shadow-xs">
                          <span className="text-[11px] font-semibold text-on-surface-variant block">
                            Format
                          </span>
                          <span className="text-sm font-semibold text-on-surface">
                            Encrypted PDF
                          </span>
                        </div>
                        <div className="bg-surface-container-lowest p-3 rounded-xl shadow-xs">
                          <span className="text-[11px] font-semibold text-on-surface-variant block">
                            Standard Fee
                          </span>
                          <span className="text-sm font-semibold text-secondary tabular-nums">
                            €34.99 EUR
                          </span>
                        </div>
                        <div className="bg-surface-container-lowest p-3 rounded-xl shadow-xs">
                          <span className="text-[11px] font-semibold text-on-surface-variant block">
                            Compliance
                          </span>
                          <span className="text-sm font-semibold text-on-surface">GDPR Art. 9</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right side clinical credential snapshot */}
                  <div className="lg:w-80 flex flex-col justify-between bg-surface-container-high/60 p-6 rounded-2xl">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[20px]">
                            stethoscope
                          </span>
                        </div>
                        <div>
                          <span className="text-base font-semibold text-on-surface block">
                            Practitioner Review
                          </span>
                          <span className="text-[11px] font-semibold text-on-surface-variant">
                            Independent GMC &amp; EU MDs
                          </span>
                        </div>
                      </div>
                      <p className="text-[13px] text-on-surface-variant leading-relaxed">
                        Asynchronous evaluation assesses medical history, clinical indicators, and
                        requested leave duration. Certificates are signed only when clinically
                        indicated.
                      </p>
                    </div>
                    <div className="mt-6 pt-4 space-y-2 text-[13px]">
                      <div className="flex items-center justify-between">
                        <span className="text-on-surface-variant font-medium">
                          Data Storage Window:
                        </span>
                        <span className="font-semibold text-secondary">15 Days (Auto-Purge)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-on-surface-variant font-medium">Jurisdictions:</span>
                        <span className="font-semibold text-on-surface tabular-nums">
                          42 Countries
                        </span>
                      </div>
                      <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden mt-3">
                        <div className="bg-secondary h-full w-full rounded-full"></div>
                      </div>
                      <span className="text-[11px] font-semibold text-on-surface-variant block text-right">
                        Encrypted End-to-End
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Section 3: 19 Free Clinical & Verification Tools Showcase */}
          <section className="max-w-6xl mx-auto px-6 lg:px-12 py-16 w-full" id="clinical-tools">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-secondary text-[11px] font-bold mb-3">
                  <span className="material-symbols-outlined text-[15px]">construction</span>
                  <span>Public Health Informatics</span>
                </div>
                <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface">
                  19 Free Clinical &amp; Verification Tools
                </h2>
                <p className="text-[15px] text-on-surface-variant mt-2 max-w-xl">
                  Complimentary calculators, legislative policy checkers, and verification portals
                  designed for European workers, students, and employers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenTools('directory')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>View All 19 Clinical Tools</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {EU_CORE_TOOLS.map((tool, index) => {
                const iconBg =
                  index === 0
                    ? 'bg-secondary-fixed text-secondary'
                    : index === 1
                      ? 'bg-secondary-container text-on-secondary-container'
                      : index === 2
                        ? 'bg-tertiary-fixed text-primary'
                        : 'bg-surface-container-high text-primary';

                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => onOpenTools(tool.interactiveTab || 'directory')}
                    className="text-left group bg-surface-container-lowest p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-105 transition-transform ${iconBg}`}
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
                      <span className="text-[11px] text-secondary font-bold">{tool.badge}</span>
                      <span className="material-symbols-outlined text-secondary text-[20px] group-hover:translate-x-1 transition-transform">
                        east
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section 4: GetMedicalCertificate Core Service Suite */}
          <section className="max-w-6xl mx-auto px-6 lg:px-12 py-12 w-full" id="eu-certificates">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[11px] text-secondary uppercase tracking-widest block mb-2 font-bold">
                Standardized Clinical Tiers
              </span>
              <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface">
                Documented Medical Assessments
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-2">
                Transparent fixed pricing with independent review by registered doctors across the
                UK and the European Union.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {EU_CERTIFICATES.map((service) => (
                <div
                  key={service.id}
                  className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-surface-container text-secondary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[22px]">
                          {service.icon}
                        </span>
                      </div>
                      <span className="text-lg font-bold text-secondary tabular-nums">
                        {service.price}
                        {service.altPrice && (
                          <span className="text-on-surface-variant text-xs font-normal">
                            {' '}
                            {service.altPrice}
                          </span>
                        )}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-on-surface mb-1">{service.title}</h3>
                    <p className="text-[11px] text-on-surface-variant mb-4 font-normal">
                      {service.subtitle}
                    </p>
                    <p className="text-[13px] text-on-surface-variant leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <div className="space-y-2 mb-6">
                      {service.bullets.map((bullet, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-[13px] text-on-surface"
                        >
                          <span className="material-symbols-outlined text-[16px] text-secondary">
                            check_circle
                          </span>
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenIntake(undefined, service.title)}
                    className="w-full text-center py-2.5 rounded-xl bg-surface-container-high hover:bg-secondary hover:text-on-secondary text-secondary text-xs font-semibold transition-all cursor-pointer"
                  >
                    {service.ctaLabel}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Clear 3-Step Process */}
          <section className="max-w-6xl mx-auto px-6 lg:px-12 py-16 w-full" id="eu-how-it-works">
            <div className="bg-surface-container-low rounded-3xl p-8 lg:p-12">
              <div className="text-center max-w-xl mx-auto mb-12">
                <span className="text-[11px] text-secondary uppercase tracking-widest block mb-2 font-bold">
                  Standard Operating Procedure
                </span>
                <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface">
                  How Your Consultation Works
                </h2>
                <p className="text-[15px] text-on-surface-variant mt-2">
                  A seamless asynchronous intake flow compliant with EU cross-border standards.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                <div className="bg-surface-container-lowest p-8 rounded-2xl relative flex flex-col items-start shadow-xs">
                  <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-bold mb-6 tabular-nums">
                    1
                  </div>
                  <h3 className="text-lg font-semibold text-on-surface mb-2">
                    Complete Clinical Questionnaire
                  </h3>
                  <p className="text-[15px] text-on-surface-variant leading-relaxed">
                    Submit your non-emergency health symptoms, requested absence period, and
                    workplace details via our encrypted intake form in 3 minutes.
                  </p>
                  <span className="mt-6 text-[11px] text-secondary font-semibold">
                    Self-assessment intake
                  </span>
                </div>

                <div className="bg-surface-container-lowest p-8 rounded-2xl relative flex flex-col items-start shadow-xs">
                  <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold mb-6 tabular-nums">
                    2
                  </div>
                  <h3 className="text-lg font-semibold text-on-surface mb-2">
                    Registered Doctor Evaluation
                  </h3>
                  <p className="text-[15px] text-on-surface-variant leading-relaxed">
                    An independent, licensed European doctor reviews your questionnaire against
                    standardized clinical diagnostic frameworks.
                  </p>
                  <span className="mt-6 text-[11px] text-secondary font-semibold">
                    Average review: 30 mins
                  </span>
                </div>

                <div className="bg-surface-container-lowest p-8 rounded-2xl relative flex flex-col items-start shadow-xs">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-6 tabular-nums">
                    3
                  </div>
                  <h3 className="text-lg font-semibold text-on-surface mb-2">
                    Encrypted PDF Delivery
                  </h3>
                  <p className="text-[15px] text-on-surface-variant leading-relaxed">
                    If approved, your official verifiable medical certificate is emailed with a
                    secure cryptographic validation QR code for direct employer verification.
                  </p>
                  <span className="mt-6 text-[11px] text-secondary font-semibold">
                    Immediate digital dispatch
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Section 6: 42 European Country Directory with Live Filter Bar */}
          <section className="max-w-6xl mx-auto px-6 lg:px-12 py-12 w-full" id="eu-countries">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-6">
              <div>
                <span className="text-[11px] text-secondary uppercase tracking-widest block mb-2 font-bold">
                  Jurisdictional Coverage
                </span>
                <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface">
                  42 European &amp; UK Sovereign Territories
                </h2>
                <p className="text-[15px] text-on-surface-variant mt-2 max-w-xl">
                  Compliant under EU Directive 2011/24/EU (Cross-Border Healthcare) and local
                  national sickness certification protocols.
                </p>
              </div>

              <div className="relative w-full sm:w-80">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  search
                </span>
                <input
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Filter country (e.g., Germany, Spain)..."
                  aria-label="Filter European territory"
                  type="text"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/70 text-[13px] focus:outline-none shadow-sm focus:shadow-md transition-all"
                />
              </div>
            </div>

            {displayedTerritories.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {displayedTerritories.map((territory) => (
                  <button
                    key={territory.id}
                    type="button"
                    onClick={() => onOpenIntake(territory.name)}
                    className="text-left bg-surface-container-lowest p-5 rounded-2xl shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2 gap-2">
                        <span className="text-base font-semibold text-on-surface group-hover:text-secondary transition-colors">
                          {territory.name}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-surface-container text-secondary whitespace-nowrap shrink-0">
                          {territory.localTerm}
                        </span>
                      </div>
                      <p className="text-[13px] text-on-surface-variant leading-relaxed">
                        {territory.description}
                      </p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-surface-container flex items-center justify-between text-[11px] font-semibold text-on-surface-variant">
                      <span>Self-cert: {territory.selfCertLimit}</span>
                      <span className="text-secondary">Apply &rarr;</span>
                    </div>
                  </button>
                ))}

                {!query && (
                  <button
                    type="button"
                    onClick={() => setShowAllTerritories((prev) => !prev)}
                    className="bg-surface-container hover:bg-surface-container-high p-5 rounded-2xl flex flex-col justify-center items-center text-center shadow-xs transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-secondary text-[28px] mb-1">
                      {showAllTerritories ? 'expand_less' : 'public'}
                    </span>
                    <span className="text-base font-semibold text-on-surface">
                      {showAllTerritories
                        ? 'Collapse to Top 11 Territories'
                        : '+31 More European Territories'}
                    </span>
                    <p className="text-[13px] text-on-surface-variant mt-1">
                      {showAllTerritories
                        ? 'Showing all 42 sovereign jurisdictions'
                        : 'Click to expand Portugal, Poland, Norway, Greece, Czechia & more.'}
                    </p>
                  </button>
                )}
              </div>
            ) : (
              <div className="py-10 text-center text-sm text-on-surface-variant bg-surface-container-low rounded-2xl">
                No European territory matched &ldquo;{countrySearch}&rdquo;. Clear search to view all
                42 supported jurisdictions.
              </div>
            )}
          </section>

          {/* Section 7: Health Articles & Guides Hub */}
          <section className="max-w-6xl mx-auto px-6 lg:px-12 py-16 w-full" id="eu-articles">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-secondary text-[11px] font-bold mb-3">
                  <span className="material-symbols-outlined text-[15px]">menu_book</span>
                  <span>European Medical Jurisprudence Library</span>
                </div>
                <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface">
                  Health &amp; Legal Guides
                </h2>
                <p className="text-[15px] text-on-surface-variant mt-2 max-w-xl">
                  Evidence-based articles written by European clinicians clarifying cross-border
                  healthcare rights, statutory leave, and airline travel clearance.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenArticles()}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Explore 133 European Health Articles</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EU_ARTICLES.slice(0, 3).map((article, idx) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => onOpenArticles(article.id)}
                  className="text-left bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col cursor-pointer group"
                >
                  <div className="p-6 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-center gap-2 text-on-surface-variant text-[13px] mb-3">
                        <span className="px-2 py-0.5 rounded-md bg-surface-container text-[11px] font-bold text-secondary">
                          {article.category}
                        </span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-on-surface mb-3 leading-snug group-hover:text-secondary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-[13px] text-on-surface-variant leading-relaxed mb-6">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-surface-container">
                      <span className="text-[11px] text-secondary font-bold">
                        {idx === 0
                          ? 'Read Directive Analysis'
                          : idx === 1
                            ? 'Read Clinical Brief'
                            : 'Read Travel Rules'}
                      </span>
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        north_east
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Section 8: Transparent FAQ Accordion */}
          <section className="max-w-4xl mx-auto px-6 lg:px-12 py-16 w-full" id="eu-faqs">
            <div className="text-center mb-12">
              <span className="text-[11px] text-secondary uppercase tracking-widest block mb-2 font-bold">
                Compliance &amp; Operations
              </span>
              <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface">
                Frequently Asked Questions
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-2">
                Transparent answers regarding pricing, employer acceptance, data protection, and
                clinical scope.
              </p>
            </div>

            <div className="space-y-4">
              {EU_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-surface-container-lowest rounded-2xl shadow-xs overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full text-left p-6 flex items-center justify-between gap-4 text-base font-semibold text-on-surface cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <span
                        className={`material-symbols-outlined text-secondary transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        expand_more
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-on-surface-variant text-[15px] leading-relaxed border-t border-surface-container pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 9: High-Contrast Emergency Notice */}
          <section className="max-w-6xl mx-auto px-6 lg:px-12 py-12 w-full">
            <div className="p-8 rounded-3xl bg-error-container text-on-error-container shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-12 h-12 rounded-2xl bg-error text-on-error flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[28px]">emergency</span>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-bold mb-2 text-error">
                  Acute Medical Emergency Notice
                </h3>
                <p className="text-[15px] leading-relaxed text-on-error-container">
                  GetMedicalCertificate is strictly for non-urgent clinical documentation and
                  administrative health certificates. If you or someone you are assisting is
                  experiencing severe shortness of breath, sudden acute chest pain, signs of stroke,
                  major trauma, or uncontrolled bleeding, do not use this service.
                  <span className="font-bold underline block mt-2">
                    Dial 112 across all European Union member states or 999 in the United Kingdom
                    immediately.
                  </span>
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface-container-low text-on-surface pt-16 pb-12 shadow-[0_-1px_12px_rgba(9,82,208,0.03)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-secondary text-on-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">health_and_safety</span>
                </div>
                <span className="text-xl font-bold text-secondary">GetMedicalCertificate</span>
              </div>
              <p className="text-[15px] text-on-surface-variant max-w-sm">
                Accredited European cross-border doctor consultations and verifiable medical
                certificates under EU Directive 2011/24/EU and UK GMC-compliant frameworks.
              </p>
              <div className="pt-2 text-on-surface-variant text-[13px] space-y-1">
                <p>
                  <strong className="text-on-surface font-semibold">Registered Entity:</strong>{' '}
                  HealthVenture OÜ
                </p>
                <p>
                  <strong className="text-on-surface font-semibold">Registered Address:</strong>{' '}
                  Harju maakond, Tallinn, Estonia
                </p>
                <p>
                  <strong className="text-on-surface font-semibold">Coverage:</strong> 42 European
                  &amp; UK Jurisdictions
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-base font-semibold text-on-surface mb-4">
                Free Clinical Tools (19)
              </h4>
              <ul className="space-y-2.5 text-[14px] text-on-surface-variant">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenTools('ssp')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Sick Pay Calculator (UK &amp; EU)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenTools('rules')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Sick Leave Rules by Country
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenTools('fit-to-fly')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Fit-to-Fly Airline Checker
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenTools('verify')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    UK Fit Note Validator
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenTools('verify')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Doctor QR Registry Lookup
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-semibold text-on-surface mb-4">European Coverage</h4>
              <ul className="grid grid-cols-2 gap-x-2 gap-y-2 text-on-surface-variant text-[13px]">
                {EU_TERRITORIES.slice(0, 9).map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => onOpenIntake(t.name)}
                      className="hover:text-on-surface transition-colors cursor-pointer text-left"
                    >
                      {t.name}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAllTerritories(true);
                      scrollToSection('eu-countries');
                    }}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left font-semibold text-secondary"
                  >
                    + 33 More EU
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-semibold text-on-surface mb-4">Knowledge &amp; Legal</h4>
              <ul className="space-y-2.5 text-[14px] text-on-surface-variant">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenArticles()}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Health Articles (133)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('eu-directive')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    EU Directive 2011/24 Compliance
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy-eu')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    GDPR 15-Day Auto-Deletion
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('refund-eu')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Refund Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms-eu')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Terms of Service (Estonian Law)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface-container text-on-surface-variant text-[13px] mb-8 flex items-start gap-3">
            <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
              shield
            </span>
            <p>
              <strong className="text-on-surface font-semibold">
                Emergency Clinical Disclaimer:
              </strong>{' '}
              GetMedicalCertificate is not an acute emergency healthcare provider. For acute, sudden
              onset, or life-threatening symptoms (such as acute chest pain, suspected stroke,
              severe hemorrhaging, or shortness of breath), immediately call 112 (EU) or 999 (UK).
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-on-surface-variant text-[13px]">
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenLegal('terms-eu')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                Terms under Estonian Law
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy-eu')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                GDPR 15-Day Privacy Guarantee
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('refund-eu')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                Fee Schedule &amp; Refunds
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('verification-protocol')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                Regulatory Seal
              </button>
            </div>
            <p>© 2025 HealthVenture OÜ. All European clinical rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
