import { Link } from 'react-router-dom';
import { inicio } from '../data/contenido.js';
import { useContenido } from '../lib/contenido.js';
import { useAparecer } from '../lib/useAparecer.js';
import { AGENDAPRO_URL } from '../data/sitio.js';
import { Banner, Grilla, IntroPagina } from '../components/Bloques.jsx';

function Fila({ fila, i }) {
  return (
    <div className="horario__fila" style={{ '--i': i }}>
      {fila.estilo && <span className="fila__estilo">{fila.estilo}</span>}
      <div className="fila">
        <span className="fila__dia">{fila.dia}</span>
        <span className="fila__hora">{(fila.horas || []).map((h) => <span key={h}>{h}</span>)}</span>
      </div>
    </div>
  );
}

// Un bloque de horarios (reformer, danzas, etc.): se anima al entrar en pantalla.
function BloqueHorario({ bloque, orden }) {
  const [ref, visible] = useAparecer(0.15);
  return (
    <div ref={ref} className={`horario-bloque${visible ? ' horario-bloque--visible' : ''}`} style={{ '--orden': orden % 2 }}>
      <div className="horario__cabecera">
        <h2 className="titulo-bloque">{bloque.titulo}</h2>
        {bloque.ilustracion && <img src={bloque.ilustracion} alt="" aria-hidden="true" />}
      </div>
      <div className="horario__filas">
        {(bloque.filas || []).map((f, i) => <Fila key={i} fila={f} i={i} />)}
      </div>
    </div>
  );
}

export default function Horarios() {
  const bloques = useContenido('horarios');

  return (
    <>
      <IntroPagina className="intro--animada" kicker="CLASES Y HORARIOS" titulo="horarios"
        bajada={<>Todas las clases son con previa inscripción en AgendaPro y cupos limitados. Cancela o reagenda hasta 3 horas antes. <Link className="link-flecha" to="/como-reservar">Cómo reservar →</Link></>} />

      <section className="contenedor" style={{ paddingBottom: 88 }}>
        <Grilla min={420} style={{ gap: 56 }}>
          {bloques.map((b, i) => <BloqueHorario key={b._id} bloque={b} orden={i} />)}
        </Grilla>
        <p style={{ marginTop: 40 }}><Link className="link-flecha" to="/talleres">Ver todos los talleres →</Link></p>
      </section>

      <Banner titulo={`¿Primera vez? Clase de prueba a ${inicio.claseDePrueba}`} boton="Reservar mi clase" a={AGENDAPRO_URL} />
    </>
  );
}
