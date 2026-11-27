import type { Metadata } from 'next';
import { BrandHomepage } from '@/components/shared/BrandHomepage';
import { drCertificateConfig } from '@/config/drCertificate';

export const metadata: Metadata = {
  title: drCertificateConfig.metadata.title,
  description: drCertificateConfig.metadata.description,
};

export default function DrCertificateRoutePage() {
  return <BrandHomepage config={drCertificateConfig} />;
}
