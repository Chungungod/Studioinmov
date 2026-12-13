import { Link } from 'react-router-dom';
import { useContenido } from '../lib/contenido.js';
import { slug } from '../data/secciones.js';
import FotoOCarrusel from '../components/FotoOCarrusel.jsx';
import { AGENDAPRO_URL } from '../data/sitio.js';
import { Banner, Boton, Grilla, IntroPagina } from '../components/Bloques.jsx';
import { Nota } from '../components/Notas.jsx';

const unirNombres = (lista) => (lista.length > 1 ? `${lista.slice(0, -1).join(', ')} y ${lista.at(-1)}` : lista[0] || '');

export default function Talleres() {
  const talleres = useContenido('talleres');
  return (
    <>
      <IntroPagina titulo="talleres" className="intro--talleres"
        bajada={<>Conoce de qué se trata cada taller y elige el tuyo. Las inscripciones son directo en AgendaPro, con cupos limitados.
          <Nota className="intro__nota" hacia="abajo-der" decorativa>elige el tuyo</Nota></>} />

      <section className="contenedor seccion">
        <Grilla min={340} style={{ gap: 28 }}>
          {talleres.map((t) => {
            const profes = (t.profesores || []).filter(Boolean);
            return (
              <article key={t._id} className="tarjeta tarjeta-img tarjeta-img--enlace">
                <FotoOCarrusel fotos={t.fotos} foto={t.foto} />
                <div className="tarjeta-img__cuerpo">
                  {t.tag && <span className="etiqueta">{t.tag}</span>}
                  {/* El link cubre toda la tarjeta (ver .tarjeta-img--enlace en styles.css). */}
                  <h2><Link className="tarjeta-img__enlace" to={`/talleres/${slug(t.nombre)}`}>{t.nombre}</Link></h2>
                  <p>{t.resena}</p>
                  {t.horario && <p className="dato">{t.horario}</p>}
                  {profes.length > 0 && <p className="tarjeta-img__con">con {unirNombres(profes)}</p>}
                  <div className="tarjeta-img__accion">
                    <span className="link-flecha">Ver taller →</span>
                    <Boton a={t.agenda || AGENDAPRO_URL}>Agenda tu clase</Boton>
                  </div>
                </div>
              </article>
            );
          })}
        </Grilla>
      </section>

      <Banner titulo="¿Quieres dictar tu taller en INMOV?" boton="Ver arriendo de salas" a="/salas" />
    </>
  );
}
