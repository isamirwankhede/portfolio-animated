
import type { Metadata } from 'next';

import {
  Space_Grotesk,
  Inter,
  JetBrains_Mono,
} from 'next/font/google';

import './globals.css';

import { person } from '@/lib/data';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import PageLoader from '@/components/PageLoader';

// Fonts - unchanged
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

// Production website URL
const siteUrl = 'https://samirwankhedecode.vercel.app';

const siteTitle = `${person.name} | ${person.role}`;

const siteDescription =
  'Explore the portfolio of Samir Wankhede, an IT engineering student and developer from India passionate about frontend development, React, JavaScript, modern web technologies, and creative digital experiences.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: `%s | ${person.name}`,
  },

  description: siteDescription,

  applicationName: `${person.name} Portfolio`,

  keywords: [
    'Samir Wankhede',
    'Samir Wankhede Portfolio',
    'Samir Wankhede Developer',
    'Samir Wankhede Web Developer',
    'Samir Wankhede Frontend Developer',
    'Frontend Developer',
    'Frontend Developer India',
    'Frontend Developer Pune',
    'React Developer',
    'React.js Developer',
    'Next.js Developer',
    'JavaScript Developer',
    'Web Developer India',
    'Web Development Portfolio',
    'HTML CSS JavaScript',
    'C++ Developer',
    'Software Developer India',
    'Creative Developer',
  ],

  authors: [
    {
      name: person.name,
      url: siteUrl,
    },
  ],

  creator: person.name,
  publisher: person.name,

  alternates: {
    canonical: '/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: `${person.name} Portfolio`,
    title: siteTitle,
    description: siteDescription,
  },

  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    creator: '@isamirwankhede',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  category: 'technology',
};

// Person structured data
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,

  name: person.name,
  url: siteUrl,
  jobTitle: person.role,
  description: siteDescription,

  ...(person.email ? { email: person.email } : {}),

  sameAs: [
    person.github,
    person.linkedin,
    'https://x.com/isamirwankhede',
  ].filter(Boolean),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = JSON.stringify(structuredData).replace(
    /</g,
    '\\u003c'
  );

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd,
          }}
        />
      </head>

      <body className="font-body antialiased">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[400] -translate-y-24 rounded bg-signal px-4 py-2 font-mono text-xs text-bg transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <div className="grain" aria-hidden="true" />

        <PageLoader />
        <CustomCursor />

        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
