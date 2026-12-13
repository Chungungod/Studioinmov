import { BUCKET_FOTOS, supabase } from '../lib/supabase.js';

// Achica la foto en el navegador antes de subirla (las fotos del celular
// suelen pesar varios MB) y la convierte a JPG.
function achicar(archivo, maximo = 1600, calidad = 0.85) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(archivo);
    const imagen = new Image();
    imagen.onload = () => {
      const escala = Math.min(1, maximo / Math.max(imagen.width, imagen.height));
      const lienzo = document.createElement('canvas');
      lienzo.width = Math.round(imagen.width * escala);
      lienzo.height = Math.round(imagen.height * escala);
      lienzo.getContext('2d').drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
      URL.revokeObjectURL(url);
      lienzo.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('No se pudo procesar la foto.'))), 'image/jpeg', calidad);
    };
    imagen.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Ese archivo no parece ser una foto.')); };
    imagen.src = url;
  });
}

// Sube la foto y devuelve su dirección pública.
export async function subirFoto(archivo, carpeta) {
  const blob = await achicar(archivo);
  const ruta = `${carpeta}/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage.from(BUCKET_FOTOS).upload(ruta, blob, { contentType: 'image/jpeg' });
  if (error) throw error;
  return supabase.storage.from(BUCKET_FOTOS).getPublicUrl(ruta).data.publicUrl;
}
