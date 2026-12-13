import { Link } from 'react-router-dom';
import { salas } from '../data/contenido.js';
import { slug } from '../data/secciones.js';
import { ilustracion } from '../data/imagenes.js';
import { INSTAGRAM_URL } from '../data/sitio.js';
import FotoOCarrusel from '../components/FotoOCarrusel.jsx';
import { Boton, Grilla, IntroPagina } from '../components/Bloques.jsx';

export default function Salas() {
  return (
    <>
      <IntroPagina kicker="NUESTROS ESPACIOS" titulo="salas" ilustracion={ilustracion.reformer}
        bajada="Espacios luminosos y tranquilos para moverte, ensayar o hacer tu propio taller." />

      <section className="contenedor seccion">
        <Grilla min={520} style={{ gap: 32 }}>
          {salas.lista.map((s) => (
            <article key={s.nombre} className="tarjeta tarjeta-img tarjeta-img--enlace">
              <FotoOCarrusel fotos={s.fotos} foto={s.foto} alt={s.nombre} />
              <div className="tarjeta-img__cuerpo">
                <h2><Link className="tarjeta-img__enlace" to={`/salas/${slug(s.nombre)}`}>{s.nombre}</Link></h2>
                <p>{s.texto}</p>
                <div className="chips">{s.items.map((i) => <span key={i} className="chip">{i}</span>)}</div>
                <div className="tarjeta-img__accion"><span className="link-flecha">Ver sala →</span></div>
              </div>
            </article>
          ))}
        </Grilla>
      </section>

      <section className="contenedor seccion">
        <div className="arriendo">
          <div className="arriendo__texto">
            <h2>arriendo de salas</h2>
            <p>{salas.arriendo.texto}</p>
            <div className="chips">{salas.arriendo.usos.map((u) => <span key={u} className="chip">{u}</span>)}</div>
          </div>
          <Boton a={INSTAGRAM_URL}>Escríbenos por Instagram</Boton>
        </div>
      </section>
    </>
  );
}
