// Notas escritas "a mano" con flechas, como en las piezas de Instagram del estudio.

// Flecha curva dibujada a mano. Por defecto apunta hacia arriba a la derecha;
// `hacia` la gira: 'arriba-der', 'arriba-izq', 'abajo-der' o 'abajo-izq'.
export function Flecha({ hacia = 'arriba-der', className = '' }) {
  return (
    <svg className={`flecha flecha--${hacia} ${className}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d="M14 90 C 17 66, 34 36, 80 17" pathLength="1" />
      <path d="M62 9 C 69 12, 76 15, 82 17 C 78 23, 75 29, 72 36" pathLength="1" />
    </svg>
  );
}

// Texto manuscrito con flecha opcional antes o después.
export function Nota({ children, hacia, flechaAntes = false, className = '', decorativa = false }) {
  const flecha = hacia ? <Flecha hacia={hacia} /> : null;
  return (
    <span className={`nota ${className}`} aria-hidden={decorativa || undefined}>
      {flechaAntes && flecha}
      <span className="nota__texto">{children}</span>
      {!flechaAntes && flecha}
    </span>
  );
}
