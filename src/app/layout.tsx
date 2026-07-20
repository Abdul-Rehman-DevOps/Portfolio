import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';
import WhatsAppButton from '@/components/WhatsAppButton';
import CursorFollower from '@/components/CursorFollower';
import BlockchainBackground from '@/components/BlockchainBackground';
import StructuredData from '@/components/StructuredData';
import SitePreloader from '@/components/SitePreloader';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';
 
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#050505',
};

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.abdulrehman.cz'),
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/apple-icon.png',
  },
  title: {
    default: 'Abdul Rehman | Senior DevSecOps, Cloud & Platform Engineer',
    template: '%s | Abdul Rehman',
  },
  description:
    'Expert DevSecOps, cloud, and platform engineering portfolio by Abdul Rehman. AWS, Azure, Google Cloud, DigitalOcean, Hetzner, Vultr, Kubernetes, GitOps, secure CI/CD, AI infrastructure, Web3 systems, observability, automation, and production reliability.',
  keywords: [
    'Abdul Rehman DevOps',
    'Abdul Rehman DevSecOps',
    'best DevOps portfolio',
    'world class DevOps portfolio',
    'senior DevOps engineer portfolio',
    'DevSecOps',
    'DevOps',
    'Platform Engineer',
    'Cloud Engineer',
    'Cloud Architect',
    'Kubernetes',
    'AWS',
    'Azure',
    'Google Cloud',
    'DigitalOcean',
    'Hetzner',
    'Vultr',
    'cPanel',
    'CI/CD',
    'Infrastructure',
    'Web3',
    'MLOps',
  ],
  authors: [{ name: 'Abdul Rehman', url: 'https://www.linkedin.com/in/abdul-rehman-a197a32b5/' }],
  creator: 'Abdul Rehman',
  publisher: 'Abdul Rehman',
  alternates: {
    canonical: 'https://www.abdulrehman.cz/',
  },
  openGraph: {
    title: 'Abdul Rehman | Senior DevSecOps, Cloud & Platform Engineer',
    description:
      'A modern DevSecOps portfolio focused on AWS, Azure, Google Cloud, DigitalOcean, Hetzner, Vultr, Kubernetes, GitOps, secure CI/CD, AI infrastructure, Web3 systems, and production reliability.',
    type: 'website',
    locale: 'en_US',
    url: 'https://www.abdulrehman.cz',
    siteName: 'Abdul Rehman Portfolio',
    images: [
      {
        url: '/profile.png',
        width: 1200,
        height: 1200,
        alt: 'Abdul Rehman - DevSecOps and Cloud Engineer',
      },
    ],
  },
  robots: { index: true, follow: true },
  verification: {
    google: 'uqWu-qGPRvKC-jCM7Ld40o0ho5O6ux1pvGp-eQ620uQ',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Rehman | Senior DevSecOps, Cloud & Platform Engineer',
    description:
      'AWS, Azure, Google Cloud, Kubernetes, GitOps, secure CI/CD, AI infrastructure, Web3 systems, and production reliability.',
    images: ['/profile.png'],
  },
};

const themeInitScript = `(function(){document.documentElement.classList.add('dark');try{if(window.sessionStorage.getItem('portfolio-loader-seen')==='true'){document.documentElement.classList.add('portfolio-ready');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
      style={{ width: '100%' }}
    >
      <body style={{ width: '100%', minWidth: 0 }} className="relative">
        <StructuredData />
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <ThemeProvider>
          <SitePreloader />
          <BlockchainBackground />
          <div
            className="site-shell relative z-10 min-w-0 w-full"
            style={{ maxWidth: '100vw', overflowX: 'hidden' }}
          >
            {children}
          </div>
          <WhatsAppButton />
          <CursorFollower />
        </ThemeProvider>
      </body>
    </html>
  );
}
