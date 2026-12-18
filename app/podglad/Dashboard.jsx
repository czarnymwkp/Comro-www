export default function Dashboard() {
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
              <span className="font-semibold text-brand-700"><span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-brand-500 align-middle" />PriceMap</span>
              <span className="text-slate-500">aktualizacja 2 min temu</span>
            </div>
            <div className="mt-2 text-sm">Słuchawki X200: konkurent obniżył cenę do <b>149,00 zł</b>. Ustawiono <b>148,49 zł</b> (marża 18%, min. 15%).</div>
          </div>
        </div>
      </div>
    </div>
  );
}
