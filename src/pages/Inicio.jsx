import { Link } from 'react-router-dom';
import { inicio } from '../data/contenido.js';
import { useContenido } from '../lib/contenido.js';
import { cajaFecha, eventosVigentes } from '../lib/eventos.js';
import { carruselInicio } from '../data/imagenes.js';
import Carrusel from '../components/Carrusel.jsx';
import FotoOCarrusel from '../components/FotoOCarrusel.jsx';
import { AGENDAPRO_URL } from '../data/sitio.js';
import { Banner, Boton, Grilla } from '../components/Bloques.jsx';
import { Estrella } from '../components/Iconos.jsx';
import Mirada from '../components/Mirada.jsx';
import MovimientoRegala from '../components/MovimientoRegala.jsx';
import Promo from '../components/Promo.jsx';
import { Nota } from '../components/Notas.jsx';
import { Encerrado, Garabato } from '../components/Garabatos.jsx';

// Encierra en un círculo la frase indicada, si aparece en el texto.
function conResaltado(texto, frase) {
  const i = frase ? texto.indexOf(frase) : -1;
  if (i < 0) return texto;
  return <>{texto.slice(0, i)}<Encerrado>{frase}</Encerrado>{texto.slice(i + frase.length)}</>;
}

// Separa las líneas del título en palabras numeradas (--n) para animarlas una tras otra.
function palabrasTitulo(lineas) {
  let n = 0;
  return lineas.map((linea, i) => (
    <span key={i} className="hero__linea">
      {linea.split(' ').map((palabra, j) => (
        <span key={j}>
          {j > 0 && ' '}
          <span className="hero__palabra" style={{ '--n': n++ }}>{palabra}</span>
        </span>
      ))}
      <br />
    </span>
  ));
}

export default function Inicio() {
  // Los 3 próximos eventos (los que ya pasaron se ocultan solos).
  const proximos = eventosVigentes(useContenido('eventos')).slice(0, 3);
  return (
    <>
      <section className="contenedor hero">
        <div className="hero__texto">
          <h1 className="hero__titulo">
            {/* Cada palabra entra por separado, como un cuerpo que se mueve (ver .hero__palabra). */}
            {palabrasTitulo(inicio.titulo)}
            <Garabato tipo="destello" className="hero__destello" />
            <Garabato tipo="destello" className="hero__destello hero__destello--chico" />
          </h1>
          <p className="hero__bajada">{conResaltado(inicio.bajada, inicio.resaltar)}</p>
          <div className="hero__botones">
            <Boton a="/horarios">Ver horarios</Boton>
            <Boton a={AGENDAPRO_URL} variante="borde">Clase de prueba {inicio.claseDePrueba}</Boton>
          </div>
          <Nota className="hero__nota" hacia="arriba-izq" flechaAntes decorativa>¡ven a conocernos!</Nota>
        </div>
        <div className="hero__imagen">
          <div className="hero__marco">
            <Carrusel className="foto-redondeada" fotos={carruselInicio} intervalo={3500} transicion={900} />
            <Garabato tipo="rayitas" className="hero__rayitas" />
            <div className="sello" aria-label={`Clase de prueba ${inicio.claseDePrueba}`}>
              CLASE<br />PRUEBA<br /><span>{inicio.claseDePrueba}</span>
            </div>
          </div>
        </div>
      </section>

      <Promo />

      <div className="contenedor" style={{ paddingBottom: 104 }}>
        <Mirada conLink />
      </div>

      <MovimientoRegala />

      <section className="contenedor seccion">
        <h2 className="titulo-seccion" style={{ marginBottom: 40 }}>disciplinas</h2>
        <Grilla min={240}>
          {inicio.disciplinas.map((d) => (
            <article key={d.nombre} className="tarjeta disciplina">
              <FotoOCarrusel fotos={d.fotos} foto={d.foto} alt={d.nombre} />
              <div className="disciplina__cuerpo">
                <span className="etiqueta">{d.tag}</span>
                <h3>{d.nombre}</h3>
                <p>{d.texto}</p>
              </div>
            </article>
          ))}
        </Grilla>
      </section>

      <section className="contenedor seccion">
        <div className="cabecera-seccion">
          <div>
            <p className="kicker" style={{ marginBottom: 12 }}>TESTIMONIOS</p>
            <h2 className="titulo-seccion">lo que dicen nuestras alumnas</h2>
          </div>
          <a className="calificacion" href={AGENDAPRO_URL} target="_blank" rel="noreferrer">
            <Estrella /><span>{inicio.calificacion}</span>
          </a>
        </div>
        <Grilla>
          {inicio.testimonios.map((t) => (
            <figure key={t.nombre} className="tarjeta testimonio">
              <div className="estrellas" role="img" aria-label="5 de 5 estrellas">
                {[0, 1, 2, 3, 4].map((i) => <Estrella key={i} />)}
              </div>
              <blockquote>“{t.texto}”</blockquote>
              <figcaption><strong>{t.nombre}</strong>{t.clase} · Reseña en AgendaPro</figcaption>
            </figure>
          ))}
        </Grilla>
      </section>

      <Banner titulo="¿Primera vez? Ven a probar."
        texto={`Clase de prueba a ${inicio.claseDePrueba} y un cafecito de cortesía en tu primera clase.`}
        boton="Reservar en AgendaPro" a={AGENDAPRO_URL} />

      {proximos.length > 0 && (
        <section className="contenedor seccion">
          <div className="cabecera-seccion" style={{ marginBottom: 40 }}>
            <h2 className="titulo-seccion">próximos eventos</h2>
            <Link className="link-flecha" to="/eventos">Ver todos →</Link>
          </div>
          <Grilla>
            {proximos.map((e) => {
              const { dia, mes } = cajaFecha(e);
              return (
                <article key={e._id} className="tarjeta evento-mini">
                  <div className="fecha-caja"><span>{dia}</span><span>{mes}</span></div>
                  <div style={{ minWidth: 0 }}>
                    <h3>{e.titulo}</h3>
                    <p>{e.fecha || e.datos}</p>
                  </div>
                </article>
              );
            })}
          </Grilla>
        </section>
      )}
    </>
  );
}
