import { useEffect, useState } from 'react';
import { supabase } from './supabase.js';
import { resolverFoto, resolverIlustracion, seccionPorId } from '../data/secciones.js';

// Prepara un registro para mostrarlo: convierte "local:..." en la imagen real.
const preparar = (datos, id) => {
  const fotos = (datos.fotos || []).map(resolverFoto).filter(Boolean);
  return {
    ...datos,
    _id: id,
    fotos,
    foto: resolverFoto(datos.foto) || fotos[0] || '',
    ilustracion: resolverIlustracion(datos.ilustracion),
  };
};

const inicial = (seccion) => seccionPorId[seccion].inicial().map((d, i) => preparar(d, `inicial-${i}`));

// Todo el contenido visible se pide una sola vez y queda guardado mientras
// la persona navega por el sitio.
let pedido = null;
let cache = null;

function cargarTodo() {
  if (!pedido) {
    pedido = supabase
      .from('items')
      .select('id, seccion, datos')
      .eq('visible', true)
      .order('orden')
      .then(({ data, error }) => {
        if (error) throw error;
        cache = {};
        for (const fila of data) (cache[fila.seccion] ||= []).push(preparar(fila.datos, fila.id));
        return cache;
      })
      .catch((e) => {
        console.warn('No se pudo leer el contenido desde Supabase; se usa el contenido incluido en el sitio.', e);
        cache = {};
        return cache;
      });
  }
  return pedido;
}

// Si una sección todavía no tiene nada en Supabase (por ejemplo, antes de
// importar el contenido), se muestra el contenido incluido en el sitio.
const elegir = (todo, seccion) => (todo[seccion]?.length ? todo[seccion] : inicial(seccion));

// Devuelve los registros visibles de una sección y si todavía se están cargando.
export function useContenidoEstado(seccion) {
  const listo = !supabase || cache;
  const [estado, setEstado] = useState(() => ({
    items: !supabase ? inicial(seccion) : cache ? elegir(cache, seccion) : [],
    cargando: !listo,
  }));

  useEffect(() => {
    if (!supabase || cache) return;
    let vigente = true;
    cargarTodo().then((todo) => { if (vigente) setEstado({ items: elegir(todo, seccion), cargando: false }); });
    return () => { vigente = false; };
  }, [seccion]);

  return estado;
}

export const useContenido = (seccion) => useContenidoEstado(seccion).items;
