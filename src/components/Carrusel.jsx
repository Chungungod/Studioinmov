import { useEffect, useState } from 'react';

// Carrusel discreto: las fotos se funden una en otra cada `intervalo` ms.
// Se pausa al pasar el mouse o enfocar los puntos, y no se mueve solo
// si la persona pidió reducir el movimiento en su sistema.
// `fotos` puede ser una lista de direcciones o de { src, alt, posicion }.
// `intervalo`: cuánto se queda cada foto (ms). `transicion`: cuánto dura el fundido (ms).
// Cada foto se descarga recién cuando le toca o le está por tocar, así el
// carrusel no hace más lenta la carga de la página aunque tenga muchas fotos.
export default function Carrusel({ fotos: lista, alt = '', intervalo = 5000, transicion = 1200, className = '' }) {
  const fotos = lista.map((f) => (typeof f === 'string' ? { src: f, alt } : f));
  const [elegida, setActual] = useState(0);
  const actual = fotos.length ? elegida % fotos.length : 0;
  const [pausado, setPausado] = useState(false);
  const [cargadas, setCargadas] = useState(() => new Set([0, 1]));

  // Marca como necesarias la foto actual y la siguiente.
  useEffect(() => {
    const siguiente = (actual + 1) % Math.max(fotos.length, 1);
    setCargadas((c) => (c.has(actual) && c.has(siguiente) ? c : new Set([...c, actual, siguiente])));
  }, [actual, fotos.length]);

  useEffect(() => {
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (pausado || reducir || fotos.length < 2) return;
    const id = setInterval(() => setActual((i) => (i + 1) % fotos.length), intervalo);
    return () => clearInterval(id);
  }, [pausado, intervalo, fotos.length]);

  return (
    <div
      className={`carrusel ${className}`}
      style={{ '--transicion': `${transicion}ms` }}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      {fotos.map((f, i) => cargadas.has(i) && (
        <img
          key={f.src}
          src={f.src}
          alt={f.alt}
          style={f.posicion ? { objectPosition: f.posicion } : undefined}
          className={i === actual ? 'activa' : ''}
          aria-hidden={i !== actual}
        />
      ))}
      {fotos.length > 1 && (
        <div className="carrusel__puntos">
          {fotos.map((f, i) => (
            <button
              key={f.src}
              type="button"
              className={i === actual ? 'activo' : ''}
              aria-label={`Ver foto ${i + 1} de ${fotos.length}`}
              aria-current={i === actual}
              onClick={() => setActual(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
