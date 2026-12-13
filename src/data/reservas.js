// Página "Cómo reservar": términos y condiciones del estudio.

export const pasos = [
  { icono: 'telefono', color: 'rosa', titulo: 'Ingresa a la plataforma', texto: 'Entra a AgendaPro con tu cuenta.' },
  { icono: 'calendario', color: 'oliva', titulo: 'Elige disciplina y horario', texto: 'Revisa los cupos disponibles de la semana.' },
  { icono: 'check', color: 'rosa', titulo: 'Confirma tu reserva', texto: 'Recibirás la confirmación de tu inscripción.' },
];

export const agendamientos = [
  'Para participar de una clase es necesario agendar previamente.',
  'Los cupos son limitados y están sujetos a disponibilidad.',
  'Te recomendamos reservar con anticipación para asegurar tu lugar.',
];

export const reagendar = {
  intro: 'Puedes reagendar tu clase desde AgendaPro, siempre que lo hagas dentro del plazo establecido y exista disponibilidad.',
  pasos: [
    'Ingresa a tu reserva.',
    'Selecciona la opción correspondiente.',
    'Elige un nuevo horario disponible.',
    'Puedes modificar una misma reserva hasta 2 veces.',
  ],
  plazo: 'Plazo para reagendar: 3 horas antes de cada clase.',
};

export const cancelaciones = {
  plazo: '3 horas antes de cada clase',
  fueraDePlazo: 'Las cancelaciones fuera de este plazo o la inasistencia sin aviso podrán considerarse como clase utilizada.',
  minimo: 'mínimo de 2 personas inscritas',
};

export const importante = [
  { icono: 'reloj', color: 'terracota', texto: 'Llega unos minutos antes de tu clase' },
  { icono: 'polera', color: 'oliva', texto: 'Ven con ropa cómoda y adecuada para el movimiento' },
  { icono: 'corazon', color: 'terracota', texto: 'Si es tu primera clase, cuéntaselo a tu profesora' },
  { icono: 'calendario', color: 'teal', texto: 'Respeta los horarios de inicio y término' },
  { icono: 'hoja', color: 'oliva', texto: 'Si no puedes asistir, recuerda cancelar o reagendar a tiempo' },
];

export const bloques = [
  {
    titulo: 'validez de los planes',
    items: [
      'Los planes son personales, intransferibles y no acumulables.',
      'La vigencia comienza a contar desde la fecha de inicio informada por la clienta al momento de la compra y no puede extenderse ni congelarse, salvo casos excepcionales de fuerza mayor (enfermedad con certificado médico, accidentes u otros debidamente acreditados).',
      'No se realizan devoluciones ni reembolsos por inasistencias o abandono del plan.',
    ],
  },
  {
    titulo: 'cambios y modificaciones',
    items: [
      'STUDIO INMOV se reserva el derecho de modificar horarios, instructores, planes o condiciones cuando sea necesario, comprometiéndose a notificar previamente a las alumnas por los canales oficiales.',
      'En caso de suspensión de una clase por causas ajenas a la alumnx, esta podrá ser reprogramada sin costo.',
      'En caso de contar con solo 1 persona inscrita, la clase podrá ser cancelada o reprogramada, avisando previamente a la persona.',
    ],
  },
  {
    titulo: 'responsabilidades de lxs alumnxs',
    items: [
      'Se recomienda llegar con al menos 10 minutos de anticipación a cada clase.',
      'STUDIO INMOV no se hace responsable por lesiones derivadas de un uso inadecuado de los equipos, de no seguir las indicaciones del instructor/a o de no informar condiciones médicas relevantes.',
      'Al inscribirse, la alumna declara estar en condiciones físicas y de salud aptas para realizar la actividad.',
    ],
  },
  {
    titulo: 'embarazo',
    parrafos: true,
    items: [
      'Si la alumna se encuentra embarazada, es de su plena responsabilidad informar a STUDIO INMOV antes de iniciar o continuar su práctica.',
      'Solo podrán participar mujeres con al menos 4 meses de embarazo y que presenten un certificado médico vigente que autorice la práctica de Pilates Reformer, Yoga y Danza.',
      'STUDIO INMOV no se responsabiliza por posibles complicaciones derivadas de la práctica en caso de que no se cumpla con esta condición o no se haya informado oportunamente.',
    ],
  },
];
