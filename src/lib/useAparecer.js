import { useEffect, useRef, useState } from 'react';

// Devuelve [ref, visible]: visible pasa a true la primera vez que el elemento
// entra en pantalla (y se queda así). Sin IntersectionObserver o con
// "reducir movimiento" activado, es true desde el comienzo.
export function useAparecer(umbral = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const sinAnimar = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || sinAnimar || !('IntersectionObserver' in window)) { setVisible(true); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: umbral });
    obs.observe(el);
    return () => obs.disconnect();
  }, [umbral]);

  return [ref, visible];
}
