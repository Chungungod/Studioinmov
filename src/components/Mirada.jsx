import { Link } from 'react-router-dom';
import { biodanza } from '../data/contenido.js';

// Bloque "Nuestra mirada": la biodanza como idea central del estudio.
export default function Mirada({ conLink = false }) {
  return (
    <div className="tarjeta mirada">
      <img src={biodanza.imagen} alt={biodanza.alt} width="1200" height="900" loading="lazy" />
      <div className="mirada__texto">
        <p className="kicker">{biodanza.kicker}</p>
        <h2>{biodanza.titulo}</h2>
        <p>{biodanza.texto}</p>
        {conLink && <Link className="link-flecha" to="/quienes-somos">Conoce nuestra historia →</Link>}
      </div>
    </div>
  );
}
