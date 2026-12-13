import { useContenido } from '../lib/contenido.js';
import { ilustracion } from '../data/imagenes.js';
import { Banner, Boton, IntroPagina } from '../components/Bloques.jsx';

export default function Eventos() {
  const eventos = useContenido('eventos');
  return (
    <>
      <IntroPagina kicker="TALLERES, MUESTRAS Y ENCUENTROS" titulo="eventos" ilustracion={ilustracion.bailarina}
        bajada="Lo que viene en el estudio: talleres intensivos, muestras de danza y encuentros para moverse en comunidad." />

      <section className="contenedor seccion" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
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
