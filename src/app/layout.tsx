import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Instrument_Sans, Newsreader } from 'next/font/google';
import StructuredData from '@/components/StructuredData';
import CommandPalette from '@/components/CommandPalette';
import Motion from '@/components/Motion';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';

const sans = Instrument_Sans({ subsets: ['latin'], variable: '--f-sans', display: 'swap', axes: ['wdth'] });
const serif = Newsreader({ subsets: ['latin'], style: ['italic'], weight: ['400'], variable: '--f-serif', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-mono', display: 'swap' });

const SITE = 'https://www.abdulrehman.cz';
const TITLE = 'Abdul Rehman | Senior DevOps & DevSecOps Engineer';
const DESCRIPTION =
  'Abdul Rehman is a Senior DevOps & DevSecOps Engineer in Islamabad. Four years building, securing and running production platforms on AWS, Azure, Google Cloud, DigitalOcean, Hetzner and on-premises: Kubernetes, Terraform, GitOps and security built into every pipeline.';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#06080c' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: '%s | Abdul Rehman' },
  description: DESCRIPTION,
  keywords: [
    'Abdul Rehman',
    'Senior DevOps Engineer',
    'DevSecOps Engineer',
    'Platform Engineer',
    'Kubernetes',
    'AWS',
    'Azure',
    'Google Cloud',
    'Terraform',
    'GitOps',
    'ArgoCD',
    'CI/CD security',
    'Islamabad',
    'Pakistan',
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

const boot = `document.documentElement.classList.add('js');`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`} style={{ ['--f-display' as string]: 'var(--f-sans)' }}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <StructuredData />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <CommandPalette />
        <Motion />
      </body>
    </html>
  );
}
