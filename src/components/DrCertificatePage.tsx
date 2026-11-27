import React, { useState } from 'react';
import { SEA_CERTIFICATES, SEA_COUNTRIES, SEA_FAQS, SEA_GUIDES } from '../data/seaData';
import { BrandRoute, LegalDocKey } from '../types';

interface DrCertificatePageProps {
  onNavigate: (route: BrandRoute) => void;
  onOpenIntake: (country?: string, certType?: string) => void;
  onOpenGuides: (mode: 'guides' | 'conditions', guideId?: string) => void;
  onOpenVerify: () => void;
  onOpenLegal: (docKey: LegalDocKey) => void;
}

export const DrCertificatePage: React.FC<DrCertificatePageProps> = ({
  onNavigate,
  onOpenIntake,
  onOpenGuides,
  onOpenVerify,
  onOpenLegal,
}) => {
  const [countrySearch, setCountrySearch] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredCountries = SEA_COUNTRIES.filter((c) => {
    const q = countrySearch.toLowerCase().trim();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.currencyLabel.toLowerCase().includes(q) ||
      c.price.toLowerCase().includes(q) ||
      c.complianceBadge.toLowerCase().includes(q) ||
      c.keywords.toLowerCase().includes(q)
    );
  });

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-surface-container-lowest/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,49,126,0.06)]">
        <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-[0_2px_8px_rgba(0,49,126,0.25)] shrink-0">
                <span className="material-symbols-outlined text-[20px]">verified</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[18px] font-bold text-primary tracking-tight leading-none whitespace-nowrap">
                  DrCertificate
                </span>
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                  SEA Telehealth
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('hub')}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer"
              title="Return to HealthVentures Hub"
            >
              <span className="material-symbols-outlined text-[14px]">swap_horiz</span>
              <span>Southeast Asia · 10 Nations</span>
            </button>
          </div>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              type="button"
              onClick={() => scrollToSection('sea-services')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('directory')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Countries
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('sea-how-it-works')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => onOpenGuides('guides')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Guides Hub
            </button>
            <button
              type="button"
              onClick={() => onOpenGuides('conditions')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Conditions
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('sea-faqs')}
              className="text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              FAQs
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('get-medical-certificate')}
              className="hidden md:inline-flex items-center gap-1 text-xs font-semibold text-on-surface-variant hover:text-primary px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              title="Switch to Europe & UK"
            >
              <span>EU/UK</span>
              <span className="material-symbols-outlined text-[15px]">open_in_new</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenIntake()}
              className="hidden sm:inline-flex items-center justify-center text-sm font-semibold bg-primary text-on-primary px-5 py-2.5 rounded-full shadow-[0_4px_14px_rgba(30,72,157,0.25)] hover:bg-primary-container transition-all whitespace-nowrap cursor-pointer"
            >
              Apply for Certificate
            </button>
            <button
              type="button"
              onClick={onOpenVerify}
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
                className="text-xs font-bold text-primary px-3 py-1.5 rounded-full bg-surface-container"
              >
                &larr; HealthVentures Hub
              </button>
              <button
                type="button"
                onClick={() => onNavigate('get-medical-certificate')}
                className="text-xs font-bold text-secondary px-3 py-1.5 rounded-full bg-surface-container"
              >
                Switch to Europe &amp; UK
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
              <button
                type="button"
                onClick={() => scrollToSection('sea-services')}
                className="text-left py-2 text-on-surface-variant"
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('directory')}
                className="text-left py-2 text-on-surface-variant"
              >
                10 Countries
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('sea-how-it-works')}
                className="text-left py-2 text-on-surface-variant"
              >
                How It Works
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenGuides('guides');
                }}
                className="text-left py-2 text-on-surface-variant"
              >
                Guides Hub
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenGuides('conditions');
                }}
                className="text-left py-2 text-on-surface-variant"
              >
                Conditions
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('sea-faqs')}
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
              className="w-full py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold"
            >
              Apply for Certificate
            </button>
          </div>
        )}
      </header>

      <main className="w-full pt-20 bg-surface flex-1">
        <div className="flex flex-col w-full relative overflow-hidden bg-surface">
          {/* Ambient Glow Canvas Layer */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[780px] h-[480px] bg-primary-container/10 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="absolute top-[42rem] right-[-10%] w-[520px] h-[520px] bg-secondary/5 rounded-full blur-[160px] pointer-events-none"></div>
          <div className="absolute top-[110rem] left-[-8%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[180px] pointer-events-none"></div>

          {/* 1. Editorial Hero & Floating Glass Centerpiece */}
          <section className="relative z-10 w-full pt-10 pb-20 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high/70 backdrop-blur-md shadow-sm mb-6">
              <span className="material-symbols-outlined text-secondary text-[16px]">
                verified_user
              </span>
              <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider">
                Official Southeast Asia Telehealth Assessment
              </span>
              <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
              <span className="text-[11px] text-on-surface-variant font-medium">
                10 ASEAN Jurisdictions
              </span>
            </div>

            <h1 className="font-display-serif text-[40px] sm:text-[56px] text-on-surface max-w-4xl tracking-tight leading-[1.08] mb-6 [text-wrap:balance]">
              Medical Certificates,{' '}
              <span className="italic text-primary font-normal">Reviewed by a Doctor.</span>
            </h1>

            <p className="text-[17px] sm:text-[18px] text-on-surface-variant max-w-2xl leading-relaxed mb-10">
              Apply online for certified clinical documentation conforming to regional ASEAN labor
              regulations and Singapore MOM protocols. Evaluated by licensed independent
              practitioners, issued directly to your inbox.
            </p>

            {/* CTAs & Micro-Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mb-8">
              <button
                type="button"
                onClick={() => onOpenIntake()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-on-primary text-sm font-semibold shadow-[0_8px_20px_rgba(0,49,126,0.22)] hover:bg-primary-container transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                <span>Apply via Online Form</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('directory')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-surface-container-lowest text-on-surface text-sm font-semibold shadow-sm hover:bg-surface-container transition-all whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">explore</span>
                <span>Explore 10 SEA Nations</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-on-surface-variant text-[13px] font-medium mb-16">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-secondary text-[16px]">
                  check_circle
                </span>
                <span>Honest clinical evaluation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-secondary text-[16px]">
                  payments
                </span>
                <span>Local currency settlement</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-secondary text-[16px]">
                  schedule
                </span>
                <span>Licensed doctor triage</span>
              </div>
            </div>

            {/* Editorial Centerpiece Card */}
            <div className="w-full max-w-5xl rounded-3xl bg-surface-container-lowest/90 backdrop-blur-2xl p-6 lg:p-10 shadow-[0_20px_50px_-10px_rgba(0,49,126,0.08)] relative">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-8 mb-8 border-b border-surface-container-high gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[26px]">clinical_notes</span>
                  </div>
                  <div className="text-left">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Accreditation Protocol
                    </span>
                    <h2 className="text-xl font-bold text-on-surface">
                      Outpatient Telehealth Document Verification
                    </h2>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-surface-container px-3.5 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                  <span className="text-[11px] text-on-surface font-semibold">
                    Triage Desk Active (IST Coverage)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="p-5 rounded-2xl bg-surface-container-low/70 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] uppercase text-on-surface-variant font-bold tracking-wider">
                      Standard Delivery
                    </span>
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      mark_email_read
                    </span>
                  </div>
                  <div>
                    <div className="font-display-serif text-[32px] leading-tight text-on-surface tabular-nums">
                      ~30 Mins
                    </div>
                    <p className="text-[13px] text-on-surface-variant mt-1">
                      Average doctor assessment turnaround during shift hours
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-surface-container-low/70 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] uppercase text-on-surface-variant font-bold tracking-wider">
                      Compliance Scope
                    </span>
                    <span className="material-symbols-outlined text-secondary text-[20px]">
                      policy
                    </span>
                  </div>
                  <div>
                    <div className="font-display-serif text-[32px] leading-tight text-on-surface tabular-nums">
                      10 Nations
                    </div>
                    <p className="text-[13px] text-on-surface-variant mt-1">
                      ASEAN labor frameworks, MOM Singapore adherence
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-surface-container-low/70 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] uppercase text-on-surface-variant font-bold tracking-wider">
                      Authenticity
                    </span>
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      qr_code_scanner
                    </span>
                  </div>
                  <div>
                    <div className="font-display-serif text-[32px] leading-tight text-on-surface">
                      Cryptographic QR
                    </div>
                    <p className="text-[13px] text-on-surface-variant mt-1">
                      Direct employer and airline validation registry
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-surface-container-high flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-on-surface-variant text-[13px]">
                  <span className="material-symbols-outlined text-[18px] text-secondary">
                    travel_explore
                  </span>
                  <span>
                    Fast lookup: select your jurisdiction to review compliance notes and fixed fees
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection('directory')}
                  className="text-primary text-xs font-bold flex items-center gap-1 hover:underline whitespace-nowrap cursor-pointer"
                >
                  <span>Jump to Regional Directory</span>
                  <span className="material-symbols-outlined text-[16px]">south</span>
                </button>
              </div>
            </div>
          </section>

          {/* 2. Southeast Asia Country & Local Currency Directory (10 Countries) */}
          <section className="relative z-10 w-full py-20 px-6 lg:px-12 max-w-7xl mx-auto" id="directory">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-primary text-[11px] font-bold uppercase tracking-wider mb-3">
                  <span>Regional Availability</span>
                </div>
                <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface tracking-tight">
                  10 Southeast Asian Jurisdictions
                </h2>
                <p className="text-[15px] text-on-surface-variant max-w-xl mt-2">
                  Transparent, fixed local pricing with documentation formatted for respective
                  national health &amp; labor frameworks.
                </p>
              </div>

              <div className="w-full md:w-72">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">
                    search
                  </span>
                  <input
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    placeholder="Search country or currency..."
                    aria-label="Search Southeast Asian country or currency"
                    type="text"
                    className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest text-on-surface rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-primary shadow-sm placeholder:text-outline"
                  />
                </div>
              </div>
            </div>

            {filteredCountries.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCountries.map((country) =>
                  country.fullSpan && !countrySearch.trim() ? (
                    <div
                      key={country.id}
                      className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex flex-col justify-between group md:col-span-2 lg:col-span-3"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="max-w-2xl">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <span className="text-2xl">{country.flag}</span>
                            <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                              {country.name}
                            </h3>
                            <span className="text-[11px] bg-surface-container px-2.5 py-0.5 rounded-full text-secondary font-semibold">
                              {country.currencyLabel}
                            </span>
                          </div>
                          <p className="text-[13px] text-on-surface-variant leading-relaxed">
                            {country.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-6 shrink-0">
                          <div className="text-left md:text-right">
                            <span className="text-[11px] text-on-surface-variant block uppercase font-bold">
                              {country.complianceBadge}
                            </span>
                            <span className="font-display-serif text-[24px] text-primary font-bold tabular-nums">
                              {country.price}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenIntake(country.name)}
                            className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-all whitespace-nowrap cursor-pointer"
                          >
                            {country.applyLabel}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={country.id}
                      className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{country.flag}</span>
                            <div>
                              <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                                {country.name}
                              </h3>
                              <span className="text-[11px] font-semibold text-on-surface-variant">
                                {country.currencyLabel}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-xl text-primary font-bold tabular-nums">
                              {country.price}
                            </span>
                          </div>
                        </div>
                        <p className="text-[13px] text-on-surface-variant leading-relaxed">
                          {country.description}
                        </p>
                      </div>
                      <div className="pt-5 mt-5 border-t border-surface-container flex items-center justify-between text-on-surface-variant gap-2">
                        <span className="text-[11px] font-bold bg-surface-container px-2.5 py-1 rounded-md truncate">
                          {country.complianceBadge}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenIntake(country.name)}
                          className="text-xs text-primary font-semibold hover:underline inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{country.applyLabel}</span>
                          <span className="material-symbols-outlined text-[16px]">
                            chevron_right
                          </span>
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            ) : (
              <div className="py-12 text-center text-on-surface-variant text-[15px]">
                No specific jurisdiction matched your search. We support all 10 ASEAN economies
                listed above.
              </div>
            )}
          </section>

          {/* 3. Four Core Certificate Portfolios */}
          <section className="relative z-10 w-full py-20 bg-surface-container-low px-6 lg:px-12" id="sea-services">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-primary text-[11px] font-bold uppercase tracking-wider mb-3">
                  <span>Clinical Portfolio</span>
                </div>
                <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface tracking-tight">
                  Four Authorized Certificate Categories
                </h2>
                <p className="text-[15px] text-on-surface-variant mt-3">
                  Every document is clinically assessed individually against verified medical
                  criteria. No algorithmic generation; each intake is doctor-reviewed.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {SEA_CERTIFICATES.map((cert) => {
                  const iconWrapper =
                    cert.accentColor === 'secondary'
                      ? 'bg-secondary/10 text-secondary'
                      : cert.accentColor === 'tertiary'
                        ? 'bg-tertiary-container/10 text-tertiary-container'
                        : 'bg-primary/10 text-primary';
                  const checkColor =
                    cert.accentColor === 'primary' ? 'text-primary' : 'text-secondary';

                  return (
                    <div
                      key={cert.id}
                      className="p-8 rounded-3xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                    >
                      <div>
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${iconWrapper}`}
                        >
                          <span className="material-symbols-outlined text-[24px]">{cert.icon}</span>
                        </div>
                        <h3 className="text-xl font-bold text-on-surface mb-3">{cert.title}</h3>
                        <p className="text-[15px] text-on-surface-variant leading-relaxed mb-6">
                          {cert.description}
                        </p>
                        <ul className="space-y-2.5 mb-8">
                          {cert.bullets.map((b, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-[13px] font-medium text-on-surface"
                            >
                              <span
                                className={`material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${checkColor}`}
                              >
                                check_small
                              </span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-6 border-t border-surface-container flex items-center justify-between gap-4">
                        <span className="text-[11px] text-on-surface-variant uppercase font-bold tracking-wider">
                          {cert.categoryLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenIntake(undefined, cert.title)}
                          className="text-primary text-sm font-bold hover:underline flex items-center gap-1 whitespace-nowrap cursor-pointer"
                        >
                          <span>{cert.ctaLabel}</span>
                          <span className="material-symbols-outlined text-[18px]">
                            arrow_forward
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 4. Three-Step Application Protocol */}
          <section className="relative z-10 w-full py-20 px-6 lg:px-12 max-w-7xl mx-auto" id="sea-how-it-works">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-primary text-[11px] font-bold uppercase tracking-wider mb-3">
                <span>Transparent Workflow</span>
              </div>
              <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface tracking-tight">
                How Your Document Is Issued
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-2">
                Clinical compliance without queues. A 3-step structured telemedicine intake.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              <div className="p-8 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-all">
                <div className="mb-8">
                  <div className="w-10 h-10 rounded-xl bg-surface-container text-primary font-bold flex items-center justify-center text-lg mb-6 tabular-nums">
                    01
                  </div>
                  <h3 className="text-xl font-bold text-on-surface mb-3">
                    Submit Online Questionnaire
                  </h3>
                  <p className="text-[15px] text-on-surface-variant leading-relaxed">
                    Fill our secure intake powered by Zoho Creator. Provide your non-emergency
                    symptoms, desired absence dates, government ID reference, and regional
                    jurisdiction.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low text-on-surface-variant text-[13px] font-medium flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[18px]">lock</span>
                  <span>256-bit encrypted intake portal</span>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-all">
                <div className="mb-8">
                  <div className="w-10 h-10 rounded-xl bg-surface-container text-primary font-bold flex items-center justify-center text-lg mb-6 tabular-nums">
                    02
                  </div>
                  <h3 className="text-xl font-bold text-on-surface mb-3">
                    Independent Doctor Review
                  </h3>
                  <p className="text-[15px] text-on-surface-variant leading-relaxed">
                    A registered independent medical doctor assesses your health declaration against
                    clinical guidelines. If details require clarification, they will reach out via
                    WhatsApp or email.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low text-on-surface-variant text-[13px] font-medium flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    verified
                  </span>
                  <span>Licensed physician validation</span>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-all">
                <div className="mb-8">
                  <div className="w-10 h-10 rounded-xl bg-surface-container text-primary font-bold flex items-center justify-center text-lg mb-6 tabular-nums">
                    03
                  </div>
                  <h3 className="text-xl font-bold text-on-surface mb-3">
                    PDF Dispatched to Email
                  </h3>
                  <p className="text-[15px] text-on-surface-variant leading-relaxed">
                    Upon medical approval, your cryptographic certified digital PDF with
                    tamper-proof QR code and practitioner registration credentials arrives in your
                    inbox in ~30 minutes.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low text-on-surface-variant text-[13px] font-medium flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-600 text-[18px]">
                    check_circle
                  </span>
                  <span>Employer verifiable via live portal</span>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 rounded-3xl bg-surface-container flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[26px]">edit_note</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-on-surface">
                    Ready to start your consultation request?
                  </h4>
                  <p className="text-[13px] text-on-surface-variant">
                    Takes less than 4 minutes to fill. Direct intake connection with automated case
                    tracking.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenIntake()}
                className="px-8 py-3.5 rounded-full bg-primary text-on-primary text-sm font-semibold whitespace-nowrap hover:bg-primary-container transition-all shadow-md cursor-pointer"
              >
                Start Medical Intake
              </button>
            </div>
          </section>

          {/* 5. Editorial Knowledge Base: Guides & Conditions */}
          <section className="relative z-10 w-full py-20 bg-surface-container-low px-6 lg:px-12" id="sea-guides">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-primary text-[11px] font-bold uppercase tracking-wider mb-3">
                    <span>Clinical Knowledge Base</span>
                  </div>
                  <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface tracking-tight">
                    Regional Guides &amp; Compliance Hub
                  </h2>
                  <p className="text-[15px] text-on-surface-variant max-w-xl mt-2">
                    Curated clinical references, labor guidelines, and policy breakdowns across the
                    ASEAN healthcare and corporate framework.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {SEA_GUIDES.slice(0, 4).map((guide) => (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => onOpenGuides('guides', guide.id)}
                    className="text-left p-6 rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-secondary"></span>
                        <span className="text-[11px] text-secondary font-bold uppercase tracking-wider">
                          {guide.category}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-on-surface mb-2 leading-snug group-hover:text-primary transition-colors">
                        {guide.title}
                      </h3>
                      <p className="text-[13px] text-on-surface-variant line-clamp-3 mb-4">
                        {guide.excerpt}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-surface-container flex items-center justify-between text-on-surface-variant text-[13px]">
                      <span>{guide.readTime}</span>
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        arrow_forward
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-surface-container flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-[24px]">hub</span>
                  <span className="text-base font-semibold text-on-surface">
                    Explore the complete 93 clinical conditions and country directories
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenGuides('conditions')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-container-lowest text-primary text-xs font-bold shadow-sm hover:bg-primary hover:text-on-primary transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>Browse All 93 Sanity Guides</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </section>

          {/* 6. Transparent Operating Policies & FAQ Accordion */}
          <section className="relative z-10 w-full py-20 px-6 lg:px-12 max-w-4xl mx-auto" id="sea-faqs">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-primary text-[11px] font-bold uppercase tracking-wider mb-3">
                <span>Honest Governance</span>
              </div>
              <h2 className="font-display-serif text-[36px] sm:text-[40px] leading-tight text-on-surface tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-2">
                Unambiguous service policies, review hours, and refund criteria.
              </p>
            </div>

            <div className="space-y-4">
              {SEA_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="text-lg font-semibold text-on-surface">{faq.question}</span>
                      <span
                        className={`material-symbols-outlined text-outline transition-transform duration-200 ${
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

          {/* 7. High-Contrast Emergency Care Warning Banner */}
          <section className="relative z-10 w-full py-12 px-6 lg:px-12 max-w-7xl mx-auto">
            <div className="p-8 rounded-3xl bg-error-container text-on-error-container shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-error text-on-error flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[26px]">emergency</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-on-error-container mb-1">
                    Emergency Care Notice · Outpatient Triage Only
                  </h3>
                  <p className="text-[15px] max-w-2xl leading-relaxed">
                    DrCertificate does NOT handle emergency medical situations. If you are
                    experiencing acute chest pain, respiratory distress, profuse bleeding, or sudden
                    paralysis, immediately contact your local ASEAN emergency service:
                  </p>
                  <div className="flex flex-wrap gap-3 mt-3 text-sm font-bold tabular-nums">
                    <span className="bg-surface-container-lowest/85 px-3 py-1 rounded-lg">
                      Singapore: 995
                    </span>
                    <span className="bg-surface-container-lowest/85 px-3 py-1 rounded-lg">
                      Philippines: 911
                    </span>
                    <span className="bg-surface-container-lowest/85 px-3 py-1 rounded-lg">
                      Malaysia: 999
                    </span>
                    <span className="bg-surface-container-lowest/85 px-3 py-1 rounded-lg">
                      Indonesia: 112 / 118
                    </span>
                    <span className="bg-surface-container-lowest/85 px-3 py-1 rounded-lg">
                      Thailand: 1669
                    </span>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-auto text-right shrink-0">
                <span className="text-[11px] uppercase tracking-wider block text-on-error-container/80 font-bold mb-1">
                  Non-Emergency Outpatient
                </span>
                <span className="text-error text-lg font-bold block">Ambulatory Care Only</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface-container-low text-on-surface pt-16 pb-12 shadow-[0_-1px_12px_rgba(0,49,126,0.03)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                </div>
                <span className="text-xl font-bold text-primary">DrCertificate</span>
              </div>
              <p className="text-[15px] text-on-surface-variant max-w-sm">
                Authoritative digital medical documentation and certified consultations across 10
                Southeast Asian jurisdictions. Verifiable practitioner-backed clinical
                accreditation.
              </p>
              <div className="pt-2 text-on-surface-variant text-[13px] space-y-1">
                <p>
                  <strong className="text-on-surface font-semibold">Operations:</strong> Makati
                  City, Metro Manila, Philippines
                </p>
                <p>
                  <strong className="text-on-surface font-semibold">Global Entity:</strong> Tallinn,
                  Harju maakond, Estonia
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-base font-semibold text-on-surface mb-4">Certificate Types</h4>
              <ul className="space-y-2.5 text-[14px] text-on-surface-variant">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenIntake(undefined, 'Sick Leave Certificate (Medical Slip)')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Sick Leave Certificate
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenIntake(undefined, 'Medical Fitness (Fit to Work)')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Medical Fitness Certificate
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenIntake(undefined, 'Unfit to Fly / Travel Assessment')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Unfit to Fly Assessment
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenIntake(undefined, 'General Medical Certificate')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    General Medical Certificate
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGuides('conditions')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Mental Health Triage Certificate
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-semibold text-on-surface mb-4">SEA Jurisdiction (10)</h4>
              <ul className="grid grid-cols-2 gap-x-2 gap-y-2 text-on-surface-variant text-[13px]">
                {SEA_COUNTRIES.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => onOpenIntake(c.name)}
                      className="hover:text-on-surface transition-colors cursor-pointer text-left"
                    >
                      {c.name === 'Brunei Darussalam' ? 'Brunei' : c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-base font-semibold text-on-surface mb-4">Guides &amp; Resources</h4>
              <ul className="space-y-2.5 text-[14px] text-on-surface-variant">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGuides('guides')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Clinical Guides Hub (93)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGuides('conditions')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    25 Verifiable Conditions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('sea-faqs')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Regulatory Compliance FAQ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenVerify}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Employer Validation Portal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('get-medical-certificate')}
                    className="hover:text-on-surface transition-colors cursor-pointer text-left"
                  >
                    Europe &amp; UK Service
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface-container text-on-surface-variant text-[13px] mb-8 flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
              info
            </span>
            <p>
              <strong className="text-on-surface font-semibold">Emergency Care Notice:</strong>{' '}
              DrCertificate is an outpatient telehealth accreditation platform and does not provide
              emergency medical intervention. If you are experiencing acute chest pain, respiratory
              arrest, severe trauma, or life-threatening symptoms, immediately dial your local
              national emergency services.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-on-surface-variant text-[13px]">
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenLegal('terms-sea')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                Terms (Indian Jurisdiction)
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy-sea')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('refund-sea')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                24h Technical Fault Refund Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('verification-protocol')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                Verification Protocol
              </button>
            </div>
            <p>© 2025 DrCertificate Telehealth Operations. All clinical rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
