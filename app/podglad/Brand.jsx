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

export function BrandLogo({ name, className = 'h-10 w-10 rounded-xl' }) {
  if (brandImages[name]) return <img src={brandImages[name].src} alt="" className={`${className} ${brandImages[name].fit}`} />;
  if (brandIcons[name]) {
    return (
      <span className={`grid place-items-center ${className}`} style={{ background: `#${brandIcons[name].hex}14` }}>
        <svg viewBox="0 0 24 24" className="h-[80%] w-[80%]" fill={`#${brandIcons[name].hex}`} aria-hidden="true"><path d={brandIcons[name].path} /></svg>
      </span>
    );
  }
  if (name === 'KSeF') {
    return (
      <span className={`grid place-items-center bg-brand-50 text-brand-600 ${className}`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>
      </span>
    );
  }
  return <span className={`grid place-items-center bg-navy-900 text-sm font-extrabold text-white ${className}`}>{name[0]}</span>;
}

const paths = {
  cart: 'M3 4h2l2.4 11h10.2L20 7H6.2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  box: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6L6 18',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  doc: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4',
  truck: 'M2 6h11v10H2zM13 9h5l3 3v4h-8zM6.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  bell: 'M6 16v-5a6 6 0 1 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  refresh: 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5',
};
export const Icon = ({ n, className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[n]} /></svg>
);
