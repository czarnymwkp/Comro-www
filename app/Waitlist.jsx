'use client';
import { useState } from 'react';

export default function Waitlist() {
  const [state, setState] = useState('idle');
  async function submit(e) {
    e.preventDefault();
    setState('sending');
    try {
      const r = await fetch('/beta.php', { method: 'POST', body: new FormData(e.target) });
      setState(r.ok ? 'done' : 'error');
    } catch { setState('error'); }
  }
  if (state === 'done') {
    return <p className="mt-8 rounded-2xl bg-white/10 px-6 py-4 font-semibold" role="status">Zapisane. Napiszemy, gdy ruszymy.</p>;
  }
  return (
    <form onSubmit={submit} className="mt-8 w-full max-w-md text-left">
      <label htmlFor="wl-email" className="block text-sm font-semibold text-slate-200">Daj znać, gdy ruszycie</label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input id="wl-email" required type="email" name="email" autoComplete="email" placeholder="Twój e-mail" className="min-w-0 flex-1 rounded-xl border-0 px-4 py-3 text-ink" />
        <button disabled={state === 'sending'} className="btn bg-brand-500 text-white hover:bg-brand-600 disabled:opacity-60">{state === 'sending' ? 'Zapisuję…' : 'Powiadom mnie'}</button>
      </div>
      <input type="text" name="website" tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="mt-3 flex gap-2 text-xs leading-relaxed text-slate-400">
        <input required type="checkbox" name="consent" value="1" className="mt-0.5" />
        <span>Zgadzam się na jednorazową wiadomość o starcie Comro. Szczegóły w <a href="/polityka-prywatnosci/" className="underline hover:text-white">polityce prywatności</a>.</span>
      </label>
      {state === 'error' && <p className="mt-3 text-sm text-rose-300" role="alert">Nie udało się zapisać adresu. Sprawdź połączenie i spróbuj jeszcze raz.</p>}
    </form>
  );
}
