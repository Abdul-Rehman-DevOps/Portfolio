import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import StructuredData from '@/components/StructuredData';
import CommandPalette from '@/components/CommandPalette';
import Reveal from '@/components/Reveal';
import './globals.css';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--f-display',
  display: 'swap',
  axes: ['opsz', 'wdth'],
});
const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--f-sans',
  display: 'swap',
});
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--f-mono',
  display: 'swap',
});

const SITE = 'https://www.abdulrehman.cz';
const TITLE = 'Abdul Rehman | Senior DevOps & DevSecOps Engineer';
const DESCRIPTION =
  'Abdul Rehman, Senior DevOps & DevSecOps Engineer in Islamabad. Production Kubernetes on AWS, Azure and GCP, Terraform, GitOps, shift-left CI/CD security, observability, AI/GPU and Web3 infrastructure.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4F2ED' },
    { media: '(prefers-color-scheme: dark)', color: '#0F1012' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: '%s | Abdul Rehman' },
  description: DESCRIPTION,
  keywords: [
    'Abdul Rehman',
    'Abdul Rehman DevOps',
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
  ],
  authors: [{ name: 'Abdul Rehman', url: SITE }],
  creator: 'Abdul Rehman',
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.png', shortcut: '/favicon.png', apple: '/apple-icon.png' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'profile',
    locale: 'en_US',
    url: SITE,
    siteName: 'Abdul Rehman',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  verification: { google: 'uqWu-qGPRvKC-jCM7Ld40o0ho5O6ux1pvGp-eQ620uQ' },
};

// Runs before paint: the chosen theme (otherwise the OS setting) and the js flag for reveal animations.
const boot = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')d.dataset.theme=t;}catch(e){}d.classList.add('js');})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <StructuredData />
        {children}
        <CommandPalette />
        <Reveal />
      </body>
    </html>
  );
}
