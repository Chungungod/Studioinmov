import { useId, useState } from 'react';
import { resolverFoto } from '../data/secciones.js';
import { subirFoto } from './fotos.js';

// Valor vacío para cada tipo de campo.
const vacio = (campo) => {
  if (['lista', 'listaComas', 'filas', 'fotos'].includes(campo.tipo)) return [];
  if (campo.tipo === 'siNo') return false;
  return '';
};
export const registroVacio = (campos) => Object.fromEntries(campos.map((c) => [c.clave, vacio(c)]));

function CampoFoto({ valor, onChange, carpeta }) {
  const [subiendo, setSubiendo] = useState(false);
  const [error, setError] = useState('');

  async function elegir(e) {
    const archivo = e.target.files?.[0];
    e.target.value = '';
    if (!archivo) return;
    setSubiendo(true); setError('');
    try { onChange(await subirFoto(archivo, carpeta)); }
    catch (err) { setError(`No se pudo subir la foto: ${err.message}`); }
    finally { setSubiendo(false); }
  }

  return (
    <div className="adm-foto">
      {valor ? <img src={resolverFoto(valor)} alt="" /> : <div className="adm-foto__vacia">Sin foto</div>}
      <div>
        <label className="adm-boton adm-boton--borde">
          {subiendo ? 'Subiendo…' : valor ? 'Cambiar foto' : 'Subir foto'}
          <input type="file" accept="image/*" onChange={elegir} disabled={subiendo} hidden />
        </label>
        {valor && !subiendo && <button type="button" className="adm-link" onClick={() => onChange('')}>Quitar foto</button>}
        {error && <p className="adm-error">{error}</p>}
      </div>
    </div>
  );
}

// Varias fotos: se agregan de a una o varias a la vez, se ordenan y se quitan.
function CampoFotos({ valor, onChange, carpeta }) {
  const [subiendo, setSubiendo] = useState(0);
  const [error, setError] = useState('');

  async function elegir(e) {
    const archivos = [...(e.target.files || [])];
    e.target.value = '';
    if (!archivos.length) return;
    setSubiendo(archivos.length); setError('');
    const nuevas = [];
    for (const archivo of archivos) {
      try { nuevas.push(await subirFoto(archivo, carpeta)); }
      catch (err) { setError(`No se pudo subir "${archivo.name}": ${err.message}`); }
      setSubiendo((n) => n - 1);
    }
    onChange([...valor, ...nuevas]);
  }
  const mover = (i, paso) => {
    const copia = [...valor];
    [copia[i], copia[i + paso]] = [copia[i + paso], copia[i]];
    onChange(copia);
  };

  return (
    <div className="adm-galeria">
      {valor.map((f, i) => (
        <figure key={f + i}>
          <img src={resolverFoto(f)} alt="" />
          <figcaption>
            <button type="button" className="adm-icono" onClick={() => mover(i, -1)} disabled={i === 0} aria-label="Mover antes">←</button>
            <button type="button" className="adm-icono" onClick={() => mover(i, 1)} disabled={i === valor.length - 1} aria-label="Mover después">→</button>
            <button type="button" className="adm-icono adm-icono--peligro" onClick={() => onChange(valor.filter((_, j) => j !== i))} aria-label="Quitar foto">✕</button>
          </figcaption>
        </figure>
      ))}
      <label className="adm-galeria__agregar">
        {subiendo ? `Subiendo ${subiendo}…` : '+ Agregar fotos'}
        <input type="file" accept="image/*" multiple onChange={elegir} disabled={subiendo > 0} hidden />
      </label>
      {error && <p className="adm-error">{error}</p>}
    </div>
  );
}

function Campo({ campo, valor, onChange, carpeta }) {
  const id = useId();
  let control;
  switch (campo.tipo) {
    case 'fecha':
      control = <input id={id} type="date" value={valor ?? ''} onChange={(e) => onChange(e.target.value)} />;
      break;
    case 'textoLargo':
      control = <textarea id={id} rows={4} value={valor ?? ''} onChange={(e) => onChange(e.target.value)} />;
      break;
    case 'lista':
      control = <textarea id={id} rows={3} value={(valor || []).join('\n')}
        onChange={(e) => onChange(e.target.value.split('\n'))} />;
      break;
    case 'listaComas':
      control = <input id={id} value={(valor || []).join(', ')}
        onChange={(e) => onChange(e.target.value.split(',').map((t) => t.trimStart()))} />;
      break;
    case 'opciones':
      control = (
        <select id={id} value={valor ?? ''} onChange={(e) => onChange(e.target.value)}>
          {campo.opciones.map((o) => <option key={o.valor} value={o.valor}>{o.texto}</option>)}
        </select>
      );
      break;
    case 'siNo':
      return (
        <label className="adm-check">
          <input type="checkbox" checked={!!valor} onChange={(e) => onChange(e.target.checked)} /> {campo.etiqueta}
        </label>
      );
    case 'foto':
      control = <CampoFoto valor={valor} onChange={onChange} carpeta={carpeta} />;
      break;
    case 'fotos':
      control = <CampoFotos valor={valor || []} onChange={onChange} carpeta={carpeta} />;
      break;
    case 'filas':
      control = <CampoFilas campo={campo} valor={valor || []} onChange={onChange} carpeta={carpeta} />;
      break;
    default:
      control = <input id={id} value={valor ?? ''} onChange={(e) => onChange(e.target.value)} />;
  }
  return (
    <div className="adm-campo">
      <label htmlFor={id}>{campo.etiqueta}{campo.obligatorio && ' *'}</label>
      {control}
      {campo.ayuda && <small>{campo.ayuda}</small>}
    </div>
  );
}

function CampoFilas({ campo, valor, onChange, carpeta }) {
  const cambiar = (i, clave, v) => onChange(valor.map((f, j) => (j === i ? { ...f, [clave]: v } : f)));
  const mover = (i, paso) => {
    const copia = [...valor];
    [copia[i], copia[i + paso]] = [copia[i + paso], copia[i]];
    onChange(copia);
  };
  return (
    <div className="adm-filas">
      {valor.map((fila, i) => (
        <div key={i} className="adm-fila">
          <div className="adm-fila__campos">
            {campo.subcampos.map((sc) => (
              <Campo key={sc.clave} campo={sc} valor={fila[sc.clave]} carpeta={carpeta} onChange={(v) => cambiar(i, sc.clave, v)} />
            ))}
          </div>
          <div className="adm-fila__acciones">
            <button type="button" className="adm-icono" onClick={() => mover(i, -1)} disabled={i === 0} aria-label="Subir">↑</button>
            <button type="button" className="adm-icono" onClick={() => mover(i, 1)} disabled={i === valor.length - 1} aria-label="Bajar">↓</button>
            <button type="button" className="adm-icono adm-icono--peligro" onClick={() => onChange(valor.filter((_, j) => j !== i))} aria-label="Quitar">✕</button>
          </div>
        </div>
      ))}
      <button type="button" className="adm-boton adm-boton--borde"
        onClick={() => onChange([...valor, registroVacio(campo.subcampos)])}>+ {campo.textoAgregar || 'Agregar'}</button>
    </div>
  );
}

// Limpia los datos antes de guardar: saca espacios y líneas vacías de las listas.
function limpiar(campos, datos) {
  const salida = { ...datos };
  for (const c of campos) {
    const v = salida[c.clave];
    if (c.tipo === 'lista' || c.tipo === 'listaComas') salida[c.clave] = (v || []).map((t) => t.trim()).filter(Boolean);
    else if (c.tipo === 'filas') salida[c.clave] = (v || []).map((f) => limpiar(c.subcampos, f));
    else if (typeof v === 'string') salida[c.clave] = v.trim();
  }
  return salida;
}

export default function Formulario({ seccion, inicial, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(() => ({ ...registroVacio(seccion.campos), ...inicial }));
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  async function enviar(e) {
    e.preventDefault();
    const faltan = seccion.campos.filter((c) => c.obligatorio && !String(datos[c.clave] ?? '').trim());
    if (faltan.length) { setError(`Completa: ${faltan.map((c) => c.etiqueta).join(', ')}.`); return; }
    setGuardando(true); setError('');
    try { await onGuardar(limpiar(seccion.campos, datos)); }
    catch (err) { setError(`No se pudo guardar: ${err.message}`); setGuardando(false); }
  }

  return (
    <form className="adm-form" onSubmit={enviar}>
      {seccion.campos.map((c) => (
        <Campo key={c.clave} campo={c} valor={datos[c.clave]} carpeta={seccion.id}
          onChange={(v) => setDatos((d) => ({ ...d, [c.clave]: v }))} />
      ))}
      {error && <p className="adm-error">{error}</p>}
      <div className="adm-form__acciones">
        <button type="submit" className="adm-boton" disabled={guardando}>{guardando ? 'Guardando…' : 'Guardar'}</button>
        <button type="button" className="adm-boton adm-boton--borde" onClick={onCancelar} disabled={guardando}>Cancelar</button>
      </div>
    </form>
  );
}
