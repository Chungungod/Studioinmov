import { Link } from 'react-router-dom';

// Cabecera de cada página: etiqueta, título grande y bajada.
export function IntroPagina({ kicker, titulo, bajada, ilustracion, ilustracionPrimero = false, className = '' }) {
  const img = ilustracion ? <img className="intro__ilustracion" src={ilustracion} alt="" aria-hidden="true" /> : null;
  return (
    <section className={`contenedor intro ${className}`}>
      <div className="intro__titulo">
        {kicker && <p className="kicker">{kicker}</p>}
        <h1>{titulo}</h1>
      </div>
      {ilustracionPrimero && img}
      {bajada && <p className="intro__bajada">{bajada}</p>}
      {!ilustracionPrimero && img}
    </section>
  );
}

// Botón que funciona igual para rutas internas y links externos.
export function Boton({ a, variante = 'teal', children, ...resto }) {
  const clase = `boton boton--${variante}`;
  if (a.startsWith('/')) return <Link className={clase} to={a} {...resto}>{children}</Link>;
  return <a className={clase} href={a} target="_blank" rel="noreferrer" {...resto}>{children}</a>;
}

// Franja teal con llamado a la acción.
export function Banner({ titulo, texto, boton, a }) {
  return (
    <section className="banner">
      <div className="banner__caja">
        <div className="banner__texto">
          <h2>{titulo}</h2>
          {texto && <p>{texto}</p>}
        </div>
        <Boton a={a} variante="crema">{boton}</Boton>
      </div>
    </section>
  );
}

// Grilla responsiva: columnas automáticas con un ancho mínimo.
export function Grilla({ min = 300, children, style }) {
  return (
    <div className="grilla" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, ...style }}>
      {children}
    </div>
  );
}
