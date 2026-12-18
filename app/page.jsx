'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';

const LogoScene = dynamic(() => import('./LogoScene'), { ssr: false });

export default function ComingSoon() {
  const [state, setState] = useState('idle');
  async function submit(e) {
    e.preventDefault();
    setState('sending');
    try {
      const r = await fetch('/beta.php', { method: 'POST', body: new FormData(e.target) });
      setState(r.ok ? 'done' : 'error');
    } catch { setState('error'); }
  }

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
          Comro połączy Allegro, Erli i Twój sklep w jednym panelu. Zamówienia, magazyn, faktury z KSeF, LivePrice i marketing automation.
        </p>

        {state === 'done' ? (
          <p className="mt-8 rounded-2xl bg-white/10 px-6 py-4 font-semibold">Dzięki! Dostaniesz zaproszenie do bety jako jeden z pierwszych.</p>
        ) : (
          <form onSubmit={submit} className="mt-8 w-full max-w-md space-y-3 text-left">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input required type="email" name="email" placeholder="Twój e-mail" className="min-w-0 flex-1 rounded-xl border-0 px-4 py-3 text-ink" />
              <button disabled={state === 'sending'} className="btn bg-brand-500 text-white hover:bg-brand-600">
                {state === 'sending' ? 'Wysyłanie…' : 'Powiadom mnie'}
              </button>
            </div>
            <input type="text" name="website" tabIndex="-1" autoComplete="off" className="hidden" />
            <label className="flex gap-2 text-xs text-slate-400">
              <input required type="checkbox" name="consent" value="1" className="mt-0.5" />
              Zgadzam się na kontakt w sprawie startu Comro. Możesz wycofać zgodę w każdej chwili.
            </label>
            {state === 'error' && <p className="text-sm text-rose-300">Nie udało się zapisać. Spróbuj ponownie za chwilę.</p>}
          </form>
        )}
      </section>

      <section className="relative z-10 border-t border-white/10 bg-navy-800/60 py-16">
        <div className="container-x">
          <h2 className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">Co będziemy oferować</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['📦', 'Zamówienia z każdego kanału', 'Allegro, Erli, WooCommerce i Shoper w jednej liście, ze statusami i zwrotami.'],
              ['🏬', 'Magazyn i stany', 'Jeden katalog produktów i synchronizacja stanów we wszystkich kanałach.'],
              ['🧾', 'Faktury z KSeF i wysyłka', 'Faktury wystawiane automatycznie, etykiety InPost, DPD i DHL jednym kliknięciem.'],
              ['⚡', 'LivePrice', 'Ceny konkurencji na Allegro na żywo i repricing, który pilnuje minimalnej marży.'],
              ['✉️', 'Marketing automation', 'Porzucone koszyki, prośby o opinię i newslettery na danych z zamówień.'],
              ['🔁', 'Migracja z BaseLinkera', 'Przeniesiemy Twoje produkty i zamówienia za Ciebie, bez przerwy w sprzedaży.'],
            ].map(([i, t, d]) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-2xl">{i}</div>
                <h3 className="mt-3 font-bold">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative z-10 pb-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} Comro · comro.pl</footer>
    </main>
  );
}
