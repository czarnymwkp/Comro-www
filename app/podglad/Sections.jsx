'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Deck, { Reveal, useInView } from './Deck';
import { BrandLogo, Icon } from './Brand';

const PriceField = dynamic(() => import('../PriceField'), { ssr: false });
const LogoScene = dynamic(() => import('../LogoScene'), { ssr: false });

const zl = (n) => `${n.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} zł`;
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Przepływ zamówienia ---------- */
const flowChannels = [
  { name: 'Allegro', label: 'Allegro', id: '#48211', who: 'Anna W.', sum: '149,99 zł' },
  { name: 'Erli', label: 'Erli', id: '#48212', who: 'Marek P.', sum: '89,00 zł' },
  { name: 'Shoper', label: 'Twój sklep', id: '#48213', who: 'Ola M.', sum: '214,50 zł' },
  { name: 'Temu', label: 'Temu', id: '#48214', who: 'Jan S.', sum: '39,99 zł' },
];
const flowSteps = [
  ['Zamówienie przyjęte', 'Klient dostał potwierdzenie', 'Klient', 'Mail z potwierdzeniem', 'user'],
  ['Stan zmieniony w każdym kanale', 'Etui skórzane: 12 → 11 szt.', 'Magazyn', 'Pozycja na liście do spakowania', 'box'],
  ['Faktura wystawiona i wysłana do KSeF', 'FV 2041/12/2026', 'Księgowość', 'Faktura w KSeF', 'doc'],
  ['Etykieta InPost gotowa do druku', 'Numer przesyłki poszedł do klienta', 'Kurier', 'Etykieta i zlecenie odbioru', 'truck'],
];

export function OrderFlow() {
  const ref = useRef(null);
  const inView = useInView(ref, 0.35);
  const [ch, setCh] = useState(0);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reducedMotion()) { setStep(4); return; }
    if (step < 4) { const t = setTimeout(() => setStep(step + 1), 850); return () => clearTimeout(t); }
    const t = setTimeout(() => { setCh((c) => (c + 1) % flowChannels.length); setStep(0); }, 2800);
    return () => clearTimeout(t);
  }, [inView, step, ch]);
  const cur = flowChannels[ch];
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <div className="eyebrow">Automatyzacja</div>
          <h2 className="h2 mt-3">Jedno zamówienie.<br className="hidden sm:block" /> Zero klikania.</h2>
          <p className="lead">Od „Kup teraz” do nadanej paczki Comro przechodzi samo. Zobacz, co dzieje się w kilka sekund po zakupie.</p>
        </Reveal>

        <div ref={ref} className="mt-14 grid items-stretch gap-5 lg:grid-cols-[230px_1fr_260px]">
          <div>
            <div className="mb-3 text-[11px] font-bold uppercase tracking-widest text-slate-500">Gdzie sprzedajesz</div>
            <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {flowChannels.map((c, i) => (
                <li key={c.name}>
                  <button onClick={() => { setCh(i); setStep(0); }} aria-pressed={i === ch}
                    className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-left text-sm font-semibold transition ${i === ch ? 'border-brand-500 bg-white shadow-md' : 'border-slate-200 bg-white/60 text-slate-500 hover:bg-white'}`}>
                    <BrandLogo name={c.name} className="h-8 w-8 rounded-lg" />{c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-6 text-white shadow-2xl shadow-navy-900/20 sm:p-8">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
            <div key={ch} className="anim-row relative flex items-center justify-between rounded-2xl bg-white p-4 text-ink">
              <div className="flex items-center gap-3">
                <BrandLogo name={cur.name} className="h-10 w-10 rounded-xl" />
                <div><div className="text-sm font-bold">Nowe zamówienie</div><div className="text-xs text-slate-500">{cur.id} · {cur.who}</div></div>
              </div>
              <div className="whitespace-nowrap text-lg font-extrabold">{cur.sum}</div>
            </div>
            <div className="relative mt-6 flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-200">Comro robi to za Ciebie</span>
              <span className="font-mono text-brand-300">{step}/4</span>
            </div>
            <div className="relative mt-2 h-1 rounded bg-white/10"><div className="h-1 rounded bg-brand-500 transition-all duration-500" style={{ width: `${step * 25}%` }} /></div>
            <ol className="relative mt-5 space-y-3">
              {flowSteps.map(([t, d], i) => {
                const done = i < step;
                return (
                  <li key={t} className={`flex items-start gap-3 rounded-xl border px-4 py-3 transition duration-500 ${done ? 'border-white/15 bg-white/10' : 'border-white/5 opacity-40'}`}>
                    <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full transition duration-500 ${done ? 'scale-100 bg-brand-500 text-white' : 'scale-90 bg-white/10 text-transparent'}`}><Icon n="check" className="h-3.5 w-3.5" /></span>
                    <span><span className="block text-sm font-semibold">{t}</span><span className="block text-xs text-slate-400">{d}</span></span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div>
            <div className="mb-3 text-[11px] font-bold uppercase tracking-widest text-slate-500">Co dostaje każdy po drodze</div>
            <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {flowSteps.map(([, , who, what], i) => (
                <li key={who} className={`rounded-2xl border bg-white px-4 py-3 transition duration-500 ${i < step ? 'border-brand-300 shadow-md' : 'border-slate-200 opacity-50'}`}>
                  <div className="flex items-center gap-2.5 text-sm font-bold"><span className={`h-2 w-2 rounded-full transition-colors duration-500 ${i < step ? 'bg-brand-500' : 'bg-slate-300'}`} />{who}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{what}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- PriceMap ---------- */
const pmPhases = [
  { you: 148.49, a: 149.0, b: 152.9, c: 159.0, margin: 18, tone: 'ok', msg: 'Masz najniższą cenę. Niczego nie zmieniam.' },
  { you: 148.49, a: 146.9, b: 152.9, c: 159.0, margin: 18, tone: 'warn', msg: 'Sklep_Audio obniżył cenę o 2,10 zł.' },
  { you: 146.4, a: 146.9, b: 152.9, c: 159.0, margin: 17, tone: 'ok', msg: 'Ustawiam 146,40 zł. Wracasz na 1. miejsce.' },
  { you: 146.4, a: 146.9, b: 138.0, c: 159.0, margin: 17, tone: 'warn', msg: 'TechMarket schodzi do 138,00 zł.' },
  { you: 143.25, a: 146.9, b: 138.0, c: 159.0, margin: 15, tone: 'stop', msg: 'Granica marży 15%. Niżej nie schodzę.' },
];
const pmNames = { you: 'Twoja oferta', a: 'Sklep_Audio', b: 'TechMarket', c: 'ElektroDom' };
const tones = { ok: 'bg-emerald-400/10 text-emerald-200', warn: 'bg-amber-400/10 text-amber-200', stop: 'bg-brand-500/15 text-brand-200' };

function PriceMapDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, 0.4);
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!inView || reducedMotion()) return;
    const t = setInterval(() => setP((x) => (x + 1) % pmPhases.length), 2500);
    return () => clearInterval(t);
  }, [inView]);
  const ph = pmPhases[p];
  const prev = pmPhases[(p + pmPhases.length - 1) % pmPhases.length];
  const order = ['you', 'a', 'b', 'c'].sort((x, y) => ph[x] - ph[y]);
  const rank = order.indexOf('you') + 1;
  return (
    <div ref={ref} className="rounded-3xl border border-white/10 bg-navy-800/80 p-6 shadow-2xl backdrop-blur sm:p-7">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-white">Słuchawki X200 Pro</span>
        <span className="flex items-center gap-2 text-xs text-slate-400"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />na żywo · Allegro</span>
      </div>
      <div className="relative mt-5" style={{ height: 4 * 58 }}>
        {['you', 'a', 'b', 'c'].map((k) => {
          const i = order.indexOf(k);
          const changed = ph[k] !== prev[k];
          return (
            <div key={k} className={`absolute inset-x-0 flex h-[50px] items-center justify-between rounded-xl border px-4 text-sm transition-all duration-700 ease-out ${k === 'you' ? 'border-brand-500/60 bg-brand-500/15' : 'border-white/10 bg-white/5'}`} style={{ top: i * 58 }}>
              <span className="flex items-center gap-3"><span className="w-4 text-xs text-slate-500">{i + 1}.</span><span className={`font-semibold ${k === 'you' ? 'text-white' : 'text-slate-300'}`}>{pmNames[k]}</span></span>
              <span key={ph[k]} className={`font-bold tabular-nums ${changed ? 'price-flash' : ''} ${k === 'you' ? 'text-brand-300' : 'text-white'}`}>{zl(ph[k])}</span>
            </div>
          );
        })}
      </div>
      <div key={p} className={`anim-row mt-1 flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${tones[ph.tone]}`}>
        <span className="h-2 w-2 shrink-0 rounded-full bg-current" />{ph.msg}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div><div className="text-xs text-slate-400">Pozycja</div><div className="mt-0.5 text-xl font-extrabold text-white">{rank} <span className="text-sm font-medium text-slate-400">z 14 ofert</span></div></div>
        <div>
          <div className="flex justify-between text-xs text-slate-400"><span>Marża</span><span className="font-semibold text-white">{ph.margin}%</span></div>
          <div className="relative mt-2 h-2 rounded bg-white/10">
            <div className="h-2 rounded bg-gradient-to-r from-brand-600 to-brand-300 transition-all duration-700" style={{ width: `${(ph.margin / 25) * 100}%` }} />
            <div className="absolute -top-1 h-4 w-0.5 bg-white" style={{ left: '60%' }} />
          </div>
          <div className="mt-1 text-[11px] text-slate-500" style={{ paddingLeft: '48%' }}>min. 15%</div>
        </div>
      </div>
    </div>
  );
}

export function PriceMapSection() {
  return (
    <section id="pricemap" className="relative overflow-hidden bg-navy-900 pb-56 pt-24 text-white sm:pb-72 sm:pt-32">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] sm:h-[440px]" style={{ WebkitMaskImage: 'linear-gradient(to top, #000 45%, transparent)', maskImage: 'linear-gradient(to top, #000 45%, transparent)' }}>
        <PriceField />
      </div>
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="text-xs font-bold uppercase tracking-widest text-brand-300">PriceMap</div>
          <h2 className="h2 mt-3">Rynek zmienia ceny.<br className="hidden sm:block" /> Ty trzymasz marżę.</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">PriceMap śledzi ceny i pozycje konkurencji na Allegro i Erli. Ty ustawiasz zasady, a Comro zmienia ceny we wszystkich kanałach i zatrzymuje się na granicy, którą wyznaczysz.</p>
          <Deck className="mt-8 space-y-3">
            {[
              ['Reguły', 'Najtańsza oferta, X zł poniżej lidera albo stała pozycja.', 'lider − 0,50 zł'],
              ['Granica marży', 'Twarde minimum marży i maksymalna obniżka.', 'min. 15%'],
              ['Alerty', 'Nowy konkurent albo nagły spadek cen od razu w powiadomieniu.', '−2,10 zł · teraz'],
              ['Oficjalne API', 'Ceny zmieniamy przez API Allegro, we wszystkich kanałach naraz.', 'Allegro REST API'],
            ].map(([t, d, token], i) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-navy-800/70 px-5 py-4 backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3"><span className="font-mono text-xs text-brand-300">0{i + 1}</span><span className="font-display text-lg font-bold">{t}</span></div>
                  <code className="whitespace-nowrap rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] text-slate-300">{token}</code>
                </div>
                <p className="mt-1 pl-7 text-sm text-slate-400">{d}</p>
              </div>
            ))}
          </Deck>
        </Reveal>
        <Reveal delay={150}><PriceMapDemo /></Reveal>
      </div>
    </section>
  );
}

/* ---------- Marketing automation ---------- */
export function Marketing() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute inset-0 translate-x-5 translate-y-5 rotate-3 rounded-3xl bg-brand-200/70" />
            <div className="absolute inset-0 -translate-x-3 translate-y-2 -rotate-2 rounded-3xl bg-navy-900/90" />
            <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-900 font-display text-sm font-bold text-brand-500">TS</span>
                <div className="min-w-0 flex-1"><div className="text-sm font-bold">Twój sklep</div><div className="truncate text-xs text-slate-500">Coś zostało w Twoim koszyku</div></div>
                <span className="rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700">auto</span>
              </div>
              <div className="mt-5 text-sm text-slate-600">Cześć Aniu, zostawiliśmy to dla Ciebie:</div>
              <div className="mt-3 flex items-center gap-4 rounded-2xl bg-cream p-3">
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-[#8a5a3c] to-[#4a2d1c] shadow-inner" />
                <div className="flex-1"><div className="text-sm font-bold">Etui skórzane</div><div className="text-xs text-slate-500">1 szt.</div></div>
                <div className="font-bold">89,00 zł</div>
              </div>
              <div className="mt-4 rounded-xl bg-brand-500 py-3 text-center text-sm font-semibold text-white">Wróć do koszyka</div>
              <div className="mt-4 text-center text-[11px] text-slate-400">Wysłane automatycznie 1 h po porzuceniu koszyka</div>
            </div>
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal>
            <div className="eyebrow">Marketing automation</div>
            <h2 className="h2 mt-3">Klienci wracają.<br className="hidden sm:block" /> Ty nie piszesz ani jednego maila.</h2>
            <p className="lead">Gotowe scenariusze, profil klienta ze wszystkich kanałów i segmenty budowane z historii zamówień. Kampanie wysyłasz do klientów swojego sklepu i osób zapisanych do newslettera.</p>
          </Reveal>
          <Deck className="mt-8 space-y-3">
            {[
              ['Porzucony koszyk', 'Przypomnienie z produktami, które zostały w koszyku.', 'po 1 h'],
              ['Prośba o opinię', 'Wychodzi sama, gdy paczka jest już u klienta.', 'po doręczeniu'],
              ['Powrót na stan', 'Mail do osób, które czekały na produkt.', 'gdy stan > 0'],
              ['Newsletter', 'Segmenty RFM i testy A/B bez eksportu list.', 'RFM · A/B'],
            ].map(([t, d, token], i) => (
              <div key={t} className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3"><span className="font-mono text-xs text-brand-600">0{i + 1}</span><span className="font-display text-lg font-bold">{t}</span></div>
                  <code className="whitespace-nowrap rounded-md bg-cream px-2 py-1 font-mono text-[11px] text-slate-600">{token}</code>
                </div>
                <p className="mt-1 pl-7 text-sm text-slate-600">{d}</p>
              </div>
            ))}
          </Deck>
        </div>
      </div>
    </section>
  );
}

/* ---------- Dziś vs z Comro ---------- */
export function Compare() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <div className="eyebrow">Porównanie</div>
          <h2 className="h2 mt-3">Pięć narzędzi i arkusz.<br className="hidden sm:block" /> Albo jeden panel.</h2>
          <p className="lead">Nie musisz zmieniać wszystkiego naraz. Zaczynasz od kanałów sprzedaży, a kolejne moduły włączasz wtedy, gdy są Ci potrzebne.</p>
        </Reveal>
        <Deck axis="x" className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8">
            <h3 className="text-xl font-bold text-slate-500">Dziś: każde narzędzie osobno</h3>
            <ul className="mt-6 space-y-4">
              {['Osobny panel dla każdego marketplace’u', 'Stany magazynowe pilnowane w arkuszu', 'Faktury wystawiane ręcznie', 'Ceny konkurencji sprawdzane „na oko”', 'Maile do klientów, gdy znajdzie się czas'].map((t) => (
                <li key={t} className="flex items-start gap-3 text-slate-600"><span className="w-5 shrink-0 text-center font-mono text-slate-300">×</span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white shadow-2xl shadow-navy-900/20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
            <h3 className="relative text-xl font-bold">Z Comro: cała sprzedaż w jednym miejscu</h3>
            <ul className="relative mt-6 space-y-4">
              {[['OMS', 'Jedna lista zamówień ze wszystkich kanałów'], ['WMS', 'Jeden stan magazynowy, zawsze aktualny'], ['ERP', 'Faktury i KSeF bez przepisywania'], ['CENY', 'PriceMap pilnuje konkurencji i marży'], ['CRM', 'Maile wychodzą same, we właściwym momencie']].map(([tag, t]) => (
                <li key={tag} className="flex items-start gap-3"><em className="mt-0.5 w-12 shrink-0 rounded-md bg-brand-500/15 py-0.5 text-center text-[11px] font-bold not-italic tracking-wider text-brand-300">{tag}</em>{t}</li>
              ))}
            </ul>
          </div>
        </Deck>
      </div>
    </section>
  );
}

/* ---------- Migracja ---------- */
export function Migration() {
  return (
    <section id="migracja" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <div className="eyebrow">Migracja</div>
          <h2 className="h2 mt-3">Przenosisz sklep<br className="hidden sm:block" /> w jeden dzień.</h2>
          <p className="lead">Przenosimy produkty, stany, zamówienia i ustawienia integracji. Twoje oferty działają przez cały czas przenosin.</p>
        </Reveal>
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-brand-500 via-brand-300 to-transparent md:block" />
          <Deck axis="x" className="grid gap-6 md:grid-cols-3">
            {[['1', 'Podłączasz konta', 'Allegro, Erli i sklep łączysz przez oficjalne logowanie. Bez podawania nam haseł.'], ['2', 'Importujemy dane', 'Produkty, stany i historia zamówień trafiają do Comro. Sprawdzasz, czy wszystko się zgadza.'], ['3', 'Sprzedajesz dalej', 'Przełączasz obsługę na Comro. Oferty i wysyłki działają bez przerwy.']].map(([n, a, b]) => (
              <div key={n} className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 font-display text-xl font-extrabold text-brand-500">{n}</div>
                <h3 className="mt-5 text-xl font-bold">{a}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{b}</p>
              </div>
            ))}
          </Deck>
        </div>
      </div>
    </section>
  );
}

/* ---------- Cennik ---------- */
export function Pricing() {
  const [orders, setOrders] = useState(800);
  const pro = orders <= 50 ? 0 : 79 + 0.15 * orders;
  const plans = [
    { n: 'Start', p: '0 zł', s: 'do 50 zamówień miesięcznie', f: ['Wszystkie integracje i funkcje', 'PriceMap i marketing automation', 'Faktury z KSeF i etykiety', 'Wsparcie mailowe'] },
    { n: 'Pro', p: '79 zł + 0,15 zł', s: 'za zamówienie, do 10 000 miesięcznie', f: ['Wszystko ze Start', 'Do 10 000 zamówień', 'Nielimitowani użytkownicy', 'Pomoc w migracji', 'Wsparcie w 12 h'], hot: true },
    { n: 'Firma', p: 'Wycena', s: 'powyżej 10 000 zamówień', f: ['Wszystko z Pro', 'Dedykowany opiekun', 'SLA i wsparcie w 4 h', 'Własne integracje'] },
  ];
  return (
    <section id="cennik" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_440px]">
          <Reveal>
            <div className="eyebrow">Cennik</div>
            <h2 className="h2 mt-3">Płacisz za skalę,<br className="hidden sm:block" /> nie za moduły.</h2>
            <p className="lead">Wszystkie funkcje w każdym planie i nielimitowani użytkownicy. Bez umowy, rezygnujesz, kiedy chcesz.</p>
          </Reveal>
          <Reveal delay={120} className="rounded-3xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between text-sm"><span className="text-slate-600">Zamówień miesięcznie</span><span className="font-display text-lg font-extrabold">{orders.toLocaleString('pl-PL')}</span></div>
            <input type="range" min="0" max="10000" step="50" value={orders} onChange={(e) => setOrders(+e.target.value)} aria-label="Liczba zamówień miesięcznie" className="range mt-3 w-full" style={{ '--v': `${orders / 100}%` }} />
            <div className="mt-4 flex items-end justify-between"><span className="text-sm text-slate-600">Szacowany koszt</span><span className="font-display text-3xl font-extrabold">{pro.toLocaleString('pl-PL', { maximumFractionDigits: 2 })} zł <span className="font-sans text-sm font-medium text-slate-500">netto/mies.</span></span></div>
          </Reveal>
        </div>
        <Deck axis="x" className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.n} className={`relative flex flex-col rounded-3xl p-8 ${p.hot ? 'bg-navy-900 text-white shadow-2xl shadow-navy-900/25' : 'border border-slate-200 bg-white'}`}>
              {p.hot && <span className="absolute -top-3 left-8 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">Najczęściej wybierany</span>}
              <div className={`text-sm font-semibold ${p.hot ? 'text-brand-300' : 'text-slate-500'}`}>{p.n}</div>
              <div className="mt-2 font-display text-3xl font-extrabold tracking-tight">{p.p}</div>
              <div className={`text-sm ${p.hot ? 'text-slate-300' : 'text-slate-500'}`}>{p.s}</div>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.f.map((x) => <li key={x} className="flex gap-2.5"><span className="text-brand-500"><Icon n="check" className="h-4 w-4" /></span>{x}</li>)}
              </ul>
              <a href="#beta" className={`btn mt-8 w-full ${p.hot ? 'bg-brand-500 text-white hover:bg-brand-600' : 'border border-slate-200 hover:border-brand-300 hover:bg-brand-50'}`}>Dołącz do bety</a>
            </div>
          ))}
        </Deck>
        <p className="mt-6 text-center text-xs text-slate-500">Ceny netto, do doliczenia 23% VAT. Cennik może się zmienić przed startem płatnej wersji.</p>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
const faq = [
  ['Czy Comro już działa?', 'Trwa zamknięta beta. Zapisz się, a odezwiemy się, gdy zwolni się miejsce dla kolejnych sklepów.'],
  ['Ile to kosztuje?', 'Do 50 zamówień miesięcznie nie płacisz nic. Powyżej planujemy 79 zł netto miesięcznie i 0,15 zł za zamówienie. Cennik może się zmienić przed startem płatnej wersji.'],
  ['Czy przeniosę dane z obecnego systemu?', 'Tak. Pomagamy przenieść produkty, stany magazynowe, zamówienia i ustawienia integracji, a Twoje oferty działają w trakcie przenosin.'],
  ['Jak Comro zmienia ceny na Allegro?', 'Przez oficjalne API Allegro i tylko w granicach, które ustawisz: minimalna marża i maksymalna obniżka.'],
  ['Gdzie są przechowywane moje dane?', 'Na serwerach w Unii Europejskiej. Z każdym sklepem podpisujemy umowę powierzenia danych.'],
];
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal>
          <div className="eyebrow">Pytania</div>
          <h2 className="h2 mt-3">Zanim zapytasz.</h2>
        </Reveal>
        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {faq.map(([q, a], i) => (
            <li key={q}>
              <h3><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-5 text-left">
                <span className={`text-lg font-bold transition-colors ${open === i ? 'text-ink' : 'text-slate-500'}`}>{q}</span>
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition ${open === i ? 'rotate-45 border-brand-500 bg-brand-500 text-white' : 'border-slate-300 text-slate-500'}`}>+</span>
              </button></h3>
              <div className={`grid transition-all duration-500 ease-out ${open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden"><p className="pb-6 leading-relaxed text-slate-600">{a}</p></div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Zapis do bety ---------- */
export function Beta() {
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
    <section id="beta" className="pb-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(244,117,33,0.22),transparent_60%)]" />
          <div className="relative grid items-center lg:grid-cols-2">
            <div className="px-6 py-14 sm:px-14 sm:py-20">
              <h2 className="h2">Zacznij sprzedawać<br className="hidden sm:block" /> <span className="text-brand-500">pod kontrolą.</span></h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-300">Zapisz się do zamkniętej bety. Pierwsze sklepy dostają Comro za darmo w zamian za opinie, a dane z obecnego systemu przenosimy za Ciebie.</p>
              {state === 'done' ? (
                <div className="mt-8 rounded-2xl bg-white/10 p-6 text-lg font-semibold">Dzięki! Odezwiemy się, gdy beta ruszy.</div>
              ) : (
                <form onSubmit={submit} className="mt-8 max-w-md space-y-3">
                  <input required type="email" name="email" placeholder="Twój e-mail" className="w-full rounded-xl border-0 px-4 py-3.5 text-ink" />
                  <input name="shop" placeholder="Adres sklepu lub konta Allegro (opcjonalnie)" className="w-full rounded-xl border-0 px-4 py-3.5 text-ink" />
                  <input type="text" name="website" tabIndex="-1" autoComplete="off" className="hidden" />
                  <label className="flex gap-2 text-xs text-slate-400"><input required type="checkbox" name="consent" value="1" className="mt-0.5" />Zgadzam się na kontakt w sprawie bety Comro. Możesz wycofać zgodę w każdej chwili.</label>
                  <button disabled={state === 'sending'} className="btn w-full bg-brand-500 py-3.5 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600">{state === 'sending' ? 'Wysyłanie…' : 'Zapisz mnie do bety'}</button>
                  {state === 'error' && <p className="text-sm text-rose-200">Nie udało się zapisać. Spróbuj ponownie za chwilę.</p>}
                </form>
              )}
            </div>
            <div className="relative order-first h-56 lg:order-none lg:h-full lg:min-h-[460px]"><LogoScene fixed /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Stopka ---------- */
export function Footer() {
  return (
    <footer className="bg-navy-900 pt-16 text-slate-400">
      <div className="container-x grid gap-10 pb-12 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <img src="/logo-ciemne.svg" alt="Comro" className="h-9 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">Cały handel. Pod kontrolą. Zamówienia, magazyn, ceny i klienci z Allegro, Erli i Twojego sklepu w jednym panelu.</p>
        </div>
        <div>
          <div className="text-sm font-bold text-white">Produkt</div>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[['Funkcje', '#funkcje'], ['Integracje', '#integracje'], ['PriceMap', '#pricemap'], ['Cennik', '#cennik']].map(([l, h]) => <li key={l}><a href={h} className="transition hover:text-white">{l}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="text-sm font-bold text-white">Start</div>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[['Migracja', '#migracja'], ['Dołącz do bety', '#beta']].map(([l, h]) => <li key={l}><a href={h} className="transition hover:text-white">{l}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6"><div className="container-x text-xs">© {new Date().getFullYear()} Comro · comro.pl</div></div>
    </footer>
  );
}
