import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import { LanguageProvider } from '@/context/LanguageContext';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-serif-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Abidjan Digital.ia — Studio Web & IA | Fort Worth & Abidjan',
  description:
    "Abidjan Digital.ia est votre partenaire digital : formations IA, création d'infographies et de sites web. Présent à Fort Worth (Texas) et Abidjan (Côte d'Ivoire).",
  keywords: "agence digitale, intelligence artificielle, formation IA, site web, infographie, Abidjan, Fort Worth, Côte d'Ivoire",
  openGraph: {
    title: 'Abidjan Digital.ia — Apprenez. Automatisez. Réussissez.',
    description: 'Studio web & IA pour entrepreneurs francophones — Fort Worth & Abidjan.',
    type: 'website',
    locale: 'fr_FR',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#050B1F',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${serif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Abidjan Digital.ia',
              description: 'Studio web & intelligence artificielle',
              email: 'abidjandigital.ia@gmail.com',
              address: [
                {
                  '@type': 'PostalAddress',
                  addressLocality: 'Fort Worth',
                  addressRegion: 'TX',
                  addressCountry: 'US',
                },
                {
                  '@type': 'PostalAddress',
                  addressLocality: 'Abidjan',
                  addressRegion: 'Cocody',
                  addressCountry: 'CI',
                },
              ],
            }),
          }}
        />
      </head>
      <body className={inter.className} style={{ background: '#0E2A63' }}>
        <LanguageProvider>
          <Header />
          <main className="bg-white">{children}</main>
          <Footer />
          <ChatbotWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
