import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useContenido, useContenidoEstado } from '../lib/contenido.js';
import { slug } from '../data/secciones.js';
import { AGENDAPRO_URL } from '../data/sitio.js';
import { Banner, Boton, IntroPagina } from '../components/Bloques.jsx';
import Carrusel from '../components/Carrusel.jsx';

// Compara nombres sin importar mayúsculas ni tildes.
const mismoNombre = (a = '', b = '') => slug(a) === slug(b);
const unirNombres = (lista) => (lista.length > 1 ? `${lista.slice(0, -1).join(', ')} y ${lista.at(-1)}` : lista[0] || '');

export default function Taller() {
  const { nombre } = useParams();
  const { items: talleres, cargando } = useContenidoEstado('talleres');
  const profesores = useContenido('profesores');
  const taller = talleres.find((t) => slug(t.nombre) === nombre);

  useEffect(() => {
    if (taller) document.title = `${taller.nombre} · Studio INMOV`;
    return () => { document.title = 'Studio INMOV'; };
  }, [taller]);

  if (cargando) return <div className="contenedor seccion" style={{ minHeight: '60vh' }} />;

  if (!taller) {
    return (
      <>
        <IntroPagina kicker="TALLERES" titulo="taller no encontrado" bajada="Puede que este taller ya no se dicte o que haya cambiado de nombre." />
        <div className="contenedor seccion"><Boton a="/talleres">Ver todos los talleres</Boton></div>
      </>
    );
  }

  const fotos = taller.fotos?.length ? taller.fotos : taller.foto ? [taller.foto] : [];
  const nombresProfes = (taller.profesores || []).filter(Boolean);
  const fichas = nombresProfes.map((n) => profesores.find((p) => mismoNombre(p.nombre, n)) || { nombre: n });
  const parrafos = (taller.descripcion || '').split(/\n\s*\n/).filter((p) => p.trim());
  const horarios = (taller.horarios || []).filter((h) => h.dia || h.horas?.length);
  const agenda = taller.agenda || AGENDAPRO_URL;

  return (
    <>
      <div className="contenedor taller__volver">
        <Link className="link-flecha" to="/talleres">← Todos los talleres</Link>
      </div>

      <section className="contenedor taller">
        <div className="taller__fotos">
          {fotos.length > 1 && <Carrusel className="foto-redondeada" fotos={fotos} alt={taller.nombre} />}
          {fotos.length === 1 && <img className="foto-redondeada" src={fotos[0]} alt={taller.nombre} />}
        </div>

        <div className="taller__info">
          {taller.tag && <span className="etiqueta">{taller.tag}</span>}
          <h1>{taller.nombre.toLowerCase()}</h1>
          {nombresProfes.length > 0 && <p className="taller__con">con {unirNombres(nombresProfes)}</p>}
          {taller.resena && <p className="taller__resena">{taller.resena}</p>}

          <dl className="taller__datos">
            {horarios.length > 0 ? (
              <div className="taller__dato taller__dato--ancho">
                <dt>Horarios</dt>
                <dd>
                  {horarios.map((h, i) => (
                    <div key={i} className="taller__horario">
                      <span>{h.dia}</span>
                      <span>{(h.horas || []).join(' · ')}</span>
                    </div>
                  ))}
                </dd>
              </div>
            ) : taller.horario && (
              <div className="taller__dato taller__dato--ancho"><dt>Horario</dt><dd>{taller.horario}</dd></div>
            )}
            {taller.sala && <div className="taller__dato"><dt>Sala</dt><dd>{taller.sala}</dd></div>}
            {taller.valor && (
              <div className="taller__dato">
                <dt>Valor</dt>
                <dd>{taller.valor}<br /><Link className="link-flecha" to="/tarifas">Ver todas las tarifas →</Link></dd>
              </div>
            )}
          </dl>

          <div className="hero__botones">
            <Boton a={agenda}>Reservar en AgendaPro</Boton>
            <Boton a="/como-reservar" variante="borde">Cómo reservar</Boton>
          </div>
        </div>

        {parrafos.length > 0 && (
          <div className="taller__descripcion">
            <h2>{taller.tituloDescripcion || 'sobre el taller'}</h2>
            {parrafos.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}
      </section>

      {fichas.length > 0 && (
        <section className="contenedor seccion">
          <h2 className="titulo-seccion" style={{ marginBottom: 32 }}>{fichas.length > 1 ? 'quiénes lo dictan' : 'quién lo dicta'}</h2>
          <div className="taller__profes">
            {fichas.map((p) => (
              <article key={p.nombre} className="tarjeta taller__profe">
                {p.foto && <img src={p.foto} alt={p.nombre} />}
                <div>
                  <h3>{p.nombre}</h3>
                  {p.bio && <p>{p.bio}</p>}
                  {p.foto && <Link className="link-flecha" to="/profesores">Ver profesores →</Link>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <Banner titulo={`¿Te animas con ${taller.nombre.toLowerCase()}?`} texto="Reserva tu cupo en AgendaPro; los cupos son limitados."
        boton="Reservar mi clase" a={agenda} />
    </>
  );
}
