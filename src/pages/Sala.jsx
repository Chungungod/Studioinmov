import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { salas } from '../data/contenido.js';
import { slug } from '../data/secciones.js';
import { useContenido } from '../lib/contenido.js';
import { INSTAGRAM_URL } from '../data/sitio.js';
import { Boton, IntroPagina } from '../components/Bloques.jsx';
import Carrusel from '../components/Carrusel.jsx';

export default function Sala() {
  const { nombre } = useParams();
  const sala = salas.lista.find((s) => slug(s.nombre) === nombre);
  const talleres = useContenido('talleres');

  useEffect(() => {
    if (sala) document.title = `${sala.nombre[0].toUpperCase()}${sala.nombre.slice(1)} · Studio INMOV`;
    return () => { document.title = 'Studio INMOV'; };
  }, [sala]);

  if (!sala) {
    return (
      <>
        <IntroPagina kicker="SALAS" titulo="sala no encontrada" bajada="Puede que esta sala haya cambiado de nombre." />
        <div className="contenedor seccion"><Boton a="/salas">Ver las salas</Boton></div>
      </>
    );
  }

  const fotos = sala.fotos?.length ? sala.fotos : [sala.foto];
  // Talleres cuya sala coincide con esta (sin importar mayúsculas ni tildes).
  const enEstaSala = talleres.filter((t) => t.sala && slug(t.sala) === slug(sala.nombre));
  const otras = salas.lista.filter((s) => s !== sala);

  return (
    <>
      <div className="contenedor taller__volver">
        <Link className="link-flecha" to="/salas">← Todas las salas</Link>
      </div>

      <section className="contenedor taller">
        <div className="taller__fotos">
          {fotos.length > 1
            ? <Carrusel className="foto-redondeada" fotos={fotos} alt={sala.nombre} />
            : <img className="foto-redondeada" src={fotos[0]} alt={sala.nombre} />}
        </div>

        <div className="taller__info">
          <span className="etiqueta">NUESTROS ESPACIOS</span>
          <h1>{sala.nombre}</h1>
          <p className="taller__resena">{sala.texto}</p>
          <div className="chips">{sala.items.map((i) => <span key={i} className="chip">{i}</span>)}</div>

          {sala.equipamiento?.length > 0 && (
            <div className="sala__equipamiento">
              <h2>equipamiento disponible</h2>
              <ul>{sala.equipamiento.map((e) => <li key={e}>{e}</li>)}</ul>
            </div>
          )}

          {enEstaSala.length > 0 && (
            <dl className="taller__datos">
              <div className="taller__dato taller__dato--ancho">
                <dt>Talleres en esta sala</dt>
                <dd>
                  {enEstaSala.map((t) => (
                    <Link key={t._id} className="sala__taller" to={`/talleres/${slug(t.nombre)}`}>
                      <span>{t.nombre}</span>
                      <span>{t.horario}</span>
                    </Link>
                  ))}
                </dd>
              </div>
            </dl>
          )}

          <div className="hero__botones">
            <Boton a={INSTAGRAM_URL}>Arrendar esta sala</Boton>
            {otras.map((s) => (
              <Boton key={s.nombre} a={`/salas/${slug(s.nombre)}`} variante="borde">Ver {s.nombre}</Boton>
            ))}
          </div>
        </div>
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
