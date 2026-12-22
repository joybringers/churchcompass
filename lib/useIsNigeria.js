'use client';
import { useEffect, useState } from 'react';

// True when the server says the visitor is in Nigeria (by IP address, not by browser time zone).
// Starts false (shows the default UK pricing) and updates once the answer arrives.
export default function useIsNigeria() {
  const [isNigeria, setIsNigeria] = useState(false);
  useEffect(() => {
    let live = true;
    fetch('/api/geo', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (live && d) setIsNigeria(!!d.isNigeria); })
      .catch(() => {});
    return () => { live = false; };
  }, []);
  return isNigeria;
}
