import { quienesSomos } from '../data/contenido.js';
import { img } from '../data/imagenes.js';
import { Banner, Grilla, IntroPagina } from '../components/Bloques.jsx';
import Mirada from '../components/Mirada.jsx';

export default function QuienesSomos() {
  return (
    <>
      <IntroPagina kicker="DANZA · PILATES · YOGA" titulo="quiénes somos" bajada={quienesSomos.bajada} />

      <section className="contenedor seccion historia">
        <div className="historia__imagen">
          {/* Foto de 1200 px de ancho: se muestra a 600 px como máximo para que se vea nítida. */}
          <img className="foto-redondeada" src={img.equipoGrupo} width="1200" height="824"
            alt="Foto grupal de la comunidad de Studio INMOV en la sala de danza" />
        </div>
        <div className="historia__texto">
          <h2>nuestra historia</h2>
          {quienesSomos.historia.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      <div className="contenedor" style={{ paddingBottom: 104 }}>
        <Mirada />
      </div>

      <section className="contenedor seccion">
        <Grilla>
          {quienesSomos.valores.map((v) => (
            <article key={v.titulo} className="tarjeta valor">
              <h3>{v.titulo}</h3>
              <p>{v.texto}</p>
            </article>
          ))}
        </Grilla>
      </section>

      <Banner titulo="Ven a conocernos" boton="Ver horarios" a="/horarios" />
    </>
  );
}
