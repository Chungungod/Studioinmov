import { useEffect, useRef, useState } from 'react';

// Galería para las páginas de detalle (talleres y salas):
// - la foto grande avanza sola (fundido) hasta que la persona elige una;
// - las miniaturas de abajo permiten elegir la foto;
// - al hacer clic en la foto grande se abre en pantalla completa,
//   con flechas (también del teclado) y Esc o clic afuera para cerrar.
export default function Galeria({ fotos, alt = '', intervalo = 5000 }) {
  const [actual, setActual] = useState(0);
  const [auto, setAuto] = useState(true);
  const [pausado, setPausado] = useState(false);
  const [ampliada, setAmpliada] = useState(false);
  const dialogo = useRef(null);
  const total = fotos.length;

  // Avance automático hasta que la persona toca algo.
  useEffect(() => {
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!auto || pausado || ampliada || reducir || total < 2) return;
    const id = setInterval(() => setActual((i) => (i + 1) % total), intervalo);
    return () => clearInterval(id);
  }, [auto, pausado, ampliada, intervalo, total]);

  // Abre y cierra el visor (elemento <dialog> nativo: Esc lo cierra solo).
  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (ampliada && !d.open) d.showModal();
    if (!ampliada && d.open) d.close();
  }, [ampliada]);

  const elegir = (i) => { setAuto(false); setActual((i + total) % total); };
  const nombre = (i) => `${alt} — foto ${i + 1} de ${total}`;

  const teclas = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); elegir(actual + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); elegir(actual - 1); }
  };

  if (!total) return null;

  return (
    <div className="galeria">
      <button
        type="button"
        className="galeria__principal carrusel foto-redondeada"
        onClick={() => { setAuto(false); setAmpliada(true); }}
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
        aria-label={`Ampliar ${nombre(actual)}`}
      >
        {fotos.map((src, i) => (
          <img key={src} src={src} alt="" className={i === actual ? 'activa' : ''} loading={i === 0 ? 'eager' : 'lazy'} />
        ))}
        <span className="galeria__ampliar" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
        </span>
      </button>

      {total > 1 && (
        <div className="galeria__miniaturas">
          {fotos.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`galeria__miniatura${i === actual ? ' activa' : ''}`}
              onClick={() => elegir(i)}
              aria-label={`Ver ${nombre(i)}`}
              aria-current={i === actual}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogo}
        className="visor"
        aria-label={`Fotos: ${alt}`}
        onClose={() => setAmpliada(false)}
        onKeyDown={teclas}
        onClick={(e) => { if (e.target === e.currentTarget) setAmpliada(false); }}
      >
        {ampliada && (
          <>
            <img className="visor__foto" src={fotos[actual]} alt={nombre(actual)} />
            <button type="button" className="visor__cerrar" onClick={() => setAmpliada(false)} aria-label="Cerrar">×</button>
            {total > 1 && (
              <>
                <button type="button" className="visor__flecha visor__flecha--ant" onClick={() => elegir(actual - 1)} aria-label="Foto anterior">‹</button>
                <button type="button" className="visor__flecha visor__flecha--sig" onClick={() => elegir(actual + 1)} aria-label="Foto siguiente">›</button>
                <p className="visor__contador">{actual + 1} / {total}</p>
              </>
            )}
          </>
        )}
      </dialog>
    </div>
  );
}
