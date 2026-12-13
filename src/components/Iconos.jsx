// Íconos de línea propios (sin librerías externas).
const trazos = {
  telefono: <><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5h2" /></>,
  calendario: <><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  reloj: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2.5" /></>,
  polera: <path d="M8 3c0 3 1.5 5 4 5s4-2 4-5M8 3L4 6l1.5 4H7v11h10V10h1.5L20 6l-4-3" />,
  corazon: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />,
  hoja: <path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15zM5 19l8-8" />,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" /></>,
  whatsapp: <><path d="M3.6 20.4l1.2-4.1A8.6 8.6 0 1 1 8 19.3z" /><path d="M9.2 7.9c-.6 0-1.1.7-1 1.5.3 3.1 3.3 6 6.4 6.3.8.1 1.4-.4 1.5-1l.1-.6-2.1-1-1 .9c-1.2-.5-2.2-1.5-2.7-2.7l.9-1-1-2.1z" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  cerrar: <path d="M6 6l12 12M18 6L6 18" />,
};

export function Icono({ nombre, tamano = 24, grosor = 1.7 }) {
  return (
    <svg aria-hidden="true" width={tamano} height={tamano} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round">
      {trazos[nombre]}
    </svg>
  );
}

export function Estrella({ tamano = 18 }) {
  return (
    <svg aria-hidden="true" width={tamano} height={tamano} viewBox="0 0 24 24" fill="#C98B5E">
      <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z" />
    </svg>
  );
}
