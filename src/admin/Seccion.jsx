import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { resolverFoto } from '../data/secciones.js';
import Formulario from './Formulario.jsx';

const miniatura = (d) => d.foto || d.fotos?.[0] || '';

export default function Seccion({ seccion }) {
  const conFoto = seccion.campos.some((c) => c.tipo === 'foto' || c.tipo === 'fotos');
  const [items, setItems] = useState(null);
  const [editando, setEditando] = useState(null); // null, 'nuevo' o el registro
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');
  const [ocupado, setOcupado] = useState(false);

  const cargar = useCallback(async () => {
    const { data, error } = await supabase.from('items').select('*').eq('seccion', seccion.id).order('orden');
    if (error) { setError(`No se pudo cargar: ${error.message}`); setItems([]); return; }
    setItems(data);
  }, [seccion.id]);

  useEffect(() => { setItems(null); setEditando(null); setError(''); setAviso(''); cargar(); }, [cargar]);

  // Ejecuta un cambio, muestra el resultado y vuelve a cargar la lista.
  async function hacer(accion, mensaje) {
    setOcupado(true); setError(''); setAviso('');
    try {
      const { error } = await accion();
      if (error) throw error;
      if (mensaje) setAviso(mensaje);
    } catch (err) {
      setError(`No se pudo completar: ${err.message}`);
    }
    await cargar();
    setOcupado(false);
  }

  async function guardar(datos) {
    if (editando === 'nuevo') {
      const orden = items.length ? Math.max(...items.map((i) => i.orden)) + 1 : 0;
      const { error } = await supabase.from('items').insert({ seccion: seccion.id, orden, datos });
      if (error) throw error;
      setAviso(`Se agregó "${seccion.resumen(datos)}".`);
    } else {
      const { error } = await supabase.from('items').update({ datos, actualizado: new Date().toISOString() }).eq('id', editando.id);
      if (error) throw error;
      setAviso(`Se guardaron los cambios de "${seccion.resumen(datos)}".`);
    }
    setEditando(null);
    await cargar();
  }

  const mover = (i, paso) => {
    const a = items[i], b = items[i + paso];
    return hacer(async () => {
      const r1 = await supabase.from('items').update({ orden: b.orden }).eq('id', a.id);
      if (r1.error) return r1;
      return supabase.from('items').update({ orden: a.orden }).eq('id', b.id);
    });
  };

  const alternarVisible = (item) => hacer(
    () => supabase.from('items').update({ visible: !item.visible }).eq('id', item.id),
    item.visible ? `"${seccion.resumen(item.datos)}" quedó oculto: ya no aparece en el sitio.` : `"${seccion.resumen(item.datos)}" vuelve a aparecer en el sitio.`,
  );

  const eliminar = (item) => {
    if (!window.confirm(`¿Eliminar "${seccion.resumen(item.datos)}" para siempre?\n\nSi solo quieres sacarlo del sitio por un tiempo, usa "Ocultar".`)) return;
    return hacer(() => supabase.from('items').delete().eq('id', item.id), `Se eliminó "${seccion.resumen(item.datos)}".`);
  };

  const importar = () => hacer(
    () => supabase.from('items').insert(seccion.inicial().map((datos, orden) => ({ seccion: seccion.id, orden, datos }))),
    'Listo: se cargó el contenido que tenía el sitio. Ahora puedes editarlo.',
  );

  if (editando) {
    return (
      <section>
        <h2 className="adm-titulo">{editando === 'nuevo' ? `Agregar ${seccion.singular}` : `Editar ${seccion.singular}`}</h2>
        <Formulario seccion={seccion} inicial={editando === 'nuevo' ? {} : editando.datos}
          onGuardar={guardar} onCancelar={() => setEditando(null)} />
      </section>
    );
  }

  return (
    <section>
      <div className="adm-cabecera">
        <h2 className="adm-titulo">{seccion.titulo}</h2>
        {items?.length > 0 && <button className="adm-boton" onClick={() => setEditando('nuevo')} disabled={ocupado}>+ Agregar {seccion.singular}</button>}
      </div>

      {aviso && <p className="adm-aviso">{aviso}</p>}
      {error && <p className="adm-error">{error}</p>}

      {items === null && <p>Cargando…</p>}

      {items?.length === 0 && (
        <div className="adm-vacio">
          <p>Esta sección todavía no tiene nada guardado, así que el sitio muestra el contenido que venía incluido.</p>
          <p>Cárgalo aquí para poder editarlo, o empieza desde cero.</p>
          <div className="adm-form__acciones">
            <button className="adm-boton" onClick={importar} disabled={ocupado}>Cargar contenido actual del sitio</button>
            <button className="adm-boton adm-boton--borde" onClick={() => setEditando('nuevo')} disabled={ocupado}>Empezar desde cero</button>
          </div>
        </div>
      )}

      {items?.length > 0 && (
        <ul className="adm-lista">
          {items.map((item, i) => (
            <li key={item.id} className={item.visible ? '' : 'oculto'}>
              {conFoto && (miniatura(item.datos) ? <img src={resolverFoto(miniatura(item.datos))} alt="" /> : <div className="adm-lista__sinfoto" />)}
              <div className="adm-lista__texto">
                <strong>{seccion.resumen(item.datos) || '(sin nombre)'}</strong>
                <span>{seccion.detalle(item.datos)}</span>
                {!item.visible && <span className="adm-etiqueta">Oculto</span>}
              </div>
              <div className="adm-lista__acciones">
                <button className="adm-icono" onClick={() => mover(i, -1)} disabled={ocupado || i === 0} aria-label="Subir" title="Subir">↑</button>
                <button className="adm-icono" onClick={() => mover(i, 1)} disabled={ocupado || i === items.length - 1} aria-label="Bajar" title="Bajar">↓</button>
                <button className="adm-boton adm-boton--chico" onClick={() => setEditando(item)} disabled={ocupado}>Editar</button>
                <button className="adm-boton adm-boton--chico adm-boton--borde" onClick={() => alternarVisible(item)} disabled={ocupado}>
                  {item.visible ? 'Ocultar' : 'Mostrar'}
                </button>
                <button className="adm-boton adm-boton--chico adm-boton--peligro" onClick={() => eliminar(item)} disabled={ocupado}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
