import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';
import WhatsAppButton from '@/components/WhatsAppButton';
import CursorFollower from '@/components/CursorFollower';
import BlockchainBackground from '@/components/BlockchainBackground';
import StructuredData from '@/components/StructuredData';
import SitePreloader from '@/components/SitePreloader';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ShellProvider } from '@/components/ShellProvider';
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
    default: 'Abdul Rehman | Senior DevOps / DevSecOps / Cloud Engineer',
    template: '%s | Abdul Rehman',
  },
  description:
    'Senior DevOps / DevSecOps / Cloud Engineer portfolio by Abdul Rehman. AWS, Azure, GCP, Kubernetes (EKS/AKS/GKE), Terraform, GitOps (ArgoCD/FluxCD), shift-left CI/CD security, observability, AI/GPU platforms, and Web3 infrastructure.',
  keywords: [
    'Abdul Rehman DevOps',
    'Abdul Rehman DevSecOps',
    'senior DevOps engineer portfolio',
    'DevSecOps',
    'DevOps',
    'Platform Engineer',
    'Cloud Engineer',
    'Kubernetes',
    'AWS',
    'Azure',
    'Google Cloud',
    'Terraform',
    'ArgoCD',
    'FluxCD',
    'GitOps',
    'CI/CD',
    'Infrastructure as Code',
    'Web3 Infrastructure',
  ],
  authors: [{ name: 'Abdul Rehman', url: 'https://www.linkedin.com/in/abdulrehman-devops/' }],
  creator: 'Abdul Rehman',
  publisher: 'Abdul Rehman',
  alternates: {
    canonical: 'https://www.abdulrehman.cz/',
  },
  openGraph: {
    title: 'Abdul Rehman | Senior DevOps / DevSecOps / Cloud Engineer',
    description:
      'Multi-cloud Kubernetes, Terraform, GitOps, shift-left CI/CD security, observability, AI/GPU platforms, and Web3 infrastructure — production platform engineering by Abdul Rehman.',
    type: 'website',
    locale: 'en_US',
    url: 'https://www.abdulrehman.cz',
    siteName: 'Abdul Rehman Portfolio',
    images: [
      {
        url: '/profile.png',
        width: 1200,
        height: 1200,
        alt: 'Abdul Rehman - DevOps / DevSecOps / Cloud Engineer',
      },
    ],
  },
  robots: { index: true, follow: true },
  verification: {
    google: 'uqWu-qGPRvKC-jCM7Ld40o0ho5O6ux1pvGp-eQ620uQ',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Rehman | Senior DevOps / DevSecOps / Cloud Engineer',
    description:
      'AWS, Azure, GCP, Kubernetes, Terraform, GitOps, secure CI/CD, and production platform engineering.',
    images: ['/profile.png'],
  },
};

const themeInitScript = `(function(){document.documentElement.classList.add('dark');try{if('scrollRestoration' in history){history.scrollRestoration='manual';}window.scrollTo(0,0);if(window.sessionStorage.getItem('portfolio-loader-seen')==='true'){document.documentElement.classList.add('portfolio-ready');}}catch(e){}})();`;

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
          <ShellProvider>
            <SitePreloader />
            <BlockchainBackground />
            <div className="site-shell relative z-10 min-w-0 w-full" style={{ maxWidth: '100vw' }}>
              {children}
            </div>
            <WhatsAppButton />
            <CursorFollower />
          </ShellProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
