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
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-brand-500/25 blur-[120px]" />
        <section className="relative pb-24 pt-32 sm:pb-28 sm:pt-40">
          <HeroFlow />
          <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
            <div className="hero-in">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500" /> Zapisy do zamkniętej bety
              </span>
              <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
                Cały handel.<br /><span className="text-brand-500">Pod kontrolą.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                Allegro, Erli i Twój sklep w jednym panelu: zamówienia, magazyn, faktury z KSeF i wysyłka. Do tego PriceMap z cenami konkurencji na żywo i marketing automation na danych z zamówień.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#beta" className="btn bg-brand-500 px-6 py-3.5 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600">Dołącz do bety za darmo</a>
                <a href="#funkcje" className="btn border border-white/20 px-6 py-3.5 text-white hover:bg-white/10">Zobacz funkcje</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
                <span><span className="text-brand-500">✓</span> Bez karty</span>
                <span><span className="text-brand-500">✓</span> Wszystkie funkcje w każdym planie</span>
                <span><span className="text-brand-500">✓</span> Migracja z BaseLinkera za nas</span>
              </div>
            </div>
            <div className="hero-in-2"><Dashboard /></div>
          </div>
        </section>
      </div>

      <section id="integracje" className="relative overflow-hidden bg-cream py-20">
        <Reveal className="container-x flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <div className="eyebrow">Integracje</div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Podłączasz raz. Sprzedajesz wszędzie.</h2>
          </div>
          <div className="flex gap-8">
            {[['14+', 'integracji na start'], ['5 min', 'sync stanów'], ['0 zł', 'za każdą kolejną']].map(([n, l]) => (
              <div key={l}><div className="font-display text-3xl font-extrabold text-brand-600">{n}</div><div className="text-xs text-slate-500">{l}</div></div>
            ))}
          </div>
        </Reveal>
        <div className="marquee-mask mt-10 space-y-4">
          {rows.map((row, r) => (
            <div key={r} className="flex w-max gap-4" style={{ animation: `marquee ${r ? 46 : 38}s linear infinite ${r ? 'reverse' : ''}` }}>
              {row.concat(row, row, row).map(([name, type], i) => (
                <div key={i} className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-3 shadow-sm">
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
