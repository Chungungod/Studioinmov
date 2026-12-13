import { useEffect, useRef, useState } from 'react';
import { movimientoRegala } from '../data/contenido.js';
import { Flecha } from './Notas.jsx';
import { Garabato } from './Garabatos.jsx';

// "El movimiento te regala": título al centro y una frase en cada esquina,
// con flechas que salen del título hacia cada frase.
// Mientras está en pantalla se anima en ciclo:
//   1. se dibuja (título, subrayado, flechas una a una y frases),
//   2. queda visible unos segundos,
//   3. festejo: el título late, el corazón late y saltan chispas,
//   4. se borra y vuelve a empezar.
const esquinas = [
  { lugar: 'ai', hacia: 'arriba-izq', orden: 0 },
  { lugar: 'ad', hacia: 'arriba-der', orden: 1 },
  { lugar: 'bi', hacia: 'abajo-izq', orden: 3 },
  { lugar: 'bd', hacia: 'abajo-der', orden: 2 },
];

// Tiempos del ciclo, en milisegundos desde que empieza a dibujarse.
const CICLO = { festejo: 6200, borrar: 7700, reiniciar: 8700 };

// Chispas del festejo: posición alrededor del título (%) y giro.
const chispas = [
  { x: 4, y: 8, giro: -20 }, { x: 50, y: -14, giro: 0 }, { x: 96, y: 6, giro: 15 },
  { x: -4, y: 78, giro: 10 }, { x: 104, y: 72, giro: -12 }, { x: 30, y: 112, giro: 25 }, { x: 72, y: 114, giro: -25 },
];

export default function MovimientoRegala() {
  const { titulo, frases } = movimientoRegala;
  const ref = useRef(null);
  const [enPantalla, setEnPantalla] = useState(false);
  const [fase, setFase] = useState('oculto'); // oculto | visible | festejo

  // ¿Está la sección en pantalla?
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setEnPantalla(true); return; }
    const obs = new IntersectionObserver(([e]) => setEnPantalla(e.isIntersecting), { threshold: 0.35 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Ciclo de la animación, solo mientras se ve.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setFase('visible'); return; }
    if (!enPantalla) { setFase('oculto'); return; }
    let timers = [];
    const ciclo = () => {
      setFase('visible');
      timers = [
        setTimeout(() => setFase('festejo'), CICLO.festejo),
        setTimeout(() => setFase('oculto'), CICLO.borrar),
        setTimeout(ciclo, CICLO.reiniciar),
      ];
    };
    // Un instante en "oculto" antes de empezar, para que se vea el dibujo desde cero.
    const inicio = setTimeout(ciclo, 150);
    return () => { clearTimeout(inicio); timers.forEach(clearTimeout); };
  }, [enPantalla]);

  const clases = ['contenedor', 'regala'];
  if (fase !== 'oculto') clases.push('regala--visible');
  if (fase === 'festejo') clases.push('regala--festejo');

  return (
    <section ref={ref} className={clases.join(' ')} aria-labelledby="regala-titulo">
      <h2 id="regala-titulo" className="regala__titulo">
        <span className="regala__texto">{titulo}</span>
        <Garabato tipo="asterisco" className="regala__deco regala__deco--asterisco" />
        <Garabato tipo="corazon" className="regala__deco regala__deco--corazon" />
        <Garabato tipo="subrayado" className="regala__subrayado" />
        {chispas.map((c, i) => (
          <Garabato key={i} tipo="destello" className="regala__chispa"
            style={{ left: `${c.x}%`, top: `${c.y}%`, '--giro': `${c.giro}deg`, '--n': i }} />
        ))}
      </h2>
      {esquinas.map((e, i) => frases[i] && (
        <div key={e.lugar} className={`regala__esquina regala__esquina--${e.lugar}`} style={{ '--orden': e.orden, '--i': i }}>
          <p className="regala__frase">{frases[i]}</p>
          <Flecha hacia={e.hacia} className="regala__flecha" />
        </div>
      ))}
    </section>
  );
}
