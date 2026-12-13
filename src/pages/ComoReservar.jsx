import { agendamientos, bloques, cancelaciones, importante, pasos, reagendar } from '../data/reservas.js';
import { AGENDAPRO_URL } from '../data/sitio.js';
import { Banner, Boton, IntroPagina } from '../components/Bloques.jsx';
import { Icono } from '../components/Iconos.jsx';

function Bloque({ titulo, items, intro, parrafos, extra }) {
  return (
    <div className="tarjeta bloque">
      <h2>{titulo}</h2>
      {intro && <p className="bloque__intro">{intro}</p>}
      {parrafos
        ? items.map((t) => <p key={t}>{t}</p>)
        : <ul>{items.map((t) => <li key={t}>{t}</li>)}{extra && <li><strong>{extra}</strong></li>}</ul>}
    </div>
  );
}

export default function ComoReservar() {
  return (
    <>
      <IntroPagina kicker="ANTES DE RESERVAR TU CLASE" titulo="cómo reservar"
        bajada="Conoce los términos y condiciones: todo lo que necesitas saber sobre agendamientos, cambios y cancelaciones." />

      <section className="contenedor" style={{ paddingBottom: 88 }}>
        <h2 className="titulo-seccion" style={{ color: 'var(--texto)', fontSize: 48, marginBottom: 12 }}>¿cómo reservo?</h2>
        <p style={{ fontSize: 17, marginBottom: 32 }}>Todas las clases de Studio INMOV se agendan directamente a través de <strong>AgendaPro</strong>.</p>
        <div className="fila-bloques">
          {pasos.map((p, i) => (
            <article key={p.titulo} className="tarjeta paso">
              <div className={`circulo circulo--${p.color}`}><Icono nombre={p.icono} tamano={38} grosor={1.6} /></div>
              <p className="paso__num">PASO {i + 1}</p>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>
        <div className="aviso">
          <p>Tu cupo queda reservado una vez que la inscripción esté confirmada.</p>
          <Boton a={AGENDAPRO_URL}>Ir a AgendaPro</Boton>
        </div>
      </section>

      <section className="contenedor fila-bloques" style={{ paddingBottom: 24 }}>
        <Bloque titulo="sobre los agendamientos" items={agendamientos} />
        <Bloque titulo="¿necesitas cambiar tu clase?" intro={reagendar.intro} items={reagendar.pasos} extra={reagendar.plazo} />
      </section>

      <section className="contenedor" style={{ paddingBottom: 88 }}>
        <div className="tarjeta cancelacion">
          <div className="cancelacion__principal">
            <h2>cancelaciones</h2>
            <p style={{ fontSize: 17, fontWeight: 600 }}>Si no puedes venir, avísanos.</p>
            <div className="cancelacion__aviso">
              <Icono nombre="reloj" tamano={56} grosor={1.8} />
              <p>Las cancelaciones deben realizarse con al menos <strong>{cancelaciones.plazo}</strong>.</p>
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.7 }}>{cancelaciones.fueraDePlazo}</p>
          </div>
          <div className="cancelacion__minimo">
            <h3>MÍNIMO DE INSCRITOS</h3>
            <p>Las clases se realizan con un <strong>{cancelaciones.minimo}</strong>. Si solo hay 1 persona registrada, la clase podrá ser reprogramada.</p>
          </div>
        </div>
      </section>

      <section className="contenedor" style={{ paddingBottom: 88 }}>
        <h2 className="titulo-seccion" style={{ color: 'var(--texto)', fontSize: 48, marginBottom: 12 }}>importante</h2>
        <p style={{ fontSize: 18, fontStyle: 'italic', marginBottom: 32 }}>Para que todxs podamos disfrutar de la experiencia INMOV.</p>
        <div className="consejos">
          {importante.map((c) => (
            <div key={c.texto} className="consejo">
              <div className={`circulo circulo--${c.color}`}><Icono nombre={c.icono} tamano={42} grosor={1.6} /></div>
              <p>{c.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contenedor fila-bloques" style={{ paddingBottom: 88 }}>
        {bloques.map((b) => <Bloque key={b.titulo} {...b} />)}
      </section>

      <Banner titulo="muévete a tu ritmo, reserva con tiempo"
        texto="Cuidar tu reserva también es cuidar el espacio de otra persona."
        boton="Reservar en AgendaPro" a={AGENDAPRO_URL} />
    </>
  );
}
