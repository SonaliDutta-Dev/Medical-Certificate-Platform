import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="hub-canvas text-brand-slate antialiased flex flex-col min-h-screen">
      <header className="w-full pt-8 pb-4 px-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-slate flex items-center justify-center text-white shadow-sm shrink-0">
            <span className="material-symbols-outlined text-[20px]">add</span>
          </div>
          <div>
            <span className="font-bold tracking-tight text-lg text-brand-slate whitespace-nowrap">
              HealthVentures
            </span>
            <span className="block text-[11px] font-medium text-brand-muted tracking-wider uppercase">
              Next.js 16 App Router · Brand Switcher
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/75 border border-white text-brand-muted whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>
            Active Route: <code className="text-brand-slate font-mono font-bold">/</code>
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center max-w-5xl mx-auto px-6 py-12 w-full">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-brand-sea text-xs font-semibold mb-5">
            <span className="material-symbols-outlined text-[15px]">public</span>
            <span>One Next.js 16 App · Two Separate Brands</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-normal text-brand-slate tracking-tight mb-4 font-display-serif [text-wrap:balance]">
            Choose Your <span className="italic font-normal">Medical Certificate Brand.</span>
          </h1>
          <p className="text-brand-muted text-base md:text-lg leading-relaxed">
            Each brand route below renders from shared UI components driven by its own isolated
            TypeScript configuration, pricing, country coverage, and legal terms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <Link
            href="/dr-certificate"
            className="text-left group relative rounded-3xl p-8 glass-card hover:bg-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between border border-white"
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
                      Southeast Asia (10 Countries)
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-brand-sea border border-blue-100 whitespace-nowrap shrink-0">
                  10 Countries
                </span>
              </div>

              <p className="text-brand-muted text-sm leading-relaxed mb-6">
                Doctor-reviewed certificates (MBBS, MD, or MS) across 10 Southeast Asian countries
                with digital chat evaluation and email PDF delivery if approved.
              </p>

              <div className="space-y-2 mb-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                  Verified Coverage &amp; Pricing
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate tabular-nums">
                    Singapore (25 SGD)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate tabular-nums">
                    Philippines (399 PHP*)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate tabular-nums">
                    Malaysia (30 MYR)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-gray-100 text-xs font-medium text-brand-muted">
                    +7 countries (at checkout)
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full pt-6 border-t border-gray-100/80 flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] text-brand-muted font-medium">Official Form</div>
                <div className="text-xs font-bold text-brand-slate">forms.drcertificate.com</div>
              </div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-slate text-white text-xs font-semibold group-hover:bg-brand-sea transition-colors shadow-sm whitespace-nowrap shrink-0">
                <span>Open /dr-certificate</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </div>
            </div>
          </Link>

          <Link
            href="/get-medical-certificate"
            className="text-left group relative rounded-3xl p-8 glass-card hover:bg-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between border border-white"
          >
            <div className="w-full">
              <div className="flex items-center justify-between mb-6 gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-brand-europe border border-indigo-100 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform shrink-0">
                    <span className="material-symbols-outlined text-[22px]">health_and_safety</span>
                  </div>
                  <div>
                    <h2 className="font-bold text-xl text-brand-slate group-hover:text-brand-europe transition-colors">
                      GetMedicalCertificate
                    </h2>
                    <span className="text-xs font-medium text-brand-muted">
                      Europe &amp; UK (42 Countries)
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-brand-europe border border-indigo-100 whitespace-nowrap shrink-0">
                  42 Countries
                </span>
              </div>

              <p className="text-brand-muted text-sm leading-relaxed mb-6">
                Registered doctor medical certificates across 42 European countries and the UK with
                same-day PDF delivery from €34.99.
              </p>

              <div className="space-y-2 mb-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                  Coverage &amp; Pricing
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate">
                    United Kingdom
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate">
                    Germany
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-medium text-brand-slate">
                    France
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-xs font-bold text-brand-europe tabular-nums">
                    From €34.99
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-gray-100 text-xs font-medium text-brand-muted">
                    +39 European states
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full pt-6 border-t border-gray-100/80 flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] text-brand-muted font-medium">Includes</div>
                <div className="text-xs font-bold text-brand-slate">
                  4 Interactive Tools · 15-Day Retention
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-slate text-white text-xs font-semibold group-hover:bg-brand-europe transition-colors shadow-sm whitespace-nowrap shrink-0">
                <span>Open /get-medical-certificate</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-12 p-4 rounded-2xl bg-white/60 border border-white text-xs text-brand-muted flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 font-mono">
            <span className="font-bold text-brand-slate">App Router Routes:</span>
            <Link href="/" className="hover:text-brand-slate underline decoration-dotted">
              /
            </Link>
            <span>&bull;</span>
            <Link
              href="/dr-certificate"
              className="hover:text-brand-sea underline decoration-dotted"
            >
              /dr-certificate
            </Link>
            <span>&bull;</span>
            <Link
              href="/get-medical-certificate"
              className="hover:text-brand-europe underline decoration-dotted"
            >
              /get-medical-certificate
            </Link>
          </div>
          <div className="text-right">Strict Brand Isolation · Shared Components + Brand Configs</div>
        </div>
      </main>

      <footer className="w-full py-6 px-6 text-center text-xs text-brand-muted border-t border-white/60">
        <p>
          Non-emergency outpatient telehealth platform selector. For urgent symptoms, contact local
          emergency services immediately.
        </p>
      </footer>
    </div>
  );
}
