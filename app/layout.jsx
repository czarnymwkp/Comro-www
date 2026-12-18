import '@fontsource-variable/inter';
import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';

export const metadata = {
  title: 'Comro – zamówienia, magazyn i ceny z Allegro, Erli i sklepu w jednym panelu',
  description:
    'Comro to polska platforma dla sprzedawców e-commerce: integracje marketplace, zamówienia, magazyn, faktury KSeF, PriceMap i marketing automation. Alternatywa dla BaseLinkera.',
  metadataBase: new URL('https://comro.pl'),
  openGraph: { title: 'Comro – sprzedaż wielokanałowa w jednym panelu', locale: 'pl_PL', type: 'website' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>
        <noscript><style>{`.reveal,.deck>*{opacity:1!important;transform:none!important}`}</style></noscript>
        {children}
      </body>
    </html>
  );
}
