// Contenido de cada página. Los textos entre [corchetes] están pendientes.
import { fotosReformer, fotosSalaDanza, fotosSalaReformer, img, ilustracion } from './imagenes.js';

export const inicio = {
  titulo: ['el cuerpo', 'también', 'se expresa'],
  bajada: 'Un estudio pequeño y cálido en Ñuñoa para moverte a tu ritmo: grupos reducidos, profes cercanos y una sala hecha para habitar el movimiento.',
  // Parte de la bajada que aparece encerrada en un círculo hecho a mano.
  resaltar: 'a tu ritmo',
  claseDePrueba: '$7.000',
  disciplinas: [
    { tag: 'REFORMER · MAT', nombre: 'Pilates', foto: img.discPilates, fotos: fotosReformer, texto: 'Reformer en grupos de máximo 3 personas y mat en colchoneta: fuerza, postura y control.' },
    { tag: 'MODERNA · GUINEA · AFRO', nombre: 'Danzas', foto: img.discDanza, texto: 'Ritmo, técnica y expresión para todos los niveles.' },
    { tag: 'TODOS LOS NIVELES', nombre: 'Yoga', foto: img.discYoga, texto: '[Descripción breve de las clases de yoga.]' },
  ],
  testimonios: [
    { nombre: 'Magdalena', clase: 'Pilates reformer', texto: 'Me encanta!!! es un centro chiquitito pero es bacan!!! por que las clases son casi personalizadas!! […]' },
    { nombre: 'Olaya', clase: 'Pilates reformer', texto: 'he tenido varias experiencias con otros lugares, pero lejos me quedo acá […]' },
    { nombre: 'Tamara', clase: 'Pilates reformer', texto: 'me encantan las clases la profesora esta siempre atenta y el ambiente es maravilloso' },
  ],
  calificacion: '5.0 en AgendaPro · 5 reseñas',
  proximosEventos: [
    { dia: '05', mes: 'DIC', titulo: 'Danza de Guinea con Joela Spadaro', detalle: '18:00 · Multinivel, con percusión en vivo' },
    { dia: '06', mes: 'DIC', titulo: 'Recibe liviano el 2027', detalle: '10:30 a 13:00 · Movimiento, escritura y reiki' },
    { dia: '··', mes: 'PRONTO', titulo: 'Danzas afro peruanas con Roberto Calumani', detalle: 'Clase única de 2 horas · Invitado desde Lima' },
  ],
};

// Frases escritas "a mano" (tipografía Caveat), como en las piezas de Instagram.
// Bloque del inicio: título al centro y una frase en cada esquina (máximo 4).
export const movimientoRegala = {
  titulo: 'el movimiento te regala',
  frases: ['conexión contigo', 'confiar más en ti', 'desconectar de la rutina', 'te recuerda que eres capaz'],
};
// Frases sueltas en los márgenes del fondo (solo en pantallas anchas).
export const notasFondo = ['a tu ritmo', 'conexión contigo', 'confiar más en ti', 'desconectar de la rutina', 'te recuerda que eres capaz'];

export const biodanza = {
  kicker: 'NUESTRA MIRADA',
  titulo: 'biodanza: sanar a través de la danza',
  texto: 'En Studio INMOV la biodanza no es una clase más: es la idea que nos mueve. Creemos en la danza como un camino de sanación, y esa mirada acompaña cada clase de danza, pilates y yoga.',
  imagen: img.biodanza1,
  alt: 'Un grupo grande bailando biodanza, sonriendo y con los brazos en alto',
};

export const quienesSomos = {
  bajada: 'Un centro integral del movimiento en Ñuñoa: prácticas corporales conscientes, hechas para que te sientas en casa desde la primera clase.',
  historia: [
    '[Cómo y cuándo nació Studio INMOV, quién lo fundó y por qué.]',
    '[Qué buscan que viva cada persona que entra a la sala: la danza, el pilates y el yoga como formas de habitar y sanar el cuerpo.]',
  ],
  valores: [
    { titulo: 'grupos reducidos', texto: 'Clases pequeñas para que cada persona reciba atención y corrección.' },
    { titulo: 'cercanía', texto: 'Un espacio cálido donde nos conocemos por nombre.' },
    { titulo: 'movimiento consciente', texto: 'Moverse con presencia, a tu ritmo y sin competir.' },
  ],
};

export const horarios = {
  bloques: [
    {
      titulo: 'pilates reformer', ilustracion: ilustracion.reformer,
      filas: [
        { dia: 'LUNES', horas: ['10:00 - 10:50'] },
        { dia: 'MARTES', horas: ['18:30 - 19:20'] },
        { dia: 'MIÉRCOLES', horas: ['14:00 - 14:50'] },
        { dia: 'JUEVES', horas: ['18:00 - 18:50', '19:00 - 19:50'] },
        { dia: 'SÁBADO', horas: ['11:00 - 11:50', '12:00 - 12:50'] },
      ],
    },
    {
      titulo: 'danzas', ilustracion: ilustracion.bailarina,
      filas: [
        { estilo: 'MODERNA', dia: 'LUNES', horas: ['10:30 - 12:00'] },
        { estilo: 'AFRICANAS', dia: 'MARTES', horas: ['18:30'] },
        { dia: 'MIÉRCOLES', horas: ['11:00 - 12:00'] },
        { estilo: 'AFRO', dia: 'JUEVES', horas: ['12:00 - 13:30'] },
      ],
    },
    {
      titulo: 'pilates mat', ilustracion: ilustracion.pilatesMat,
      filas: [{ dia: 'JUEVES', horas: ['11:00 - 11:50'] }],
    },
  ],
  yoga: [
    { dia: 'MARTES', horas: ['18:15 - 19:30'] },
    { dia: 'JUEVES', horas: ['18:15 - 19:30'] },
  ],
  otros: [
    { estilo: 'ACROBACIA INFANTIL', dia: 'MIÉRCOLES', horas: ['17:00 - 18:00'] },
    { estilo: 'ACROBACIA ADULTOS', dia: 'ENERO', horas: ['Seminario'] },
    { estilo: 'KARATE', dia: 'VIERNES', horas: ['19:00'] },
  ],
};

// Cada taller tiene su propia página (/talleres/nombre-del-taller).
// "resena" va en la tarjeta; "descripcion" (más larga) en la página del taller.
// "profesores" debe usar el mismo nombre que en la lista de profesores.
// "agenda" es el link directo de AgendaPro; si queda vacío se usa el general.
const precioDanza = 'Clase suelta $12.000 · 4 clases al mes $40.000';
const precioMatYoga = 'Clase de prueba $7.000 · 4 clases al mes $26.000';

export const talleres = [
  { foto: img.discDanza, tag: 'DANZA', nombre: 'Danza moderna', resena: 'Técnica, expresión y creatividad para descubrir nuevas formas de moverte. Para todos los niveles.',
    horario: 'Lunes 10:30 – 12:00', horarios: [{ dia: 'LUNES', horas: ['10:30 - 12:00'] }],
    profesores: ['Belén Leiva'], sala: 'Sala de danza', valor: precioDanza },
  { foto: img.evento3, tag: 'DANZA', nombre: 'Danza afro', resena: 'Ritmo, energía y conexión con la música en danzas de raíz afro.',
    horario: 'Jueves 12:00 – 13:30', horarios: [{ dia: 'JUEVES', horas: ['12:00 - 13:30'] }],
    profesores: ['Celeste Solis'], valor: precioDanza },
  { foto: img.evento1, tag: 'DANZA', nombre: 'Danzas africanas', resena: 'Danzas de Guinea con su fuerza, su alegría y su relación con la percusión.',
    horario: 'Martes 18:30 · Miércoles 11:00 – 12:00', horarios: [{ dia: 'MARTES', horas: ['18:30'] }, { dia: 'MIÉRCOLES', horas: ['11:00 - 12:00'] }],
    profesores: ['Celeste Solis'], sala: 'Sala de danza', valor: precioDanza },
  { foto: img.discYoga, tag: 'CUERPO Y RESPIRACIÓN', nombre: 'Yoga', resena: 'Posturas, respiración y presencia para encontrar calma y equilibrio.',
    horario: 'Martes y jueves 18:15 – 19:30', horarios: [{ dia: 'MARTES', horas: ['18:15 - 19:30'] }, { dia: 'JUEVES', horas: ['18:15 - 19:30'] }],
    profesores: ['Karin De Pass'], sala: 'Sala de danza', valor: precioMatYoga },
  { foto: img.evento2, tag: 'PILATES', nombre: 'Pilates mat', resena: 'Fuerza, postura y control del centro del cuerpo, trabajando en colchoneta.',
    horario: 'Jueves 11:00 – 11:50', horarios: [{ dia: 'JUEVES', horas: ['11:00 - 11:50'] }],
    profesores: ['Celeste Solis'], sala: 'Sala de danza', valor: precioMatYoga },
  { foto: img.discPilates, fotos: fotosReformer, tag: 'PILATES · MÁX. 3 PERSONAS', nombre: 'Pilates reformer', resena: 'Trabajo en máquina con atención casi personalizada para fortalecer y alinear el cuerpo.',
    horario: 'Lunes a sábado', horarios: horarios.bloques[0].filas,
    tituloDescripcion: '¿qué es el pilates reformer?',
    descripcion: [
      'El reformer es la máquina que Joseph Pilates diseñó para llevar su método más allá de la colchoneta. Tiene un carro que se desliza sobre rieles, resortes que regulan la resistencia, una barra para apoyar los pies y correas para brazos y piernas. Cambiando los resortes, cada ejercicio puede ser más liviano o más intenso según lo que tu cuerpo necesite ese día.',
      'Se trabaja acostada, sentada, de rodillas o de pie, siempre desde el centro del cuerpo: abdomen, espalda y pelvis. Con la práctica ganas fuerza y estabilidad, mejoras tu postura, sueltas las articulaciones y tomas conciencia de cómo te mueves. Es un trabajo de bajo impacto, por eso sirve tanto para quien empieza como para quien busca un desafío mayor.',
      'En Studio INMOV las clases son de máximo 3 personas. Así la profe puede ajustar los resortes, corregir tu postura y adaptar cada ejercicio a ti, casi como una clase personalizada.',
    ].join('\n\n'),
    profesores: ['Celeste Solis', 'Pamela Guajardo'], sala: 'Sala reformer', valor: 'Clase de prueba $7.000 · clase suelta $14.000 · 4 clases al mes $50.000' },
  { foto: img.acrobaciaInfantil1, tag: 'NIÑAS Y NIÑOS', nombre: 'Acrobacia infantil', resena: 'Un espacio para que niñas y niños jueguen, se muevan y descubran la acrobacia. Una vez por semana.',
    horario: 'Miércoles 17:00 – 18:00', horarios: [{ dia: 'MIÉRCOLES', horas: ['17:00 - 18:00'] }],
    profesores: ['Yuri Gutierrez'], valor: '4 clases $35.000' },
  { foto: img.hero, tag: 'ADULTOS', nombre: 'Acrobacia adultos', resena: 'Fuerza, equilibrio y confianza en el propio cuerpo a través de la acrobacia.',
    horario: 'Seminario en enero', horarios: [{ dia: 'ENERO', horas: ['Seminario'] }],
    profesores: ['Yuri Gutierrez'], sala: 'Sala de danza', valor: '$10.000 la clase' },
  { foto: img.equipo, tag: 'ARTE MARCIAL', nombre: 'Karate', resena: 'Técnica, disciplina y concentración a través de un arte marcial.',
    horario: 'Viernes 19:00', horarios: [{ dia: 'VIERNES', horas: ['19:00'] }],
    sala: 'Sala de danza' },
  { foto: img.evento2, tag: 'NIÑAS Y NIÑOS · PRÓXIMAMENTE', nombre: 'Gimnasia artística',
    resena: 'Gimnasia artística para niñas y niños con MORONIGYM: movimiento, diversión y confianza, respetando el ritmo de cada alumno.',
    tituloDescripcion: '¿qué es MORONIGYM?',
    descripcion: 'MORONIGYM es una escuela de gimnasia artística que promueve el desarrollo integral de niñas y niños a través del movimiento y la diversión. Fomentamos la disciplina, la confianza, la creatividad y el trabajo en equipo, respetando los ritmos de aprendizaje de cada alumno.\n\nNuestro objetivo es formar deportistas felices, seguros y apasionados por la gimnasia.',
    profesores: ['MORONIGYM'], horario: 'Horario por confirmar' },
];

export const profesores = [
  { nombre: 'Celeste Solis', foto: img.profeCS, tags: ['DANZAS AFRICANAS', 'PILATES'], bio: '[Formación, años de experiencia y lo que la mueve, en 2–3 líneas.]', clases: ['Danzas africanas · Mar 18:30 y Mié 11:00', 'Danza afro · Jue 12:00', 'Pilates mat · Jue 11:00', 'Pilates reformer'] },
  { nombre: 'Belén Leiva', foto: img.profeBL, tags: ['DANZA MODERNA'], bio: '[Formación, años de experiencia y lo que la mueve, en 2–3 líneas.]', clases: ['Danza moderna · Lun 10:30'] },
  { nombre: 'Karin De Pass', foto: img.profeKP, tags: ['YOGA'], bio: '[Formación, años de experiencia y lo que la mueve, en 2–3 líneas.]', clases: ['Yoga · Mar y Jue 18:15'] },
  { nombre: 'Yuri Gutierrez', foto: img.profeYG, tags: ['ACROBACIA'], bio: '[Formación, años de experiencia y lo que la mueve, en 2–3 líneas.]', clases: ['Acrobacia infantil · Mié 17:00', 'Acrobacia adultos · Seminario enero'] },
  { nombre: 'Pamela Guajardo', foto: img.profePG, tags: ['PILATES REFORMER'], bio: '[Formación, años de experiencia y lo que la mueve, en 2–3 líneas.]', clases: ['Pilates reformer'] },
];

export const eventos = [
  { foto: img.evento1, fecha: 'SÁBADO 5 DE DICIEMBRE · 18:00', titulo: 'Danza de Guinea con Joela Spadaro', detalle: 'Bailarina argentina residente en Brasil, formada en Guinea Conakry, donde vivió 8 años. Clase intensiva multinivel para todo público, con percusión en vivo.', datos: 'Emilia Téllez 4707 · Inscripción con @celestesolislibertad', link: 'https://www.instagram.com/celestesolislibertad/', cta: 'Inscribirme' },
  { foto: img.evento2, fecha: 'DOMINGO 6 DE DICIEMBRE · 10:30 A 13:00', titulo: 'Recibe liviano el 2027', detalle: 'Encuentro de cierre de ciclo en tres momentos: movimiento consciente, escritura y reflexión, y reiki con cristaloterapia. No necesitas experiencia previa.', datos: '$27.000 por persona · $50.000 por 2 personas · Con @reiki.grounding', link: 'https://www.instagram.com/reiki.grounding/', cta: 'Reservar cupo' },
  { foto: img.evento3, fecha: '[FECHA]', titulo: 'Danzas afro peruanas con Roberto Calumani', detalle: 'Clase única de 2 horas con el artista, bailarín, profesor y coreógrafo invitado desde Lima, Perú. Por primera vez en Studio INMOV.', datos: '[Hora] · [Valor] · Inscripción por DM', link: 'https://www.instagram.com/studioinmov/', cta: 'Pedir información' },
  { foto: img.evento1, fecha: 'ABRIL A JUNIO 2027', titulo: "Formación con Oumar N'diaye Martinos", detalle: 'Formación en danza guineana con el maestro de maestrxs y director de Baafila, ex miembro de Ballet Africains. Fechas por anunciar.', datos: 'Con @baafiladance', link: 'https://www.instagram.com/baafiladance/', cta: 'Mantenerme informada' },
];

// Promoción vigente: se muestra en la portada y en Tarifas.
// Para quitarla, cambia "activa" a false. Con "hasta" ('AAAA-MM-DD') se oculta sola después de esa fecha.
export const promo = {
  activa: true,
  hasta: null,
  kicker: 'GIFT INMOV',
  titulo: 'regálate movimiento',
  texto: 'Esta Navidad, comparte bienestar o date ese regalo que también mereces.',
  descuento: '20% OFF',
  detalle: 'en planes mensuales y trimestrales de pilates reformer',
  foto: img.promoNavidad,
};

export const salas = {
  lista: [
    { nombre: 'sala reformer', foto: img.salaReformer, fotos: fotosSalaReformer, texto: '[Descripción breve: luz, piso, ambiente.]', items: ['3 reformers', 'Máx. 3 personas', '[m²]'] },
    { nombre: 'sala de danza', foto: img.salaDanza, fotos: fotosSalaDanza,
      texto: 'Espacio amplio, luminoso, versátil y equipado para diferentes disciplinas de movimiento.',
      items: ['70 m²', '4 m de alto', 'Piso de madera', 'Espejos', 'Sonido profesional', 'Aire acondicionado y calefacción'],
      equipamiento: ['Tatamis', 'Espejos', 'Telón', 'Equipamiento para yoga y pilates', 'Mesas, sillas y cojines'] },
    { nombre: 'sala de terapias', foto: img.salaTerapias,
      texto: 'Espacio luminoso y acogedor, equipado para diferentes actividades y terapias.',
      items: ['15 m²', 'Luz natural', 'Piso de parquet'] },
  ],
  arriendo: {
    texto: 'Un espacio versátil para crear, trabajar, compartir y desarrollar proyectos en un ambiente tranquilo y acogedor. Valor por hora: [VALOR].',
    usos: ['Terapias y consultas', 'Clases personalizadas', 'Ensayos y workshops', 'Charlas y encuentros', 'Proyectos fotográficos y audiovisuales', 'Proyectos escénicos', 'Oficina y reuniones'],
  },
};

export const tarifas = {
  reformer: [
    { destacado: true, tipo: 'PRIMERA VEZ', nombre: 'Clase de prueba', precio: '$7.000', detalle: 'Una clase de pilates o yoga para conocer el estudio.' },
    { tipo: 'SIN COMPROMISO', nombre: 'Pase por clase', precio: '$14.000', detalle: 'Una clase, cuando quieras.' },
    { tipo: 'MENSUAL · 1 VEZ POR SEMANA', nombre: '4 clases', precio: '$50.000', detalle: '$12.500 por clase.' },
    { tipo: 'MENSUAL · 2 VECES POR SEMANA', nombre: '8 clases', precio: '$90.000', detalle: '$11.250 por clase.' },
    { tipo: 'TRIMESTRAL · 1 VEZ POR SEMANA', nombre: '12 clases en 90 días', precio: '$129.000', detalle: '$10.750 por clase · ahorras $21.000.', regalo: 'Calcetines de regalo' },
    { tipo: 'TRIMESTRAL · 2 VECES POR SEMANA', nombre: '24 clases en 90 días', precio: '$229.000', detalle: '$9.541 por clase · ahorras $41.000.', regalo: 'Tote bag de regalo' },
  ],
  grupos: [
    { titulo: 'danza', nota: 'Moderna, guinea y afro.', filas: [
      { nombre: 'Pase por clase · sin compromiso', precio: '$12.000' },
      { nombre: 'Mensual · 4 clases', precio: '$40.000' },
      { nombre: 'Mensual · 8 clases', precio: '$72.000' },
      { nombre: 'Trimestral · 12 clases', precio: '$105.000' },
      { nombre: 'Trimestral · 24 clases', precio: '$189.000' },
    ] },
    { titulo: 'pilates mat y yoga', nota: 'Clase de prueba de pilates o yoga: $7.000.', filas: [
      { nombre: 'Mensual · 4 clases', precio: '$26.000' },
      { nombre: 'Mensual · 8 clases', precio: '$47.000' },
      { nombre: 'Trimestral · 12 clases', precio: '$67.000' },
      { nombre: 'Trimestral · 24 clases', precio: '$127.000' },
    ] },
    { titulo: 'full studio', nota: 'Combina disciplinas del estudio.', filas: [
      { nombre: 'Mensual · 12 clases', precio: '$99.000' },
    ] },
    { titulo: 'talleres y otras disciplinas', nota: 'Cupos y fechas en AgendaPro.', filas: [
      { nombre: 'Intensivos', precio: '$8.000' },
      { nombre: 'Acrobacia adulto · clase', precio: '$10.000' },
      { nombre: 'Taller Dentro de la Música', precio: '$15.000' },
      { nombre: 'Acrobacia infantil · 4 clases', precio: '$35.000' },
      { nombre: 'Tang Soo Do · 8 clases', precio: '$35.000' },
    ] },
  ],
  condiciones: ['Sujeta a disponibilidad de cupos.', 'Cancelación o cambio hasta 3 horas antes de la clase.', 'Inscríbete en AgendaPro con tu cuenta de alumna/o.'],
  mediosDePago: ['Tarjeta de crédito o débito.', 'Transferencia.'],
};
