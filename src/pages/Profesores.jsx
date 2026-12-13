import { useContenido } from '../lib/contenido.js';
import { useAparecer } from '../lib/useAparecer.js';
import { ilustracion } from '../data/imagenes.js';
import { AGENDAPRO_URL } from '../data/sitio.js';
import { Banner, Grilla, IntroPagina } from '../components/Bloques.jsx';
import { Flecha } from '../components/Notas.jsx';
import { Garabato } from '../components/Garabatos.jsx';

// Tarjeta de una profe: aparece al entrar en pantalla (la foto se inclina como
// una foto pegada, el nombre se subraya a mano y los chips saltan uno a uno).
function TarjetaProfe({ profe, i }) {
  const [ref, visible] = useAparecer(0.2);
  // Nota a mano con la disciplina principal (la primera etiqueta).
  const clase = (profe.tags || [])[0]?.toLowerCase();
  return (
    <article ref={ref} className={`tarjeta profe profe--animada${visible ? ' profe--visible' : ''}`}
      style={{ '--col': i % 2, '--giro': i % 2 ? '2.5deg' : '-2.5deg' }}>
      <div className="profe__foto">
        <img src={profe.foto} alt={profe.nombre} />
        {clase && (
          <p className="profe__nota" aria-hidden="true">
            <span>{clase}</span>
            <Flecha hacia="arriba-izq" className="profe__flecha" />
          </p>
        )}
      </div>
      <div className="profe__cuerpo">
        <div className="chips">{(profe.tags || []).map((t) => <span key={t} className="etiqueta">{t}</span>)}</div>
        <h2 className="profe__nombre">
          {profe.nombre}
          <Garabato tipo="subrayado" className="profe__subrayado" />
        </h2>
        <p>{profe.bio}</p>
        <div className="chips profe__clases">
          {(profe.clases || []).map((c, j) => <span key={c} className="chip" style={{ '--j': j }}>{c}</span>)}
        </div>
      </div>
    </article>
  );
}

export default function Profesores() {
  const profesores = useContenido('profesores');
  return (
    <>
      <IntroPagina className="intro--animada" kicker="NUESTRO EQUIPO" titulo="profesores" ilustracion={ilustracion.pilatesMat}
        bajada="Bailarinas, instructoras y facilitadoras que acompañan cada clase con cercanía. Conócelas y encuentra con quién moverte." />

      <section className="contenedor" style={{ paddingBottom: 104 }}>
        <Grilla min={520} style={{ gap: 32 }}>
          {profesores.map((p, i) => <TarjetaProfe key={p._id} profe={p} i={i} />)}
        </Grilla>
      </section>

      <Banner titulo="Reserva tu clase con tu profe favorita" boton="Reservar en AgendaPro" a={AGENDAPRO_URL} />
    </>
  );
}
