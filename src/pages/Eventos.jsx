import { useContenido } from '../lib/contenido.js';
import { eventosVigentes } from '../lib/eventos.js';
import { INSTAGRAM_URL } from '../data/sitio.js';
import { ilustracion } from '../data/imagenes.js';
import { Banner, Boton, IntroPagina } from '../components/Bloques.jsx';

export default function Eventos() {
  // Los eventos que ya pasaron se ocultan solos.
  const eventos = eventosVigentes(useContenido('eventos'));
  return (
    <>
      <IntroPagina kicker="TALLERES, MUESTRAS Y ENCUENTROS" titulo="eventos" ilustracion={ilustracion.bailarina}
        bajada="Lo que viene en el estudio: talleres intensivos, muestras de danza y encuentros para moverse en comunidad." />

      <section className="contenedor seccion" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {eventos.length === 0 && (
          <div className="tarjeta eventos-vacio">
            <h2>pronto, nuevos eventos</h2>
            <p>Estamos preparando lo que viene. Síguenos en Instagram para enterarte primero.</p>
            <Boton a={INSTAGRAM_URL}>Ver Instagram</Boton>
          </div>
        )}
        {eventos.map((e) => (
          <article key={e._id} className="tarjeta evento">
            <img src={e.foto} alt="" />
            <div className="evento__cuerpo">
              <span className="etiqueta">{e.fecha}</span>
              <h2>{e.titulo}</h2>
              <p style={{ fontSize: 16, lineHeight: 1.65 }}>{e.detalle}</p>
              <p className="dato">{e.datos}</p>
              {e.link && e.cta && <Boton a={e.link}>{e.cta}</Boton>}
            </div>
          </article>
        ))}
      </section>

      <Banner titulo="¿Quieres hacer tu evento en INMOV?" boton="Ver salas" a="/salas" />
    </>
  );
}
