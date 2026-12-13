import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AGENDAPRO_URL, INSTAGRAM_URL, WHATSAPP_URL, contacto, menu } from '../data/sitio.js';
import { acuarelasFondo, marca } from '../data/imagenes.js';
import { Icono } from './Iconos.jsx';
import { Nota } from './Notas.jsx';
import { Garabato, garabatosFondo } from './Garabatos.jsx';
import { notasFondo } from '../data/contenido.js';

function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setAbierto(false), [pathname]);

  return (
    <header className="encabezado">
      <div className="contenedor encabezado__barra">
        <Link to="/" className="encabezado__logo" aria-label="Studio INMOV, ir al inicio">
          <img src={marca.logo} alt="Studio INMOV — danza, pilates, yoga" />
        </Link>
        <button className="menu-boton" aria-expanded={abierto} aria-controls="menu-principal"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setAbierto(!abierto)}>
          <Icono nombre={abierto ? 'cerrar' : 'menu'} />
        </button>
        <nav id="menu-principal" className={`menu${abierto ? ' abierto' : ''}`} aria-label="Principal">
          {menu.map((item) => (
            <NavLink key={item.ruta} to={item.ruta} className={({ isActive }) => (isActive ? 'activo' : undefined)}>
              {item.texto}
            </NavLink>
          ))}
          <a className="boton boton--teal" href={AGENDAPRO_URL} target="_blank" rel="noreferrer">Reservar</a>
        </nav>
      </div>
    </header>
  );
}

function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie__contenido">
        <img className="pie__logo" src={marca.logoBlanco} alt="Studio INMOV — danza, pilates, yoga" />
        <div className="pie__col">
          <strong>VISÍTANOS</strong><br />
          {contacto.direccion}<br />
          {contacto.whatsapp}
        </div>
        <div className="pie__col">
          <strong>SÍGUENOS</strong>
          <div className="redes">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram de Studio INMOV"><Icono nombre="instagram" /></a>
            {WHATSAPP_URL && (
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp de Studio INMOV"><Icono nombre="whatsapp" /></a>
            )}
          </div>
          <a href={AGENDAPRO_URL} target="_blank" rel="noreferrer">Reservas en AgendaPro</a><br />
          <Link to="/como-reservar">Cómo reservar y condiciones</Link>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="papel" style={{ backgroundImage: `url(${marca.papel})`, backgroundSize: '600px', minHeight: '100vh' }}>
      <div className="fondo-acuarelas" aria-hidden="true">
        {acuarelasFondo.map((src, i) => <img key={src} src={src} alt="" className={`acuarela acuarela--${i + 1}`} />)}
        {garabatosFondo.map(([tipo, arriba, lado, borde, tam, giro, color], i) => (
          <Garabato key={i} tipo={tipo} className={`garabato-fondo garabato-fondo--${color}`}
            style={{ top: arriba, [lado === 'izq' ? 'left' : 'right']: `${borde}%`, width: tam, height: tipo === 'ondas' ? tam / 4 : tam, transform: `rotate(${giro}deg)` }} />
        ))}
        {notasFondo.map((texto, i) => (
          <Nota key={texto} className={`nota-fondo nota-fondo--${i + 1}`} hacia={i % 2 ? 'abajo-izq' : 'arriba-der'} flechaAntes={i % 2 === 1}>{texto}</Nota>
        ))}
      </div>
      <a href="#contenido" className="saltar">Saltar al contenido</a>
      <Encabezado />
      <main id="contenido">
        <Outlet />
      </main>
      <Pie />
    </div>
  );
}
