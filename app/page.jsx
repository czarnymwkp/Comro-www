'use client';
import dynamic from 'next/dynamic';

import Waitlist from './Waitlist';

const LogoScene = dynamic(() => import('./LogoScene'), { ssr: false });
// Formularz zapisów włączamy dopiero, gdy działa skrzynka kontakt@comro.pl (build z NEXT_PUBLIC_WAITLIST=1).
const FORM = process.env.NEXT_PUBLIC_WAITLIST === '1';

export default function ComingSoon() {
  return (
    <main className="relative flex min-h-[100svh] flex-col overflow-hidden bg-navy-900 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(244,117,33,0.18),transparent_60%)]" />

      <header className="container-x relative z-10 flex h-20 items-center">
        <img src="/logo-ciemne.svg" alt="Comro" className="h-9 w-auto" />
      </header>

      <div className="relative h-[44svh] min-h-[280px] w-full sm:h-[52svh]">
        <LogoScene />
      </div>

      <section className="container-x relative z-10 flex flex-1 flex-col items-center pb-14 text-center">
        <div className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200">
          <span className="spinner" aria-hidden="true" />
          Trwają ostatnie przygotowania
        </div>
        <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          Wkrótce wchodzimy <span className="whitespace-nowrap text-brand-500">na rynek.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-300">
          Comro połączy Allegro, Erli i Twój sklep w jednym panelu. Zamówienia, magazyn, faktury z KSeF, PriceMap i marketing automation.
        </p>
        {FORM && <Waitlist />}
      </section>

      <footer className="relative z-10 pb-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Comro
        <a href="/polityka-prywatnosci/" className="ml-3 underline underline-offset-2 hover:text-slate-300">Polityka prywatności</a>
      </footer>
    </main>
  );
}
