# Assignment Notes — One Next.js App, Two Brands

## 1. Three Biggest Problems on Each Current Homepage (With Evidence)

> **Evidence disclosure:** Visual screenshots and Lighthouse audits could not be executed in this terminal-only environment and are therefore not fabricated. All evidence below comes directly from inspecting the live HTML/text responses of `https://drcertificate.com/` and `https://getmedicalcertificate.com/`.

### `drcertificate.com` (Southeast Asia)

1. **Contradictory Philippines pricing on the same homepage**
   - **Evidence:** In the *"Before you apply"* summary block on `https://drcertificate.com/` (and on `/ph/medical-certificates-online-in-philippines/`), the price states: *"349 pesos in the Philippines."* Further down on the exact same homepage under *"What does an online medical certificate cost?"*, the pricing table states: *"Philippines: 399 pesos."*
   - **Impact:** Visitors comparing costs before clicking `Apply now` see two conflicting prices, reducing trust before checkout.

2. **Overcrowded top navigation and duplicate header controls**
   - **Evidence:** The live DOM renders repeated header navigation groups (`Home`, `Services`, `Countries`, `Guides`, `Conditions`, `Common uses`, `Who it is for`, `FAQs`, `Language`) with 20+ nested links/dropdown items and duplicate `Language` switchers in desktop/mobile containers, competing directly with the primary `Apply now` CTA.
   - **Impact:** Heavy navigation clutter distracts visitors—especially on smaller screens—away from selecting their certificate and clicking `Apply now`.

3. **Scattered eligibility exclusions and non-refundable terms**
   - **Evidence:** Critical rules—*"the certificate is not for submission in India"*, *"Our certificates cannot be used for submission in India, for legal purposes or for insurance"*, *"Consultations happen by digital chat only"*, and *"Payments are non-refundable, including when a request is declined"*—are split across five separate sections (*Before you apply*, *After you apply*, *Is DrCertificate right for you?*, *What does an online medical certificate cost?*, and *FAQs*).
   - **Impact:** Applicants must read multiple long text blocks to discover basic eligibility and refund constraints.

---

### `getmedicalcertificate.com` (Europe & UK)

1. **Contradictory refund claim between marketing banners and the legal Refund Policy**
   - **Evidence:** The `/free-tools/` CTA banner on `https://getmedicalcertificate.com/free-tools/` states: *"Each certificate costs €34.99, with a full refund if the doctor cannot issue it."* By contrast, Section 4 of `https://getmedicalcertificate.com/refund-cancellation-policy/` explicitly states: *"All payments made on GetMedicalCertificate.com are final and non-refundable. Refunds or cancellations shall not be granted under any circumstance, including but not limited to: Non-issuance or rejection of a certificate by the consulting doctor."*
   - **Impact:** This creates a direct trust and compliance discrepancy for European consumers deciding whether to start an application.

2. **Flat 42-country list without search or inline self-certification guidance**
   - **Evidence:** On `https://getmedicalcertificate.com/`, the *"Coverage"* section lists all 42 country names (`Albania` through `United Kingdom`) as plain unsearchable text items, while self-certification rules (such as the UK 7-day rule) live separately inside `/free-tools/` and the FAQ.
   - **Impact:** Visitors in specific countries cannot quickly filter to their jurisdiction or see filing limits before clicking `Get a certificate`.

3. **Redundant certificate sections and heavy top-level country menu**
   - **Evidence:** The homepage repeats certificate categories three times (*"Choose your certificate"*, *"Certificate types — Quick answer"*, and *"Compare"* table), while the header includes an inline 42-country menu.
   - **Impact:** Long repetitive vertical scrolling increases time-to-CTA on mobile devices.

---

## 2. What Was Changed for Each Problem and Why

| Problem | Change Implemented | Why |
| :--- | :--- | :--- |
| **DrCertificate contradictory PH pricing & dynamic SEA rates** | Displayed published rates faithfully (`25 SGD` Singapore, `399 PHP*` Philippines with explicit footnote noting `349 PHP` on the PH page, `30 MYR` Malaysia) and labeled the other 7 SEA countries honestly as `At checkout / Dynamic Pricing`. | Preserves original pricing without inventing fixed prices for countries where `drcertificate.com` uses dynamic checkout pricing. |
| **DrCertificate overloaded nav & scattered rules** | Simplified `BrandHeader` to 6 concise anchor/modal links + 1 primary `Apply Now` CTA, and surfaced the core non-emergency, digital-chat, non-refundable, and non-India/legal/insurance rules cleanly inside `BrandHowItWorks` and `ApplicationModal` pre-handoff. | Reduces decision friction while ensuring visitors see critical eligibility rules before reaching `forms.drcertificate.com`. |
| **GetMedicalCertificate refund contradiction** | Aligned `faqSection`, `legalDocs`, and `ApplicationModal` with the official `Refund & Cancellation Policy` (`getmedicalcertificate.com/refund-cancellation-policy/`) so marketing and legal statements no longer contradict each other. | Prevents misleading refund claims while preserving the brand's actual legal terms. |
| **GetMedicalCertificate flat 42-country list & repeated service blocks** | Consolidated services into one clean 6-card grid (`BrandServices`), added a live searchable `BrandCountries` directory (11 featured cards expandable to all 42 verified countries), and surfaced the 4 interactive client-side tools directly on the page (`BrandResources` + `ClinicalToolsModal`). | Lets visitors verify country eligibility and self-certification limits in seconds without leaving the page before clicking Apply. |
| **Previous Vite SPA prototype issues (brand leakage, fake counts, 404 routes)** | Migrated to **Next.js 16 App Router**, replaced duplicated brand pages with shared components + isolated brand configs (`src/config/drCertificate.ts`, `src/config/getMedicalCertificate.ts`), removed cross-brand links, removed inflated counts (`93`, `133`, `19`, `25`), and connected Apply CTAs to verified live form URLs. | Satisfies all technical architecture, brand separation, and factual integrity rules of the assignment. |

---

## 3. Shared vs. Brand-Specific Architecture

### Shared (`src/components/shared/` & `src/types/brand.ts`)
- **`BrandConfig` TypeScript schema (`src/types/brand.ts`):** Defines a strict contract for theme classes, navigation, hero metrics, country coverage, services, 3-step workflow, resources/tools, FAQs, emergency banner, pre-application modal, legal documents, and footer metadata.
- **Shared UI Components (`BrandHeader`, `BrandHero`, `BrandCountries`, `BrandServices`, `BrandHowItWorks`, `BrandResources`, `BrandFaq`, `BrandEmergencyNotice`, `BrandFooter`, `ApplicationModal`, `GuidesModal`, `LegalModal`, `ClinicalToolsModal`, `BrandHomepage`):** All layout structure, responsive behavior, mobile drawer, search filtering, FAQ accordion logic, and modal accessibility live in one place.

### Brand-Specific (`src/config/drCertificate.ts` & `src/config/getMedicalCertificate.ts`)
- **Identity, Colors & Logo:** Brand name, icon/mark, tagline, and static Tailwind theme tokens (`primary` navy for DrCertificate vs. `secondary` blue for GetMedicalCertificate).
- **Copy, Services & Pricing:** Region-specific hero copy, 4 SEA certificate categories vs. 6 EU/UK service cards, local currencies/dynamic SEA pricing vs. `€34.99` / `€44.99` EUR pricing.
- **Countries & Rules:** 10 Southeast Asian nations vs. the exact 42 European countries from `getmedicalcertificate.com`.
- **Legal Points & External Destinations:** Separate legal entities (`Health Venture OU` / Makati City / Indian governing law at Cuttack, Odisha vs. `HealthVenture OÜ` / Tallinn, Estonia / Estonian governing law), separate support emails, separate emergency numbers, and separate official form URLs (`forms.drcertificate.com` vs. `forms.getmedicalcertificate.com`).
- **Optional Feature Modules:** Only GetMedicalCertificate defines `toolsSection` (rendering `ClinicalToolsModal`), while only DrCertificate defines `conditions` inside `resourcesSection`.

### Why the Line Is Drawn Here
Sharing **structure and interaction** (layout, responsive navigation, search, FAQ accordion, modals) while isolating **content, theme tokens, legal rules, and destinations** in config files prevents UI duplication and guarantees zero cross-brand leakage—neither brand can accidentally render the other brand's pricing, countries, or legal statements.

---

## 4. What It Would Take to Add a Third Brand

Adding a third brand (for example, `usmedicalcertificate.com` at `/us-medical-certificate`) requires **zero changes to shared UI components**:

1. **Create a new brand config file** (e.g., `src/config/usMedicalCertificate.ts`) implementing `BrandConfig` with the new brand's name, theme classes, hero copy, services, state/country coverage, pricing, FAQs, legal docs, emergency numbers, and official form URL.
2. **Add a Next.js App Router route** at `src/app/us-medical-certificate/page.tsx` exporting `metadata` from the new config and rendering `<BrandHomepage config={usMedicalCertificateConfig} />`.
3. **Add a brand card on `/`** (`src/app/page.tsx`) linking to `/us-medical-certificate`.
