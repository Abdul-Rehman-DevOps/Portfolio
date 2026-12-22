import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';
import StructuredData from '@/components/StructuredData';
import './globals.css';

const sora = Sora({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--ff-sora', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--ff-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--ff-mono', display: 'swap' });

const SITE = 'https://www.abdulrehman.cz';
const TITLE = 'Abdul Rehman | Senior DevOps & DevSecOps Engineer';
const DESCRIPTION =
  'Abdul Rehman is a Senior DevOps, DevSecOps and Cloud Engineer with 5.5+ years in production: Kubernetes, Terraform, GitOps, CI/CD security and monitoring on AWS, Azure, Google Cloud, DigitalOcean, Hetzner and on-premises.';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#070707' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Abdul Rehman',
    'Senior DevOps Engineer',
    'DevSecOps Engineer',
    'Cloud Engineer',
    'Platform Engineer',
    'Kubernetes',
    'AWS',
    'Azure',
    'Google Cloud',
    'Terraform',
    'GitOps',
    'ArgoCD',
    'CI/CD security',
  ],
  authors: [{ name: 'Abdul Rehman', url: SITE }],
  creator: 'Abdul Rehman',
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.png', shortcut: '/favicon.png', apple: '/apple-icon.png' },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'profile', locale: 'en_US', url: SITE, siteName: 'Abdul Rehman' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  verification: { google: 'uqWu-qGPRvKC-jCM7Ld40o0ho5O6ux1pvGp-eQ620uQ' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
