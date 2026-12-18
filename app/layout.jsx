import './globals.css';

export const metadata = {
  title: 'Comro – zamówienia, magazyn i ceny z Allegro, Erli i sklepu w jednym panelu',
  description:
    'Comro to polska platforma dla sprzedawców e-commerce: integracje marketplace, zamówienia, magazyn, faktury KSeF, LivePrice i marketing automation. Alternatywa dla BaseLinkera.',
  metadataBase: new URL('https://comro.pl'),
  openGraph: { title: 'Comro – sprzedaż wielokanałowa w jednym panelu', locale: 'pl_PL', type: 'website' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
