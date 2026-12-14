// Secciones que se administran desde el panel (/admin).
// Cada una define sus campos (para armar el formulario) y su contenido
// inicial, que es el que se muestra mientras Supabase no está configurado
// y el que se importa con el botón "Cargar contenido actual".
import { eventos, horarios, profesores, talleres, tarifas } from './contenido.js';
import { ilustracion, img } from './imagenes.js';
import { eventoVigente } from '../lib/eventos.js';

// Las fotos que vienen con el sitio se guardan como "local:nombre".
// Las que se suben desde el panel se guardan como URL completa.
const claveLocal = (url) => {
  const clave = Object.keys(img).find((k) => img[k] === url);
  return clave ? `local:${clave}` : url;
};
const claveIlustracion = (url) => Object.keys(ilustracion).find((k) => ilustracion[k] === url) || '';

export function resolverFoto(valor) {
  if (!valor) return '';
  if (valor.startsWith('local:')) return img[valor.slice(6)] || '';
  return valor;
}
export const resolverIlustracion = (clave) => ilustracion[clave] || '';

const opcionesIlustracion = [
  { valor: '', texto: 'Sin dibujo' },
  { valor: 'reformer', texto: 'Reformer' },
  { valor: 'bailarina', texto: 'Bailarina' },
  { valor: 'pilatesMat', texto: 'Pilates mat' },
];

export const secciones = [
  {
    id: 'talleres',
    titulo: 'Talleres',
    singular: 'taller',
    resumen: (d) => d.nombre,
    detalle: (d) => d.horario,
    campos: [
      { clave: 'nombre', etiqueta: 'Nombre del taller', tipo: 'texto', obligatorio: true, ayuda: 'También define la dirección de su página. Ej: "Danza moderna" → /talleres/danza-moderna' },
      { clave: 'tag', etiqueta: 'Etiqueta', tipo: 'texto', ayuda: 'Texto corto en mayúsculas sobre el título. Ej: DANZA' },
      { clave: 'resena', etiqueta: 'Descripción corta (tarjeta)', tipo: 'textoLargo', ayuda: 'Una o dos líneas.' },
      { clave: 'tituloDescripcion', etiqueta: 'Título de la descripción detallada', tipo: 'texto', ayuda: 'Ej: ¿qué es el pilates reformer? Si queda vacío, dice "sobre el taller".' },
      { clave: 'descripcion', etiqueta: 'Descripción detallada (bajo las fotos)', tipo: 'textoLargo', ayuda: 'Qué es, cómo es una clase, para quién es. Deja una línea en blanco entre párrafos. Si queda vacía, no se muestra.' },
      { clave: 'horario', etiqueta: 'Horario resumido (tarjeta)', tipo: 'texto', ayuda: 'Ej: Martes y jueves 18:15 – 19:30' },
      {
        clave: 'horarios', etiqueta: 'Horarios (página del taller)', tipo: 'filas', textoAgregar: 'Agregar día',
        subcampos: [
          { clave: 'dia', etiqueta: 'Día', tipo: 'texto', ayuda: 'Ej: LUNES' },
          { clave: 'horas', etiqueta: 'Horas', tipo: 'listaComas', ayuda: 'Separa con coma. Ej: 18:00 - 18:50, 19:00 - 19:50' },
        ],
      },
      { clave: 'profesores', etiqueta: 'Profesoras/es', tipo: 'lista', ayuda: 'Una por línea, escrito igual que en la pestaña Profesores, para mostrar su foto y biografía.' },
      { clave: 'sala', etiqueta: 'Sala', tipo: 'texto', ayuda: 'Ej: Sala de danza' },
      { clave: 'valor', etiqueta: 'Valor', tipo: 'texto', ayuda: 'Ej: Clase suelta $12.000 · 4 clases al mes $40.000' },
      { clave: 'agenda', etiqueta: 'Link de reserva en AgendaPro', tipo: 'texto', ayuda: 'Link directo al servicio en AgendaPro. Si queda vacío, se usa el link general del estudio.' },
      { clave: 'fotos', etiqueta: 'Fotos', tipo: 'fotos', ayuda: 'Con más de una foto, se muestran en carrusel.' },
    ],
    inicial: () => talleres.map(({ foto, fotos, ...t }) => ({ ...t, fotos: (fotos?.length ? fotos : [foto]).map(claveLocal) })),
  },
  {
    id: 'profesores',
    titulo: 'Profesores',
    singular: 'profesor/a',
    resumen: (d) => d.nombre,
    detalle: (d) => (d.tags || []).join(' · '),
    campos: [
      { clave: 'nombre', etiqueta: 'Nombre', tipo: 'texto', obligatorio: true },
      { clave: 'tags', etiqueta: 'Disciplinas', tipo: 'lista', ayuda: 'Una por línea. Ej: YOGA' },
      { clave: 'bio', etiqueta: 'Biografía', tipo: 'textoLargo', ayuda: 'Formación, experiencia y lo que la mueve, en 2–3 líneas.' },
      { clave: 'clases', etiqueta: 'Clases que dicta', tipo: 'lista', ayuda: 'Una por línea. Ej: Yoga · Mar y Jue 18:15' },
      { clave: 'foto', etiqueta: 'Foto', tipo: 'foto' },
    ],
    inicial: () => profesores.map((p) => ({ ...p, foto: claveLocal(p.foto) })),
  },
  {
    id: 'horarios',
    titulo: 'Horarios',
    singular: 'bloque de horarios',
    resumen: (d) => d.titulo,
    detalle: (d) => `${(d.filas || []).length} filas`,
    campos: [
      { clave: 'titulo', etiqueta: 'Título del bloque', tipo: 'texto', obligatorio: true, ayuda: 'Ej: pilates reformer' },
      { clave: 'ilustracion', etiqueta: 'Dibujo junto al título', tipo: 'opciones', opciones: opcionesIlustracion },
      {
        clave: 'filas', etiqueta: 'Clases', tipo: 'filas', textoAgregar: 'Agregar día',
        subcampos: [
          { clave: 'estilo', etiqueta: 'Estilo (opcional)', tipo: 'texto', ayuda: 'Ej: MODERNA' },
          { clave: 'dia', etiqueta: 'Día', tipo: 'texto', ayuda: 'Ej: LUNES' },
          { clave: 'horas', etiqueta: 'Horas', tipo: 'listaComas', ayuda: 'Separa con coma. Ej: 18:00 - 18:50, 19:00 - 19:50' },
        ],
      },
    ],
    inicial: () => [
      ...horarios.bloques.map((b) => ({ titulo: b.titulo, ilustracion: claveIlustracion(b.ilustracion), filas: b.filas })),
      { titulo: 'yoga', ilustracion: '', filas: horarios.yoga },
      { titulo: 'otros talleres', ilustracion: '', filas: horarios.otros },
    ],
  },
  {
    id: 'tarifas_planes',
    titulo: 'Tarifas reformer',
    singular: 'plan',
    resumen: (d) => `${d.nombre} — ${d.precio}`,
    detalle: (d) => d.tipo,
    campos: [
      { clave: 'tipo', etiqueta: 'Tipo', tipo: 'texto', ayuda: 'Ej: MENSUAL · 1 VEZ POR SEMANA' },
      { clave: 'nombre', etiqueta: 'Nombre del plan', tipo: 'texto', obligatorio: true },
      { clave: 'precio', etiqueta: 'Precio', tipo: 'texto', ayuda: 'Ej: $50.000' },
      { clave: 'detalle', etiqueta: 'Detalle', tipo: 'texto', ayuda: 'Ej: $12.500 por clase.' },
      { clave: 'regalo', etiqueta: 'Regalo (opcional)', tipo: 'texto' },
      { clave: 'destacado', etiqueta: 'Destacar este plan', tipo: 'siNo' },
    ],
    inicial: () => tarifas.reformer,
  },
  {
    id: 'tarifas_grupos',
    titulo: 'Otras tarifas',
    singular: 'grupo de tarifas',
    resumen: (d) => d.titulo,
    detalle: (d) => `${(d.filas || []).length} precios`,
    campos: [
      { clave: 'titulo', etiqueta: 'Título', tipo: 'texto', obligatorio: true, ayuda: 'Ej: danza' },
      { clave: 'nota', etiqueta: 'Nota', tipo: 'texto' },
      {
        clave: 'filas', etiqueta: 'Precios', tipo: 'filas', textoAgregar: 'Agregar precio',
        subcampos: [
          { clave: 'nombre', etiqueta: 'Plan', tipo: 'texto' },
          { clave: 'precio', etiqueta: 'Precio', tipo: 'texto' },
        ],
      },
    ],
    inicial: () => tarifas.grupos,
  },
  {
    id: 'eventos',
    titulo: 'Eventos',
    singular: 'evento',
    resumen: (d) => d.titulo,
    detalle: (d) => (eventoVigente(d) ? d.fecha : `${d.fecha || ''} · ya pasó (no se muestra)`),
    campos: [
      { clave: 'titulo', etiqueta: 'Título', tipo: 'texto', obligatorio: true },
      { clave: 'inicio', etiqueta: 'Día del evento', tipo: 'fecha', ayuda: 'Pasada esta fecha, el evento se oculta solo. Déjalo vacío si aún no hay fecha.' },
      { clave: 'fin', etiqueta: 'Último día (solo si dura varios días)', tipo: 'fecha', ayuda: 'Ej: una formación de abril a junio: aquí va el último día.' },
      { clave: 'fecha', etiqueta: 'Fecha como se lee en el sitio', tipo: 'texto', ayuda: 'Ej: SÁBADO 5 DE DICIEMBRE · 18:00' },
      { clave: 'detalle', etiqueta: 'Descripción', tipo: 'textoLargo' },
      { clave: 'datos', etiqueta: 'Datos prácticos', tipo: 'texto', ayuda: 'Valor, lugar, cómo inscribirse' },
      { clave: 'cta', etiqueta: 'Texto del botón', tipo: 'texto', ayuda: 'Ej: Inscribirme' },
      { clave: 'link', etiqueta: 'Link del botón', tipo: 'texto', ayuda: 'Ej: https://www.instagram.com/...' },
      { clave: 'foto', etiqueta: 'Foto', tipo: 'foto' },
    ],
    inicial: () => eventos.map((e) => ({ ...e, foto: claveLocal(e.foto) })),
  },
];

// Convierte un nombre en dirección: "Danzas africanas" → "danzas-africanas".
export const slug = (texto = '') => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const seccionPorId = Object.fromEntries(secciones.map((s) => [s.id, s]));
