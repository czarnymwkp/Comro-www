'use client';
import { Children, cloneElement, useEffect, useRef, useState } from 'react';

// Karty startują złożone w talię (jedna na drugiej, lekko obrócone)
// i rozjeżdżają się na swoje miejsca, gdy sekcja wejdzie w widok.
export default function Deck({ children, axis = 'y', className = '', as: Tag = 'div' }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const items = Children.toArray(children);
  return (
    <Tag ref={ref} className={`deck deck-${axis} ${inView ? 'deck-in' : ''} ${className}`}>
      {items.map((child, i) =>
        cloneElement(child, {
          style: { ...(child.props.style || {}), '--i': i, '--r': `${(i % 2 ? 1 : -1) * (2 + i)}deg`, zIndex: items.length - i },
        }),
      )}
    </Tag>
  );
}

export function useInView(ref, threshold = 0.25) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}

// Pojedynczy blok wjeżdżający od dołu po wejściu w widok
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const inView = useInView(ref, 0.15);
  return <Tag ref={ref} className={`reveal ${inView ? 'reveal-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</Tag>;
}
