'use client';
import { useEffect } from 'react';

// Zgłasza odsłonę do własnego licznika (bez cookies, bez IP)
export default function Hit() {
  useEffect(() => {
    try {
      const d = new FormData();
      d.append('p', location.pathname);
      d.append('r', document.referrer || '');
      navigator.sendBeacon('/hit.php', d);
    } catch {}
  }, []);
  return null;
}
