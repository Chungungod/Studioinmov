import { useContenido } from '../lib/contenido.js';
import { ilustracion } from '../data/imagenes.js';
import { AGENDAPRO_URL } from '../data/sitio.js';
import { Banner, Grilla, IntroPagina } from '../components/Bloques.jsx';

export default function Profesores() {
  const profesores = useContenido('profesores');
  return (
    <>
      <IntroPagina kicker="NUESTRO EQUIPO" titulo="profesores" ilustracion={ilustracion.pilatesMat}
        bajada="Bailarinas, instructoras y facilitadoras que acompañan cada clase con cercanía. Conócelas y encuentra con quién moverte." />

      <section className="contenedor" style={{ paddingBottom: 104 }}>
        <Grilla min={520} style={{ gap: 32 }}>
          {profesores.map((p) => (
            <article key={p._id} className="tarjeta profe">
              <img src={p.foto} alt={p.nombre} />
              <div className="profe__cuerpo">
                <div className="chips">{(p.tags || []).map((t) => <span key={t} className="etiqueta">{t}</span>)}</div>
                <h2>{p.nombre}</h2>
                <p>{p.bio}</p>
                <div className="chips profe__clases">{(p.clases || []).map((c) => <span key={c} className="chip">{c}</span>)}</div>
              </div>
            </article>
          ))}
        </Grilla>
      </section>

      <Banner titulo="Reserva tu clase con tu profe favorita" boton="Reservar en AgendaPro" a={AGENDAPRO_URL} />
    </>
  );
}
