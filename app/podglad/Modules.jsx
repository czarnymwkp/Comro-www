'use client';
import { useState } from 'react';
import Deck from './Deck';

const Chip = ({ c, children }) => <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${c}`}>{children}</span>;

function VisOrders() {
  const rows = [
    ['#48211', 'Allegro', 'Anna W.', '149,99 zł', 'Nowe', 'bg-sky-50 text-sky-700'],
    ['#48210', 'Sklep', 'Piotr K.', '89,00 zł', 'Opłacone', 'bg-emerald-50 text-emerald-700'],
    ['#48209', 'Erli', 'Ola M.', '214,50 zł', 'Do wysyłki', 'bg-brand-50 text-brand-700'],
    ['#48208', 'Temu', 'Jan S.', '39,99 zł', 'Wysłane', 'bg-slate-100 text-slate-600'],
  ];
  return (
    <Deck className="space-y-2">
      {rows.map((r, i) => (
        <div key={r[0]} className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-4 py-3 text-sm" style={{ animationDelay: `${i * 90}ms` }}>
          <div className="flex items-center gap-3"><span className="font-mono text-xs text-slate-400">{r[0]}</span><span className="font-semibold">{r[2]}</span></div>
          <div className="flex items-center gap-2"><Chip c="bg-navy-900 text-white">{r[1]}</Chip><span className="hidden w-20 text-right font-semibold sm:inline">{r[3]}</span><Chip c={r[5]}>{r[4]}</Chip></div>
        </div>
      ))}
    </Deck>
  );
}
function VisStock() {
  return (
    <Deck className="space-y-3">
      <div className="rounded-xl border border-slate-100 bg-white p-4 text-sm"><div className="font-semibold">Kubek ceramiczny 350 ml</div><div className="mt-1 text-xs text-slate-500">Sprzedany na Allegro · stan zmieniony wszędzie</div></div>
      {['Allegro', 'Erli', 'Sklep', 'Temu'].map((c, i) => (
        <div key={c} className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-4 py-3 text-sm" style={{ animationDelay: `${(i + 1) * 90}ms` }}>
          <span className="font-semibold">{c}</span><span><span className="text-slate-400 line-through">24 szt.</span> <span className="ml-2 font-bold text-brand-600">23 szt.</span></span>
        </div>
      ))}
    </Deck>
  );
}
function VisProducts() {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 text-sm">
      <div className="flex items-center justify-between"><div className="font-semibold">Słuchawki X200 Pro</div><Chip c="bg-brand-50 text-brand-700">AI</Chip></div>
      <div className="mt-4 space-y-2">
        {[92, 100, 84, 70].map((w, i) => <div key={i} className="anim-bar h-2.5 rounded bg-slate-100" style={{ width: `${w}%`, animationDelay: `${i * 120}ms` }} />)}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
        {['Allegro', 'Erli', 'Sklep'].map((c) => <div key={c} className="rounded-lg bg-cream py-2 font-semibold">{c} ✓</div>)}
      </div>
    </div>
  );
}
function VisShipping() {
  return (
    <div className="mx-auto max-w-xs rounded-xl border-2 border-dashed border-slate-300 bg-white p-5 font-mono text-xs">
      <div className="flex justify-between text-[11px] font-bold"><span>INPOST · PACZKOMAT</span><span>A</span></div>
      <div className="mt-3 text-slate-500">ODBIORCA</div><div className="font-sans text-sm font-semibold">Anna Wiśniewska</div><div>KRA01M · Kraków</div>
      <div className="mt-4 flex h-12 items-end gap-[2px]">{Array.from({ length: 46 }).map((_, i) => <div key={i} className="bg-ink" style={{ width: i % 3 ? 2 : 3, height: `${60 + ((i * 37) % 40)}%` }} />)}</div>
      <div className="mt-2 text-center tracking-widest">6200 1427 0911 3458</div>
    </div>
  );
}
function VisInvoice() {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 text-sm">
      <div className="flex items-center justify-between"><div className="font-bold">Faktura FV 1182/12/2026</div><Chip c="bg-emerald-50 text-emerald-700">KSeF ✓</Chip></div>
      <div className="mt-4 space-y-2 text-slate-600">
        <div className="flex justify-between"><span>Słuchawki X200 Pro</span><span>149,99 zł</span></div>
        <div className="flex justify-between"><span>Wysyłka InPost</span><span>12,99 zł</span></div>
        <div className="flex justify-between border-t border-slate-100 pt-2 font-bold text-ink"><span>Razem brutto</span><span>162,98 zł</span></div>
      </div>
      <div className="mt-4 text-xs text-slate-500">Wystawiona automatycznie po opłaceniu · przekazana do księgowości</div>
    </div>
  );
}
function VisPrice() {
  const rows = [['Twoja oferta', '148,49 zł', true], ['Sklep_Audio', '149,00 zł'], ['TechMarket', '152,90 zł'], ['ElektroDom', '159,00 zł']];
  return (
    <div>
    <Deck className="space-y-2">
      {rows.map(([n, p, me], i) => (
        <div key={n} className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${me ? 'border-brand-300 bg-brand-50' : 'border-slate-100 bg-white'}`} style={{ animationDelay: `${i * 90}ms` }}>
          <span className="flex items-center gap-3"><span className="text-xs text-slate-400">{i + 1}.</span><span className="font-semibold">{n}</span></span><span className={`font-bold ${me ? 'text-brand-700' : ''}`}>{p}</span>
        </div>
      ))}
    </Deck>
      <div className="pt-2 text-xs text-slate-500">Marża 18% · granica 15% · zmiana 2 min temu</div>
    </div>
  );
}
function VisMail() {
  const steps = [['Koszyk porzucony', '0 min'], ['Mail z przypomnieniem', '+1 h'], ['Kod -10%', '+24 h'], ['Zamówienie wróciło', '✓']];
  return (
    <div className="relative pl-6">
      <div className="absolute bottom-3 left-[9px] top-3 w-0.5 bg-brand-200" />
      <Deck className="space-y-3">
      {steps.map(([a, b], i) => (
        <div key={a} className="relative flex items-center justify-between rounded-xl border border-slate-100 bg-white px-4 py-3 text-sm" style={{ animationDelay: `${i * 120}ms` }}>
          <span className="absolute -left-[22px] h-3 w-3 rounded-full border-2 border-white bg-brand-500" />
          <span className="font-semibold">{a}</span><span className="text-xs text-slate-500">{b}</span>
        </div>
      ))}
      </Deck>
    </div>
  );
}

const modules = [
  { name: 'Zamówienia', tag: 'OMS', vis: VisOrders,
    text: 'Zamówienia z Allegro, Erli, Temu i Twojego sklepu trafiają na jedną listę. Statusy zmieniają się same, a Ty widzisz, co jest do zrobienia dziś.',
    problem: 'Każdy kanał ma swój panel. Przy większym ruchu łatwo przeoczyć zamówienie albo wysłać je dwa razy.',
    gain: 'Obsługujesz wszystkie zamówienia z jednego miejsca' },
  { name: 'Magazyn i stany', tag: 'WMS', vis: VisStock,
    text: 'Jeden katalog i jeden stan magazynowy dla wszystkich kanałów. Sprzedaż w jednym miejscu od razu zmienia ilość wszędzie.',
    problem: 'Produkt zszedł na Allegro, a w sklepie dalej wisi jako dostępny. Klient płaci za coś, czego nie masz.',
    gain: 'Nie sprzedajesz towaru, którego już nie ma' },
  { name: 'Produkty i oferty', tag: 'PIM', vis: VisProducts,
    text: 'Przygotowujesz produkt raz, a Comro wystawia go we wszystkich kanałach. AI pisze tytuły i opisy wyłącznie z danych z feedu.',
    problem: 'Opisy i parametry poprawiasz w każdym kanale osobno i po tygodniu nie wiesz, która wersja jest aktualna.',
    gain: 'Jedna karta produktu dla wszystkich kanałów' },
  { name: 'Wysyłki', tag: 'TMS', vis: VisShipping,
    text: 'Etykiety InPost, DPD i DHL generują się automatycznie, a numer przesyłki trafia do klienta i do kanału sprzedaży.',
    problem: 'Przepisujesz adresy do panelu kuriera i ręcznie wklejasz numery przesyłek. Jedna literówka i paczka błądzi.',
    gain: 'Nadajesz paczki bez przepisywania adresów' },
  { name: 'Faktury i KSeF', tag: 'ERP', vis: VisInvoice,
    text: 'Faktury i korekty wystawiają się po opłaceniu zamówienia i od razu trafiają do KSeF oraz do Twojej księgowości.',
    problem: 'Każde zamówienie to dokument do wystawienia i przepisania. Błąd w NIP-ie oznacza korektę.',
    gain: 'Dokumenty wystawiają się same' },
  { name: 'PriceMap', tag: 'Ceny', vis: VisPrice,
    text: 'Widzisz ceny konkurencji na Allegro na żywo. Ustawiasz zasady, a Comro samo zmienia ceny, pilnując minimalnej marży.',
    problem: 'Konkurent obniża cenę w nocy, a Ty rano tracisz pierwsze miejsce i sprzedaż całego dnia.',
    gain: 'Ceny reagują na rynek, marża zostaje pod kontrolą' },
  { name: 'Marketing automation', tag: 'CRM', vis: VisMail,
    text: 'Porzucone koszyki, prośby o opinię, powrót produktu na stan i newslettery z segmentami na danych z zamówień.',
    problem: 'Klienci kupują raz i znikają, a na ręczne kampanie nigdy nie ma czasu.',
    gain: 'Klienci wracają bez Twojej pracy' },
];

export default function Modules() {
  const [open, setOpen] = useState(0);
  const Vis = modules[open].vis;
  return (
    <section id="funkcje" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="max-w-3xl">
          <div className="eyebrow">Funkcje</div>
          <h2 className="mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">Zamiast sześciu paneli<br className="hidden sm:block" /> otwierasz jeden.</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">Comro obsługuje całą drogę zamówienia: od wystawienia oferty, przez magazyn i wysyłkę, aż po fakturę i powrót klienta.</p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {modules.map((m, i) => {
              const active = i === open;
              const MVis = m.vis;
              return (
                <li key={m.name}>
                  <h3>
                    <button onClick={() => setOpen(i)} aria-expanded={active} className="group flex w-full items-center justify-between py-5 text-left">
                      <span className="flex items-baseline gap-3">
                        <span className={`text-xl font-bold transition-colors sm:text-2xl ${active ? 'text-ink' : 'text-slate-400 group-hover:text-slate-600'}`}>{m.name}</span>
                        <em className={`not-italic text-xs font-bold tracking-wider ${active ? 'text-brand-600' : 'text-slate-400'}`}>{m.tag}</em>
                      </span>
                      <span className={`grid h-8 w-8 place-items-center rounded-full border transition ${active ? 'rotate-45 border-brand-500 bg-brand-500 text-white' : 'border-slate-300 text-slate-500'}`}>+</span>
                    </button>
                  </h3>
                  <div className={`grid transition-all duration-500 ease-out ${active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <p className="pb-4 leading-relaxed text-slate-600">{m.text}</p>
                      <div className="mb-6 rounded-2xl bg-cream p-5">
                        <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Problem</div>
                        <p className="mt-1 text-sm text-slate-600">{m.problem}</p>
                        <div className="mt-4 text-[11px] font-bold uppercase tracking-widest text-brand-600">Co zyskujesz z Comro</div>
                        <p className="mt-1 font-bold">{m.gain}</p>
                      </div>
                      <div className="mb-6 rounded-2xl bg-navy-900 p-4 lg:hidden"><MVis /></div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <div className="sticky top-28 overflow-hidden rounded-3xl bg-navy-900 p-8 shadow-2xl shadow-navy-900/20">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
              <div className="relative mb-5 flex items-center justify-between text-sm text-slate-300">
                <span className="font-semibold text-white">{modules[open].name}</span>
                <span className="text-xs">{open + 1} / {modules.length}</span>
              </div>
              <div key={open} className="relative min-h-[300px]"><Vis /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
