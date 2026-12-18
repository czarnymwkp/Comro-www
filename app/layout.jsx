import '@fontsource-variable/inter';
import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';

export const metadata = {
  title: 'Comro – zamówienia, magazyn i ceny z Allegro, Erli i sklepu w jednym panelu',
  description:
    'Comro to polska platforma dla sprzedawców e-commerce: integracje marketplace, zamówienia, magazyn, faktury KSeF, PriceMap i marketing automation.',
  metadataBase: new URL('https://comro.pl'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Comro. Cały handel. Pod kontrolą.',
    description: 'Allegro, Erli i Twój sklep w jednym panelu. Wkrótce startujemy.',
    url: 'https://comro.pl/',
    siteName: 'Comro',
    locale: 'pl_PL',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Comro. Cały handel. Pod kontrolą.' }],
  },
  twitter: { card: 'summary_large_image', title: 'Comro. Cały handel. Pod kontrolą.', images: ['/og.png'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>
        <noscript><style>{`.reveal,.deck>*{opacity:1!important;transform:none!important}`}</style></noscript>
        {children}
        {/* Statystyki: własny serwer Umami, bez cookies */}
        <script defer src="https://stats.comro.pl/script.js" data-website-id="a6aef073-6990-4fd3-bcd4-dea17300e36f" data-do-not-track="true" />
      </body>
    </html>
  );
}
