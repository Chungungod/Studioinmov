import { promo } from '../data/contenido.js';
import { AGENDAPRO_URL } from '../data/sitio.js';
import { Boton } from './Bloques.jsx';

// ¿Está la promoción vigente hoy? (activa y, si tiene fecha "hasta", sin vencer).
export function promoVigente() {
  if (!promo.activa) return false;
  if (!promo.hasta) return true;
  return new Date() <= new Date(`${promo.hasta}T23:59:59`);
}

// Bloque destacado de la promoción vigente, con la imagen de la campaña.
export default function Promo() {
  if (!promoVigente()) return null;
  return (
    <section className="contenedor promo-seccion" aria-label={`Promoción ${promo.kicker}`}>
      <div className="promo">
        <img className="promo__foto" src={promo.foto} alt={`${promo.kicker}: ${promo.descuento} ${promo.detalle}`}
          width="676" height="842" loading="lazy" />
        <div className="promo__texto">
          <p className="kicker">{promo.kicker}</p>
          <h2>{promo.titulo}</h2>
          <p>{promo.texto}</p>
          <p className="promo__descuento">
            <span>{promo.descuento}</span> {promo.detalle}
          </p>
          <div className="hero__botones">
            <Boton a={AGENDAPRO_URL} variante="crema">Comprar en AgendaPro</Boton>
            <Boton a="/tarifas" variante="borde-claro">Ver planes</Boton>
          </div>
        </div>
      </div>
    </section>
  );
}
