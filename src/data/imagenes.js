// Imágenes del sitio. Para usar fotos reales, reemplaza el archivo en
// src/assets/img manteniendo el mismo nombre, o cambia la ruta aquí.
import hero from '../assets/img/hero.jpg';
import reformer1 from '../assets/img/reformer-1.jpg';
import reformer2 from '../assets/img/reformer-2.jpg';
import reformer3 from '../assets/img/reformer-3.jpg';
import reformer4 from '../assets/img/reformer-4.jpg';
import reformer5 from '../assets/img/reformer-5.jpg';
import acrobaciaInfantil1 from '../assets/img/acrobacia-infantil-1.jpg';
import equipoGrupo from '../assets/img/equipo-grupo.jpg';
import salaDanza1 from '../assets/img/sala-danza-1.jpg';
import salaDanza2 from '../assets/img/sala-danza-2.jpg';
import salaDanza3 from '../assets/img/sala-danza-3.jpg';
import salaDanza4 from '../assets/img/sala-danza-4.jpg';
import discPilates from '../assets/img/disc-pilates.jpg';
import discDanza from '../assets/img/disc-danza.jpg';
import discYoga from '../assets/img/disc-yoga.jpg';
import discBiodanza from '../assets/img/disc-biodanza.jpg';
import biodanza1 from '../assets/img/biodanza-1.jpg';
import equipo from '../assets/img/equipo.jpg';
import salaReformer from '../assets/img/sala-reformer.jpg';
import salaDanza from '../assets/img/sala-danza.jpg';
import salaTerapias from '../assets/img/sala-terapias.jpg';
import promoNavidad from '../assets/img/promo-navidad.jpg';
import profeCS from '../assets/img/profe-cs.jpg';
import profeKP from '../assets/img/profe-kp.jpg';
import profeYG from '../assets/img/profe-yg.jpg';
import profePG from '../assets/img/profe-pg.jpg';
import profeBL from '../assets/img/profe-bl.jpg';
import evento1 from '../assets/img/evento-1.jpg';
import evento2 from '../assets/img/evento-2.jpg';
import evento3 from '../assets/img/evento-3.jpg';

import bailarina from '../assets/ilustraciones/bailarina.svg';
import pilatesMat from '../assets/ilustraciones/pilates-mat.svg';
import reformer from '../assets/ilustraciones/reformer.svg';
import acuarelaDanza from '../assets/ilustraciones/acuarela-danza.jpg';
import acuarelaYoga from '../assets/ilustraciones/acuarela-yoga.jpg';
import acuarelaPilates from '../assets/ilustraciones/acuarela-pilates.jpg';
import acuarelaBiodanza from '../assets/ilustraciones/acuarela-biodanza.jpg';

import logo from '../assets/marca/logo-studio-inmov-tagline.svg';
import logoBlanco from '../assets/marca/logo-studio-inmov-blanco-tagline.svg';
import papel from '../assets/marca/papel-reciclado.jpg';

export const img = {
  hero, discPilates, discDanza, discYoga, discBiodanza, biodanza1, equipo,
  salaReformer, salaDanza, salaTerapias, promoNavidad, profeCS, profeKP, profeYG, profePG, profeBL,
  evento1, evento2, evento3,
  reformer1, reformer2, reformer3, reformer4, reformer5,
  acrobaciaInfantil1, equipoGrupo,
  salaDanza1, salaDanza2, salaDanza3, salaDanza4,
};

// Fotos de la sala de danza (página Salas).
export const fotosSalaDanza = [salaDanza1, salaDanza2, salaDanza3, salaDanza4];

// Fotos de la sala de pilates reformer (tarjetas de inicio, talleres y salas).
export const fotosReformer = [reformer1, reformer2, reformer3, reformer4, reformer5];

// Fotos de la sala reformer (página Salas): solo el espacio, sin personas.
export const fotosSalaReformer = [reformer1, reformer2, reformer4, reformer5];
// Fotos del carrusel de la portada. Para agregar otra, impórtala arriba
// y súmala a esta lista con su descripción.
export const carruselInicio = [
  // "posicion" elige qué parte de una foto horizontal se ve en el marco vertical.
  { src: reformer4, alt: 'Sala de reformers de Studio INMOV, con espejo ondulado y plantas' },
  { src: acrobaciaInfantil1, alt: 'Clase de acrobacia infantil en Studio INMOV', posicion: '30% center' },
  { src: salaDanza1, alt: 'Sala de danza amplia, con piso de madera y espejos', posicion: '45% center' },
  { src: reformer3, alt: 'Alumno trabajando en un reformer junto a la ventana' },
  { src: salaDanza4, alt: 'Muro de espejos de la sala de danza' },
  { src: reformer1, alt: 'Sala de pilates reformer con plantas y mat de yoga', posicion: '55% center' },
  { src: equipoGrupo, alt: 'Foto grupal de la comunidad de Studio INMOV', posicion: '35% center' },
  { src: salaDanza2, alt: 'Sala de danza con cojines y repisas de madera', posicion: '40% center' },
  { src: reformer2, alt: 'Reformer junto al ventanal que da al jardín', posicion: '40% center' },
  { src: salaDanza3, alt: 'Sala de danza con repisas, mats y espejos', posicion: '35% center' },
  { src: reformer5, alt: 'Vista de la sala de pilates desde un reformer' },
];
// Acuarelas decorativas del fondo de todas las páginas (en este orden, de arriba hacia abajo).
export const acuarelasFondo = [acuarelaDanza, acuarelaYoga, acuarelaPilates, acuarelaBiodanza];
export const ilustracion = { bailarina, pilatesMat, reformer };
export const marca = { logo, logoBlanco, papel };
