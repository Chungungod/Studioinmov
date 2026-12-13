import { Link } from 'react-router-dom';
import { promo, tarifas } from '../data/contenido.js';
import { promoVigente } from '../components/Promo.jsx';
import { useContenido } from '../lib/contenido.js';
import { ilustracion } from '../data/imagenes.js';
import { Grilla, IntroPagina } from '../components/Bloques.jsx';

export default function Tarifas() {
  const planes = useContenido('tarifas_planes');
  const grupos = useContenido('tarifas_grupos');
  const conPromo = promoVigente();
  // La promo aplica a los planes mensuales y trimestrales de reformer.
  const aplicaPromo = (p) => conPromo && /MENSUAL|TRIMESTRAL/i.test(p.tipo || '');
  return (
    <>
      <IntroPagina kicker="MEMBRESÍAS Y VALORES" titulo="tarifas" ilustracion={ilustracion.bailarina} ilustracionPrimero
        bajada="Toda membresía incluye un cafecito de cortesía en tu primera clase." />

      <section className="contenedor" style={{ paddingBottom: 88 }}>
        <div className="tarifas__cabecera">
          <h2>pilates reformer</h2>
          <span className="etiqueta" style={{ fontSize: 13 }}>MÁX. 3 PERSONAS POR CLASE</span>
          <img src={ilustracion.reformer} alt="" aria-hidden="true" />
        </div>
        {conPromo && (
          <p className="promo-aviso"><strong>{promo.kicker} · {promo.descuento}</strong> {promo.detalle}.</p>
        )}
        <Grilla min={320}>
          {planes.map((p) => (
            <article key={p._id} className={`tarjeta plan${p.destacado ? ' plan--destacado' : ''}`}>
              {aplicaPromo(p) && <span className="plan__promo">{promo.descuento} · NAVIDAD</span>}
              <p className="plan__tipo">{p.tipo}</p>
              <h3>{p.nombre}</h3>
              <p className="plan__precio">{p.precio}</p>
              <p className="plan__detalle">{p.detalle}</p>
              {p.regalo && <p className="plan__regalo">{p.regalo}</p>}
            </article>
          ))}
        </Grilla>
      </section>

      <section className="contenedor" style={{ paddingBottom: 88 }}>
        <Grilla min={380}>
          <div className="caja-borde">
            <h3>ASISTENCIA CON PREVIA INSCRIPCIÓN</h3>
            <ul>{tarifas.condiciones.map((c) => <li key={c}>{c}</li>)}</ul>
            <Link className="link-flecha" to="/como-reservar">Ver términos y condiciones →</Link>
          </div>
          <div className="caja-borde">
            <h3>MEDIOS DE PAGO</h3>
            <ul>{tarifas.mediosDePago.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
        </Grilla>
      </section>

      <section className="contenedor" style={{ paddingBottom: 104 }}>
        <Grilla min={380} style={{ gap: '48px 40px' }}>
          {grupos.map((g) => (
            <div key={g._id} className="grupo">
              <h2>{g.titulo}</h2>
              <p className="grupo__nota">{g.nota}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(g.filas || []).map((f, i) => (
                  <div key={i} className="precio-fila"><span>{f.nombre}</span><span>{f.precio}</span></div>
                ))}
              </div>
            </div>
          ))}
        </Grilla>
      </section>
    </>
  );
}
