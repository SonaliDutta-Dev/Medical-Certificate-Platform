import React from 'react';
import { BrandRoute } from '../types';

interface RootHubProps {
  onNavigate: (route: BrandRoute) => void;
  onOpenVerify: () => void;
}

export const RootHub: React.FC<RootHubProps> = ({ onNavigate, onOpenVerify }) => {
  return (
    <div className="hub-canvas text-brand-slate antialiased flex flex-col min-h-screen">
      {/* Top Global Bar */}
      <header className="w-full pt-8 pb-4 px-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-slate flex items-center justify-center text-white shadow-sm shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
          </div>
          <div>
            <span className="font-bold tracking-tight text-lg text-brand-slate whitespace-nowrap">
              HealthVentures
            </span>
            <span className="block text-[11px] font-medium text-brand-muted tracking-wider uppercase">
              Operating Network &bull; Multi-Region App Router
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenVerify}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-white/80 hover:bg-white border border-white text-brand-sea transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[15px]">qr_code_scanner</span>
            <span>Verify Certificate</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/70 border border-white text-brand-muted whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>
              Active Route: <code className="text-brand-slate font-mono font-bold">/</code> (Root
              Dispatcher)
            </span>
          </div>
        </div>
      </header>

      {/* Main Hero & Platform Selector */}
      <main className="flex-1 flex flex-col justify-center max-w-5xl mx-auto px-6 py-12 w-full">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-brand-sea text-xs font-semibold mb-5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
              />
            </svg>
            <span>Multi-Tenant Telehealth Operating Network</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-normal text-brand-slate tracking-tight mb-4 font-display-serif [text-wrap:balance]">
            Medical Documentation, <span className="italic font-normal">By Region.</span>
          </h1>
          <p className="text-brand-muted text-base md:text-lg leading-relaxed">
            Select your operating jurisdiction to access licensed telehealth documentation
            conforming to sovereign employment, educational, and cross-border healthcare frameworks.
          </p>
        </div>

        {/* Dual Brand Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* DrCertificate (Southeast Asia) */}
          <button
            type="button"
            onClick={() => onNavigate('dr-certificate')}
            className="text-left group relative rounded-3xl p-8 glass-card hover:bg-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between border border-white cursor-pointer"
          >
            <div className="w-full">
              <div className="flex items-center justify-between mb-6 gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-brand-sea border border-blue-100 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform shrink-0">
                    Dr
                  </div>
                  <div>
                    <h2 className="font-bold text-xl text-brand-slate group-hover:text-brand-sea transition-colors">
                      DrCertificate
                    </h2>
                    <span className="text-xs font-medium text-brand-muted">
                      Southeast Asia Telehealth Division
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-brand-sea border border-blue-100 whitespace-nowrap shrink-0">
                  10 Nations
                </span>
              </div>

              <p className="text-brand-muted text-sm leading-relaxed mb-6">
                Tailored clinical review conforming with Singapore Ministry of Manpower (MOM),
                Philippine corporate standards, and regional ASEAN labor frameworks.
              </p>

              <div className="space-y-2 mb-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                  Coverage &amp; Local Pricing
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate tabular-nums">
                    🇸🇬 Singapore (S$35)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate tabular-nums">
                    🇵🇭 Philippines (₱650)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate tabular-nums">
                    🇲🇾 Malaysia (RM85)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate tabular-nums">
                    🇮🇩 Indonesia (Rp250k)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate tabular-nums">
                    🇹🇭 Thailand (฿850)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-gray-100 text-xs font-medium text-brand-muted">
                    +5 more
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full pt-6 border-t border-gray-100/80 flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] text-brand-muted font-medium">Intake Engine</div>
                <div className="text-xs font-bold text-brand-slate">
                  Zoho Creator &bull; Stripe Local
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-slate text-white text-xs font-semibold group-hover:bg-brand-sea transition-colors shadow-sm whitespace-nowrap shrink-0">
                <span>Launch /dr-certificate</span>
                <svg
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </div>
            </div>
          </button>

          {/* GetMedicalCertificate (Europe & UK) */}
          <button
            type="button"
            onClick={() => onNavigate('get-medical-certificate')}
            className="text-left group relative rounded-3xl p-8 glass-card hover:bg-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between border border-white cursor-pointer"
          >
            <div className="w-full">
              <div className="flex items-center justify-between mb-6 gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-brand-europe border border-indigo-100 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform shrink-0">
                    <svg
                      className="w-6 h-6 text-brand-europe"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h2 className="font-bold text-xl text-brand-slate group-hover:text-brand-europe transition-colors">
                      GetMedicalCertificate
                    </h2>
                    <span className="text-xs font-medium text-brand-muted">
                      Europe &amp; UK Sovereign Telehealth
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-brand-europe border border-indigo-100 whitespace-nowrap shrink-0">
                  42 Nations
                </span>
              </div>

              <p className="text-brand-muted text-sm leading-relaxed mb-6">
                Standardized European medical documentation adhering to EU Cross-Border Directive
                2011/24/EU and UK GMC Fit Note statutory standards.
              </p>

              <div className="space-y-2 mb-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                  EU Coverage &amp; Flat Rate
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate">
                    🇬🇧 United Kingdom
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate">
                    🇩🇪 Germany (Krankmeldung)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate">
                    🇫🇷 France (Arrêt)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate">
                    🇮🇪 Ireland
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-bold text-brand-europe tabular-nums">
                    €34.99 Flat Fee
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-gray-100 text-xs font-medium text-brand-muted">
                    +38 EU states
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full pt-6 border-t border-gray-100/80 flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] text-brand-muted font-medium">Platform Extras</div>
                <div className="text-xs font-bold text-brand-slate">
                  19 Clinical Tools &bull; GDPR 15-Day Purge
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-slate text-white text-xs font-semibold group-hover:bg-brand-europe transition-colors shadow-sm whitespace-nowrap shrink-0">
                <span>Launch /get-medical-certificate</span>
                <svg
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </div>
            </div>
          </button>
        </div>

        {/* Quick Architecture Reference Strip */}
        <div className="mt-12 p-4 rounded-2xl bg-white/60 border border-white text-xs text-brand-muted flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 font-mono">
            <span className="font-bold text-brand-slate">App Router Tree:</span>
            <button
              type="button"
              onClick={() => onNavigate('hub')}
              className="hover:text-brand-slate underline decoration-dotted cursor-pointer"
            >
              / (Hub)
            </button>
            <span>&bull;</span>
            <button
              type="button"
              onClick={() => onNavigate('dr-certificate')}
              className="hover:text-brand-sea underline decoration-dotted cursor-pointer"
            >
              /dr-certificate
            </button>
            <span>&bull;</span>
            <button
              type="button"
              onClick={() => onNavigate('get-medical-certificate')}
              className="hover:text-brand-europe underline decoration-dotted cursor-pointer"
            >
              /get-medical-certificate
            </button>
          </div>
          <div className="text-right">Governed by HealthVenture OÜ (Tallinn, Estonia)</div>
        </div>
      </main>

      <footer className="w-full py-6 px-6 text-center text-xs text-brand-muted border-t border-white/60">
        <p>
          Non-emergency outpatient telehealth routing engine. For acute distress, call emergency
          services immediately.
        </p>
      </footer>
    </div>
  );
};
