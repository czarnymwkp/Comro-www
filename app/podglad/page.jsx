'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Dashboard from './Dashboard';
import Modules from './Modules';
import { Reveal } from './Deck';
import { BrandLogo } from './Brand';
import { OrderFlow, PriceMapSection, Marketing, Compare, Migration, Pricing, Faq, Beta, Footer } from './Sections';

const HeroFlow = dynamic(() => import('../HeroFlow'), { ssr: false });

const rows = [
  [['Allegro', 'Marketplace'], ['Erli', 'Marketplace'], ['Amazon', 'Marketplace'], ['Kaufland', 'Marketplace'], ['Temu', 'Marketplace'], ['eBay', 'Marketplace'], ['Empik', 'Marketplace']],
  [['WooCommerce', 'Sklep'], ['Shoper', 'Sklep'], ['Shopify', 'Sklep'], ['InPost', 'Kurier'], ['DPD', 'Kurier'], ['DHL', 'Kurier'], ['KSeF', 'e-Faktury']],
];
const links = [['Funkcje', '#funkcje'], ['Integracje', '#integracje'], ['PriceMap', '#pricemap'], ['Migracja', '#migracja'], ['Cennik', '#cennik']];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <main>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || menu ? 'border-b border-white/10 bg-navy-900/90 backdrop-blur' : 'border-b border-transparent'}`}>
        <div className="container-x flex h-16 items-center justify-between">
          <a href="#" className="flex items-center"><img src="/logo-ciemne.svg" alt="Comro" className="h-9 w-auto" /></a>
          <nav className="hidden gap-7 text-sm font-medium text-slate-300 md:flex">
            {links.map(([l, h]) => <a key={l} href={h} className="transition hover:text-white">{l}</a>)}
          </nav>
          <div className="hidden md:block"><a href="#beta" className="btn bg-brand-500 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600">Dołącz do bety</a></div>
          <button className="text-2xl text-white md:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? '✕' : '☰'}</button>
        </div>
        {menu && (
          <div className="border-t border-white/10 md:hidden">
            <div className="container-x flex flex-col gap-4 py-5 text-slate-200">
              {links.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}
              <a href="#beta" className="btn bg-brand-500 text-white" onClick={() => setMenu(false)}>Dołącz do bety</a>
            </div>
          </div>
        )}
      </header>

      <div className="relative overflow-hidden bg-navy-900 text-white">
        <section className="relative pb-24 pt-32 sm:pb-28 sm:pt-40">
          <HeroFlow />
          <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
                Cały handel.<br />Pod kontrolą.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                Allegro, Erli i Twój sklep w jednym panelu: zamówienia, magazyn, faktury z KSeF i wysyłka. Do tego PriceMap z cenami konkurencji na żywo i marketing automation na danych z zamówień.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#beta" className="btn bg-brand-500 px-6 py-3.5 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600">Dołącz do bety za darmo</a>
                <a href="#funkcje" className="btn border border-white/20 px-6 py-3.5 text-white hover:bg-white/10">Zobacz funkcje</a>
              </div>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-slate-400">Trwają zapisy do zamkniętej bety. Bez karty, ze wszystkimi funkcjami w każdym planie. Migrację robimy za Ciebie.</p>
            </div>
            <div><Dashboard /></div>
          </div>
        </section>
      </div>

      <section id="integracje" className="relative overflow-hidden bg-cream py-20">
        <Reveal className="container-x flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Podłączasz raz. Sprzedajesz wszędzie.</h2>
          </div>
          <p className="max-w-xs text-slate-600 sm:text-right">14 integracji na start. Stany synchronizują się co 5 minut, a kolejne kanały dodajesz bez dopłat.</p>
        </Reveal>
        <div className="marquee-mask mt-10 space-y-4">
          {rows.map((row, r) => (
            <div key={r} className="flex w-max will-change-transform" style={{ animation: `marquee ${r ? 46 : 38}s linear infinite ${r ? 'reverse' : ''}` }}>
              {row.concat(row, row, row).map(([name, type], i) => (
                <div key={i} className="mr-4 flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-3 shadow-sm">
                  <BrandLogo name={name} />
                  <div className="text-left">
                    <div className="text-sm font-bold text-ink">{name}</div>
                    <div className="text-[11px] text-slate-500">{type}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <Modules />
      <OrderFlow />
      <PriceMapSection />
      <Marketing />
      <Compare />
      <Migration />
      <Pricing />
      <Faq />
      <Beta />
      <Footer />
    </main>
  );
}
