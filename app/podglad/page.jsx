'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { brandIcons } from './icons';

// Oficjalne grafiki marek wgrane ręcznie (public/integracje)
const brandImages = {
  Erli: { src: '/integracje/erli.png', fit: 'object-cover' },
  Shoper: { src: '/integracje/shoper.png', fit: 'object-cover' },
  InPost: { src: '/integracje/inpost.png', fit: 'object-cover' },
  Empik: { src: '/integracje/empik.png', fit: 'object-cover' },
  Temu: { src: '/integracje/temu.png', fit: 'object-contain' },
  Amazon: { src: '/integracje/amazon.png', fit: 'object-contain bg-white border border-slate-100 p-0.5' },
};

const HeroFlow = dynamic(() => import('../HeroFlow'), { ssr: false });

const groups = [
  [['Allegro', 'Marketplace'], ['Erli', 'Marketplace'], ['Amazon', 'Marketplace'], ['Kaufland', 'Marketplace'], ['Temu', 'Marketplace']],
  [['eBay', 'Marketplace'], ['Empik', 'Marketplace']],
  [['WooCommerce', 'Sklep'], ['Shoper', 'Sklep'], ['Shopify', 'Sklep'], ['InPost', 'Kurier']],
  [['DPD', 'Kurier'], ['DHL', 'Kurier'], ['KSeF', 'e-Faktury']],
];

const features = [
  { icon: '📦', title: 'Zamówienia z każdego kanału', text: 'Allegro, Erli i Twój sklep w jednej liście. Statusy, zwroty i automatyczne akcje bez przełączania kart.' },
  { icon: '🏬', title: 'Magazyn i stany', text: 'Jeden katalog produktów, synchronizacja stanów co kilka minut, dokumenty PZ i WZ, wiele magazynów.' },
  { icon: '🧾', title: 'Faktury z KSeF', text: 'Faktury, korekty i paragony wystawiane automatycznie po opłaceniu zamówienia i wysyłane do KSeF.' },
  { icon: '🚚', title: 'Etykiety i wysyłka', text: 'InPost, DPD i DHL. Etykiety dla całej paczki zamówień jednym kliknięciem.' },
  { icon: '⚡', title: 'PriceMap', text: 'Ceny konkurencji na Allegro na żywo i automatyczny repricing z pilnowaniem minimalnej marży.' },
  { icon: '✉️', title: 'Marketing automation', text: 'Porzucone koszyki, prośby o opinię, newslettery i segmenty RFM na danych z zamówień.' },
  { icon: '🤖', title: 'AI do ofert', text: 'Tytuły, opisy i parametry z feedu hurtowni. Tylko fakty z danych, bez zmyślonych specyfikacji.' },
  { icon: '🔁', title: 'Dropshipping z XML', text: 'Podłącz feed hurtowni, a Comro wystawi oferty i będzie pilnować stanów oraz cen zakupu.' },
  { icon: '🧩', title: 'Automatyzacje', text: 'Kreator reguł i scenariuszy: jeśli zamówienie spełnia warunek, Comro samo wykona akcję.' },
];

function Dashboard() {
  const bars = [38, 52, 44, 61, 58, 72, 66, 80, 74, 88, 83, 95];
  const split = [
    ['Allegro', 48, 'bg-brand-600'],
    ['Sklep', 27, 'bg-brand-500/70'],
    ['Erli', 15, 'bg-navy-700'],
    ['Inne', 10, 'bg-slate-300'],
  ];
  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-500/30 via-brand-500/5 to-transparent blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-ink shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <span className="ml-3 text-xs text-slate-400">app.comro.pl / pulpit</span>
        </div>
        <div className="grid grid-cols-3 gap-3 p-4 sm:gap-4 sm:p-5">
          {[
            ['Sprzedaż (mies.)', '184 320 zł', '+12%'],
            ['Marża', '41 270 zł', '22,4%'],
            ['Zamówienia', '2 918', '+8%'],
          ].map(([l, v, d]) => (
            <div key={l} className="rounded-xl border border-slate-100 p-3 sm:p-4">
              <div className="text-[10px] text-slate-500 sm:text-xs">{l}</div>
              <div className="mt-1 text-sm font-bold sm:text-xl">{v}</div>
              <div className="text-xs font-semibold text-emerald-600">{d}</div>
            </div>
          ))}
          <div className="col-span-3 rounded-xl border border-slate-100 p-4 sm:col-span-2">
            <div className="mb-3 text-xs text-slate-500">Marża dziennie</div>
            <div className="flex h-28 items-end gap-1.5">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand-600 to-brand-300" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="col-span-3 rounded-xl border border-slate-100 p-4 sm:col-span-1">
            <div className="mb-3 text-xs text-slate-500">Kanały</div>
            <div className="space-y-2.5">
              {split.map(([n, p, c]) => (
                <div key={n}>
                  <div className="flex justify-between text-xs"><span>{n}</span><span className="font-semibold">{p}%</span></div>
                  <div className="mt-1 h-1.5 rounded bg-slate-100"><div className={`h-1.5 rounded ${c}`} style={{ width: `${p}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-3 rounded-xl border border-brand-100 bg-brand-50 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-brand-700">⚡ PriceMap</span>
              <span className="text-slate-500">aktualizacja 2 min temu</span>
            </div>
            <div className="mt-2 text-sm">Słuchawki X200: konkurent obniżył cenę do <b>149,00 zł</b>. Ustawiono <b>148,49 zł</b> (marża 18%, min. 15%).</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Pricing() {
  const [orders, setOrders] = useState(800);
  const pro = orders <= 50 ? 0 : 79 + 0.15 * orders;
  return (
    <section id="cennik" className="bg-cream py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow">Cennik</div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Płacisz za skalę, nie za moduły</h2>
          <p className="mt-4 text-slate-600">Wszystkie funkcje w każdym planie i nielimitowani użytkownicy. Bez umowy, rezygnujesz kiedy chcesz.</p>
        </div>
        <div className="mx-auto mt-10 max-w-xl card">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Zamówień miesięcznie</span>
            <span className="font-bold">{orders.toLocaleString('pl-PL')}</span>
          </div>
          <input type="range" min="0" max="10000" step="50" value={orders} onChange={(e) => setOrders(+e.target.value)} className="mt-3 w-full accent-brand-600" />
          <div className="mt-4 flex items-end justify-between">
            <span className="text-sm text-slate-600">Szacowany koszt</span>
            <span className="text-3xl font-extrabold">{pro.toLocaleString('pl-PL', { maximumFractionDigits: 2 })} zł <span className="text-sm font-medium text-slate-500">netto/mies.</span></span>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { n: 'Start', p: '0 zł', s: 'do 50 zamówień miesięcznie', f: ['Wszystkie integracje i funkcje', 'PriceMap i marketing automation', 'Faktury z KSeF i etykiety', 'Wsparcie mailowe'] },
            { n: 'Pro', p: '79 zł + 0,15 zł', s: 'za zamówienie, do 10 000 miesięcznie', f: ['Wszystko ze Start', 'Do 10 000 zamówień', 'Nielimitowani użytkownicy', 'Pomoc w migracji', 'Wsparcie w 12 h'], hot: true },
            { n: 'Firma', p: 'Wycena', s: 'powyżej 10 000 zamówień', f: ['Wszystko z Pro', 'Dedykowany opiekun', 'SLA i wsparcie w 4 h', 'Własne integracje'] },
          ].map((p) => (
            <div key={p.n} className={`card relative ${p.hot ? 'border-brand-500 ring-2 ring-brand-500' : ''}`}>
              {p.hot && <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">Najczęściej wybierany</span>}
              <div className="text-sm font-semibold text-slate-500">{p.n}</div>
              <div className="mt-2 text-2xl font-extrabold">{p.p}</div>
              <div className="text-sm text-slate-500">{p.s}</div>
              <ul className="mt-5 space-y-2 text-sm">
                {p.f.map((x) => <li key={x} className="flex gap-2"><span className="text-brand-600">✓</span>{x}</li>)}
              </ul>
              <a href="#beta" className={`mt-6 w-full ${p.hot ? 'btn-primary' : 'btn-ghost'}`}>Dołącz do bety</a>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">Ceny netto, do doliczenia 23% VAT. Cennik może się zmienić przed startem płatnej wersji.</p>
      </div>
    </section>
  );
}

function Beta() {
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
    <section id="beta" className="py-24">
      <div className="container-x">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 to-navy-900 px-6 py-14 text-white sm:px-14">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Zacznij sprzedawać efektywniej</h2>
              <p className="mt-4 text-slate-300">Zapisz się do zamkniętej bety. Pierwsze sklepy dostają Comro za darmo w zamian za opinie, a przeniesienie danych z BaseLinkera robimy za Ciebie.</p>
            </div>
            {state === 'done' ? (
              <div className="rounded-2xl bg-white/10 p-6 text-lg font-semibold">Dzięki! Odezwiemy się, gdy beta ruszy.</div>
            ) : (
              <form onSubmit={submit} className="space-y-3">
                <input required type="email" name="email" placeholder="Twój e-mail" className="w-full rounded-xl border-0 px-4 py-3 text-ink" />
                <input name="shop" placeholder="Adres sklepu lub konta Allegro (opcjonalnie)" className="w-full rounded-xl border-0 px-4 py-3 text-ink" />
                <input type="text" name="website" tabIndex="-1" autoComplete="off" className="hidden" />
                <label className="flex gap-2 text-xs text-slate-300">
                  <input required type="checkbox" name="consent" value="1" className="mt-0.5" />
                  Zgadzam się na kontakt w sprawie bety Comro. Możesz wycofać zgodę w każdej chwili.
                </label>
                <button disabled={state === 'sending'} className="btn w-full bg-brand-500 text-white hover:bg-brand-600">
                  {state === 'sending' ? 'Wysyłanie…' : 'Zapisz mnie do bety'}
                </button>
                {state === 'error' && <p className="text-sm text-rose-200">Nie udało się zapisać. Spróbuj ponownie za chwilę.</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const links = [['Funkcje', '#funkcje'], ['Integracje', '#integracje'], ['PriceMap', '#pricemap'], ['Migracja', '#migracja'], ['Cennik', '#cennik']];
  return (
    <main>
      <div className="relative overflow-hidden bg-navy-900 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-brand-500/25 blur-[120px]" />

        <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-900/80 backdrop-blur">
          <div className="container-x flex h-16 items-center justify-between">
            <a href="#" className="flex items-center"><img src="/logo-ciemne.svg" alt="Comro" className="h-9 w-auto" /></a>
            <nav className="hidden gap-7 text-sm font-medium text-slate-300 md:flex">
              {links.map(([l, h]) => <a key={l} href={h} className="transition hover:text-white">{l}</a>)}
            </nav>
            <div className="hidden md:block"><a href="#beta" className="btn bg-brand-500 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600">Dołącz do bety</a></div>
            <button className="text-2xl md:hidden" aria-label="Menu" onClick={() => setMenu(!menu)}>☰</button>
          </div>
          {menu && (
            <div className="border-t border-white/10 bg-navy-900 md:hidden">
              <div className="container-x flex flex-col gap-3 py-4 text-sm text-slate-200">
                {links.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}
                <a href="#beta" className="btn bg-brand-500 text-white" onClick={() => setMenu(false)}>Dołącz do bety</a>
              </div>
            </div>
          )}
        </header>

        <section className="relative pb-24 pt-14 sm:pt-20">
          <HeroFlow />
          <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500" /> Zapisy do zamkniętej bety
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                Cały handel.<br /><span className="text-brand-500">Pod kontrolą.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                Allegro, Erli i Twój sklep w jednym panelu: zamówienia, magazyn, faktury z KSeF i wysyłka. Do tego PriceMap z cenami konkurencji na żywo i marketing automation na danych z zamówień.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#beta" className="btn bg-brand-500 px-6 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600">Dołącz do bety za darmo</a>
                <a href="#funkcje" className="btn border border-white/20 px-6 text-white hover:bg-white/10">Zobacz funkcje</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
                <span><span className="text-brand-500">✓</span> Bez karty</span>
                <span><span className="text-brand-500">✓</span> Wszystkie funkcje w każdym planie</span>
                <span><span className="text-brand-500">✓</span> Migracja z BaseLinkera za nas</span>
              </div>
            </div>
            <Dashboard />
          </div>
        </section>
      </div>

      <section id="integracje" className="relative overflow-hidden bg-cream py-16">
        <div className="container-x flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <div className="eyebrow">Integracje</div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Podłączasz raz. Sprzedajesz wszędzie.</h2>
          </div>
          <div className="flex gap-8">
            {[['14+', 'integracji na start'], ['5 min', 'sync stanów'], ['0 zł', 'za każdą kolejną']].map(([n, l]) => (
              <div key={l}><div className="text-2xl font-extrabold text-brand-600">{n}</div><div className="text-xs text-slate-500">{l}</div></div>
            ))}
          </div>
        </div>
        <div className="marquee-mask mt-10 space-y-4">
          {[groups[0].concat(groups[1]), groups[2].concat(groups[3])].map((row, r) => (
            <div key={r} className="flex w-max gap-4" style={{ animation: `marquee ${r ? 46 : 38}s linear infinite ${r ? 'reverse' : ''}` }}>
              {row.concat(row, row, row).map(([name, type], i) => (
                <div key={i} className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-3 shadow-sm">
                  {brandImages[name] ? (
                    <img src={brandImages[name].src} alt="" className={`h-10 w-10 rounded-xl ${brandImages[name].fit}`} />
                  ) : brandIcons[name] ? (
                    <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: `#${brandIcons[name].hex}14` }}>
                      <svg viewBox="0 0 24 24" className="h-8 w-8" fill={`#${brandIcons[name].hex}`} aria-hidden="true"><path d={brandIcons[name].path} /></svg>
                    </span>
                  ) : name === 'KSeF' ? (
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>
                    </span>
                  ) : (
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy-900 text-sm font-extrabold text-white">{name[0]}</span>
                  )}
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

      <section id="funkcje" className="py-24">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <div className="eyebrow">Funkcje</div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Wszystko, czego potrzebuje sklep wielokanałowy</h2>
            <p className="mt-4 text-slate-600">Zamiast pięciu narzędzi i arkuszy jeden system, który rozmawia z każdym kanałem sprzedaży.</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-xl">{f.icon}</div>
                <h3 className="mt-4 font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricemap" className="bg-ink py-24 text-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-brand-300">PriceMap</div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Wiesz, co robi konkurencja, zanim stracisz sprzedaż</h2>
            <p className="mt-4 text-slate-300">Comro śledzi ceny i pozycje ofert konkurencji na Allegro i Erli. Ty ustawiasz zasady, a system sam zmienia ceny we wszystkich kanałach.</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              <li>✓ Reguły: najtańsza oferta, X zł poniżej lidera albo stała pozycja</li>
              <li>✓ Twarda granica minimalnej marży i maksymalnej obniżki</li>
              <li>✓ Alerty o nowych konkurentach i nagłych spadkach cen</li>
              <li>✓ Zmiany cen przez oficjalne API Allegro</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm text-slate-400">Oferta: Słuchawki X200</div>
            <div className="mt-4 space-y-3">
              {[['Twoja cena', '148,49 zł', 'text-emerald-300'], ['Najtańszy konkurent', '149,00 zł', 'text-white'], ['Średnia rynku', '163,20 zł', 'text-white'], ['Minimalna marża', '15%', 'text-brand-300']].map(([a, b, c]) => (
                <div key={a} className="flex justify-between border-b border-white/10 pb-3 text-sm"><span className="text-slate-400">{a}</span><span className={`font-semibold ${c}`}>{b}</span></div>
              ))}
            </div>
            <div className="mt-5 rounded-xl bg-emerald-400/10 p-3 text-sm text-emerald-200">Pozycja 1 z 14 ofert · marża 18%</div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="order-2 grid gap-4 sm:grid-cols-2 lg:order-1">
            {[['Porzucony koszyk', 'Przypomnienie po 1 h z produktami z koszyka'], ['Prośba o opinię', '5 dni po doręczeniu paczki'], ['Powrót na stan', 'Mail, gdy produkt znów jest dostępny'], ['Newsletter', 'Segmenty RFM i testy A/B']].map(([a, b]) => (
              <div key={a} className="card"><div className="text-sm font-bold">✉️ {a}</div><div className="mt-1 text-sm text-slate-600">{b}</div></div>
            ))}
          </div>
          <div className="order-1 lg:order-2">
            <div className="eyebrow">Marketing automation</div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Klienci wracają, a Ty nie piszesz ani jednego maila</h2>
            <p className="mt-4 text-slate-600">Gotowe scenariusze, profil klienta ze wszystkich kanałów i segmenty budowane z historii zamówień. Kampanie wysyłasz do klientów swojego sklepu i osób zapisanych do newslettera.</p>
          </div>
        </div>
      </section>

      <section id="migracja" className="bg-cream py-20">
        <div className="container-x text-center">
          <div className="eyebrow">Migracja</div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight">Przejdź z BaseLinkera w jeden dzień</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">Przenosimy produkty, stany, zamówienia i ustawienia integracji. Twoje oferty działają przez cały czas przenosin.</p>
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
            {[['1', 'Podłączasz konta', 'Allegro, Erli i sklep przez oficjalne logowanie'], ['2', 'Importujemy dane', 'Produkty, stany i historia zamówień'], ['3', 'Sprzedajesz dalej', 'Bez przerwy w ofertach i wysyłkach']].map(([n, a, b]) => (
              <div key={n} className="card text-left"><div className="grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{n}</div><div className="mt-3 font-bold">{a}</div><div className="mt-1 text-sm text-slate-600">{b}</div></div>
            ))}
          </div>
        </div>
      </section>

      <Pricing />
      <Beta />

      <footer className="border-t border-slate-100 py-10 text-sm text-slate-500">
        <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="flex items-center gap-3"><img src="/logo.svg" alt="Comro" className="h-6 w-auto" />© {new Date().getFullYear()}</span>
          <div className="flex gap-6">
            <a href="#funkcje" className="hover:text-brand-600">Funkcje</a>
            <a href="#cennik" className="hover:text-brand-600">Cennik</a>
            <a href="#beta" className="hover:text-brand-600">Beta</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
