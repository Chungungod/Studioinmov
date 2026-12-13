// Garabatos estilo pizarra, dibujados como trazos a mano (sin relleno).
// Se pintan con el color del texto (currentColor), así que se tiñen con CSS.
const trazos = {
  destello: { caja: '0 0 100 100', d: ['M50 8 C52 34 64 47 92 50 C64 53 52 66 50 92 C48 66 36 53 8 50 C36 47 48 34 50 8 Z'] },
  asterisco: { caja: '0 0 100 100', d: ['M51 12 C49 38 50 62 49 88', 'M18 30 C38 42 60 56 82 70', 'M82 28 C62 42 40 56 19 71'] },
  corazon: { caja: '0 0 100 100', d: ['M50 84 C22 64 6 44 20 27 C32 13 47 20 50 35 C53 20 68 13 80 27 C94 44 78 64 50 84'] },
  espiral: { caja: '0 0 100 100', d: ['M52 50 C52 44 60 44 60 51 C60 61 45 63 41 52 C36 38 57 30 67 41 C79 54 66 75 47 75 C25 75 16 51 27 34 C38 17 66 15 81 29'] },
  estrella: { caja: '0 0 100 100', d: ['M50 10 L61 38 L91 39 L67 57 L76 87 L50 70 L24 87 L33 57 L9 39 L39 38 Z'] },
  rayitas: { caja: '0 0 100 100', d: ['M22 72 C17 66 12 61 6 55', 'M42 62 C41 52 39 44 36 34', 'M64 66 C68 58 72 51 78 44'] },
  ondas: { caja: '0 0 160 40', d: ['M5 24 C18 6 30 6 40 22 C50 38 63 38 75 21 C87 4 100 4 112 21 C124 38 138 37 155 14'] },
  circulo: { caja: '0 0 200 80', d: ['M150 13 C110 2 42 6 17 29 C-2 48 38 74 100 74 C162 74 197 57 187 34 C179 17 141 8 96 11'] },
  subrayado: { caja: '0 0 200 20', d: ['M4 14 C40 6 82 16 121 9 C150 4 178 6 196 12'] },
  puntos: { caja: '0 0 100 30', d: ['M10 16 L11 15', 'M38 13 L39 13', 'M66 16 L67 15', 'M92 13 L93 13'] },
};

// Estos se estiran al ancho del texto que acompañan.
const estirable = new Set(['circulo', 'subrayado']);

export function Garabato({ tipo, className = '', style }) {
  const t = trazos[tipo];
  if (!t) return null;
  return (
    <svg className={`garabato garabato--${tipo} ${className}`} viewBox={t.caja} style={style}
      aria-hidden="true" focusable="false" preserveAspectRatio={estirable.has(tipo) ? 'none' : undefined}>
      {t.d.map((d) => <path key={d} d={d} pathLength="1" vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
}

// Encierra un texto en un círculo hecho a mano.
export function Encerrado({ children }) {
  return (
    <span className="encerrado">
      {children}
      <Garabato tipo="circulo" className="encerrado__circulo" />
    </span>
  );
}

// Garabatos sueltos del fondo: [tipo, distancia desde arriba (px), lado, % desde el borde, tamaño (px), giro (°), color].
export const garabatosFondo = [
  ['destello', 180, 'izq', 2, 34, 0, 'teal'],
  ['ondas', 420, 'der', 1.5, 90, -12, 'rosa'],
  ['espiral', 760, 'izq', 1.5, 54, 10, 'rosa'],
  ['asterisco', 1060, 'der', 2.5, 32, 15, 'teal'],
  ['corazon', 1400, 'izq', 2.5, 36, -10, 'rosa'],
  ['rayitas', 1700, 'der', 2, 46, 20, 'teal'],
  ['estrella', 1980, 'izq', 2, 38, -8, 'teal'],
  ['ondas', 2300, 'izq', 1, 90, 8, 'teal'],
  ['destello', 2600, 'der', 2.5, 30, 0, 'rosa'],
  ['espiral', 2900, 'der', 1.5, 52, -20, 'teal'],
  ['corazon', 3250, 'der', 2.5, 34, 12, 'rosa'],
  ['asterisco', 3550, 'izq', 2.5, 30, -15, 'rosa'],
  ['estrella', 3900, 'der', 2, 36, 10, 'teal'],
  ['rayitas', 4200, 'izq', 2, 44, -25, 'teal'],
];
