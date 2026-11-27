import type { Metadata } from 'next';
import { BrandHomepage } from '@/components/shared/BrandHomepage';
import { getMedicalCertificateConfig } from '@/config/getMedicalCertificate';

export const metadata: Metadata = {
  title: getMedicalCertificateConfig.metadata.title,
  description: getMedicalCertificateConfig.metadata.description,
};

export default function GetMedicalCertificateRoutePage() {
  return <BrandHomepage config={getMedicalCertificateConfig} />;
}
