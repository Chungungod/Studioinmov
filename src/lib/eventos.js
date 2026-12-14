// Fechas de los eventos.
// Cada evento puede tener "inicio" y "fin" en formato AAAA-MM-DD.
// - Un evento se oculta solo cuando ya pasó su último día ("fin", o "inicio" si no tiene fin).
// - Un evento sin fechas se muestra siempre (útil para "fecha por confirmar").

const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

// Fecha de hoy en la hora local de quien visita, como AAAA-MM-DD.
function hoy() {
  const d = new Date();
  const dos = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}

const valida = (f) => typeof f === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(f);

// ¿Sigue vigente? (el último día cuenta completo)
export function eventoVigente(e) {
  const ultimo = valida(e.fin) ? e.fin : valida(e.inicio) ? e.inicio : null;
  return !ultimo || ultimo >= hoy();
}

// Eventos vigentes, ordenados por fecha de inicio (los sin fecha, al final).
export function eventosVigentes(lista) {
  const clave = (e) => (valida(e.inicio) ? e.inicio : '9999-99-99');
  return lista.filter(eventoVigente).sort((a, b) => clave(a).localeCompare(clave(b)));
}

// Día y mes para la cajita de calendario: { dia: '05', mes: 'DIC' } o "pronto".
export function cajaFecha(e) {
  if (!valida(e.inicio)) return { dia: '··', mes: 'PRONTO' };
  const [, m, d] = e.inicio.split('-');
  return { dia: d, mes: MESES[Number(m) - 1] };
}
