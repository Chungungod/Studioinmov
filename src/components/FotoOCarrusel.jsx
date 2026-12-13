import Carrusel from './Carrusel.jsx';

// Muestra una sola foto, o un carrusel si hay varias.
export default function FotoOCarrusel({ fotos, foto, alt = '' }) {
  const lista = fotos?.length ? fotos : foto ? [foto] : [];
  if (lista.length > 1) return <Carrusel fotos={lista} alt={alt} />;
  return lista[0] ? <img src={lista[0]} alt={alt} /> : null;
}
