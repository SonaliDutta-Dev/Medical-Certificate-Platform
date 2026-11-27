/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { RootHub } from './components/RootHub';
import { DrCertificatePage } from './components/DrCertificatePage';
import { GetMedicalCertificatePage } from './components/GetMedicalCertificatePage';
import { IntakeModal } from './components/IntakeModal';
import { ClinicalToolsModal, ClinicalToolTab } from './components/ClinicalToolsModal';
import { GuidesLibraryModal } from './components/GuidesLibraryModal';
import { LegalModal } from './components/LegalModal';
import { INITIAL_VERIFIABLE_CERTIFICATES } from './data/euData';
import { BrandRoute, IssuedCertificateRecord, LegalDocKey } from './types';

function resolveRouteFromPathname(pathname: string): BrandRoute {
  if (pathname.startsWith('/dr-certificate')) return 'dr-certificate';
  if (pathname.startsWith('/get-medical-certificate')) return 'get-medical-certificate';
  return 'hub';
}

export default function App() {
  const [route, setRoute] = useState<BrandRoute>(() =>
    resolveRouteFromPathname(window.location.pathname)
  );
  const [certificates, setCertificates] = useState<IssuedCertificateRecord[]>(
    INITIAL_VERIFIABLE_CERTIFICATES
  );

  // Modals state
  const [intakeModal, setIntakeModal] = useState<{
    isOpen: boolean;
    brand: 'dr-certificate' | 'get-medical-certificate';
    country?: string;
    certType?: string;
  }>({
    isOpen: false,
    brand: 'dr-certificate',
  });

  const [toolsModal, setToolsModal] = useState<{
    isOpen: boolean;
    tab: ClinicalToolTab;
    verifyId?: string;
  }>({
    isOpen: false,
    tab: 'ssp',
  });

  const [guidesModal, setGuidesModal] = useState<{
    isOpen: boolean;
    brand: 'dr-certificate' | 'get-medical-certificate';
    mode: 'guides' | 'conditions';
    guideId?: string;
  }>({
    isOpen: false,
    brand: 'dr-certificate',
    mode: 'guides',
  });

  const [legalDocKey, setLegalDocKey] = useState<LegalDocKey | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRouteFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route === 'dr-certificate') {
      document.title = 'DrCertificate | Southeast Asia Medical Certificates';
    } else if (route === 'get-medical-certificate') {
      document.title = 'GetMedicalCertificate | Europe & UK Medical Certificates';
    } else {
      document.title = 'HealthVentures Telehealth Network | Choose Your Platform';
    }
  }, [route]);

  const navigate = (nextRoute: BrandRoute) => {
    const targetPath =
      nextRoute === 'hub'
        ? '/'
        : nextRoute === 'dr-certificate'
          ? '/dr-certificate'
          : '/get-medical-certificate';

    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openIntake = (
    brand: 'dr-certificate' | 'get-medical-certificate',
    country?: string,
    certType?: string
  ) => {
    setIntakeModal({ isOpen: true, brand, country, certType });
  };

  const openVerification = (refId?: string) => {
    setToolsModal({ isOpen: true, tab: 'verify', verifyId: refId || '' });
  };

  const handleIssuedCertificate = (record: IssuedCertificateRecord) => {
    setCertificates((prev) => [record, ...prev]);
  };

  return (
    <>
      {route === 'hub' && (
        <RootHub onNavigate={navigate} onOpenVerify={() => openVerification()} />
      )}

      {route === 'dr-certificate' && (
        <DrCertificatePage
          onNavigate={navigate}
          onOpenIntake={(country, certType) => openIntake('dr-certificate', country, certType)}
          onOpenGuides={(mode, guideId) =>
            setGuidesModal({ isOpen: true, brand: 'dr-certificate', mode, guideId })
          }
          onOpenVerify={() => openVerification('DRC-SG-2026-4109')}
          onOpenLegal={(docKey) => setLegalDocKey(docKey)}
        />
      )}

      {route === 'get-medical-certificate' && (
        <GetMedicalCertificatePage
          onNavigate={navigate}
          onOpenIntake={(country, certType) =>
            openIntake('get-medical-certificate', country, certType)
          }
          onOpenTools={(tab = 'ssp') => setToolsModal({ isOpen: true, tab })}
          onOpenArticles={(guideId) =>
            setGuidesModal({
              isOpen: true,
              brand: 'get-medical-certificate',
              mode: 'guides',
              guideId,
            })
          }
          onOpenLegal={(docKey) => setLegalDocKey(docKey)}
        />
      )}

      <IntakeModal
        isOpen={intakeModal.isOpen}
        onClose={() => setIntakeModal((prev) => ({ ...prev, isOpen: false }))}
        brand={intakeModal.brand}
        initialCountry={intakeModal.country}
        initialCertificateType={intakeModal.certType}
        onIssuedCertificate={handleIssuedCertificate}
        onOpenVerification={(refId) => openVerification(refId)}
      />

      <ClinicalToolsModal
        isOpen={toolsModal.isOpen}
        onClose={() => setToolsModal((prev) => ({ ...prev, isOpen: false }))}
        initialTab={toolsModal.tab}
        initialVerifyId={toolsModal.verifyId}
        certificates={certificates}
        onStartApplication={(country, certType) => {
          const targetBrand =
            route === 'dr-certificate' ? 'dr-certificate' : 'get-medical-certificate';
          openIntake(targetBrand, country, certType);
        }}
      />

      <GuidesLibraryModal
        isOpen={guidesModal.isOpen}
        onClose={() => setGuidesModal((prev) => ({ ...prev, isOpen: false }))}
        brand={guidesModal.brand}
        initialMode={guidesModal.mode}
        initialGuideId={guidesModal.guideId}
        onStartApplication={(country, certType) =>
          openIntake(guidesModal.brand, country, certType)
        }
      />

      <LegalModal docKey={legalDocKey} onClose={() => setLegalDocKey(null)} />
    </>
  );
}
