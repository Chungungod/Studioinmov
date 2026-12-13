import { createClient } from '@supabase/supabase-js';

// Las claves vienen del archivo .env (ver .env.example).
// Si faltan, el sitio funciona igual con el contenido de src/data/contenido.js.
const url = import.meta.env.VITE_SUPABASE_URL;
const clave = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && clave ? createClient(url, clave) : null;
export const BUCKET_FOTOS = 'fotos';
