import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase.js';
import { secciones } from '../data/secciones.js';
import { marca } from '../data/imagenes.js';
import Seccion from './Seccion.jsx';
import './admin.css';

function Marco({ children, derecha }) {
  return (
    <div className="adm">
      <header className="adm-barra">
        <Link to="/"><img src={marca.logo} alt="Studio INMOV" /></Link>
        <span className="adm-barra__titulo">Administración</span>
        <div className="adm-barra__derecha">{derecha}</div>
      </header>
      <main className="adm-cuerpo">{children}</main>
    </div>
  );
}

function Ingreso() {
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [estado, setEstado] = useState({ cargando: false, error: '', aviso: '' });

  async function entrar(e) {
    e.preventDefault();
    setEstado({ cargando: true, error: '', aviso: '' });
    const { error } = await supabase.auth.signInWithPassword({ email: correo.trim(), password: clave });
    setEstado({ cargando: false, error: error ? 'Correo o contraseña incorrectos.' : '', aviso: '' });
  }

  async function recuperar() {
    if (!correo.trim()) { setEstado({ cargando: false, error: 'Escribe tu correo primero.', aviso: '' }); return; }
    const { error } = await supabase.auth.resetPasswordForEmail(correo.trim(), { redirectTo: window.location.href });
    setEstado({ cargando: false, error: error ? `No se pudo enviar: ${error.message}` : '', aviso: error ? '' : 'Te enviamos un correo con un link para crear una nueva contraseña.' });
  }

  return (
    <form className="adm-form adm-ingreso" onSubmit={entrar}>
      <h1 className="adm-titulo">Ingresar</h1>
      <div className="adm-campo"><label htmlFor="correo">Correo</label>
        <input id="correo" type="email" autoComplete="email" value={correo} onChange={(e) => setCorreo(e.target.value)} required /></div>
      <div className="adm-campo"><label htmlFor="clave">Contraseña</label>
        <input id="clave" type="password" autoComplete="current-password" value={clave} onChange={(e) => setClave(e.target.value)} required /></div>
      {estado.error && <p className="adm-error">{estado.error}</p>}
      {estado.aviso && <p className="adm-aviso">{estado.aviso}</p>}
      <button className="adm-boton" disabled={estado.cargando}>{estado.cargando ? 'Entrando…' : 'Entrar'}</button>
      <button type="button" className="adm-link" onClick={recuperar}>Olvidé mi contraseña</button>
    </form>
  );
}

function NuevaClave({ onListo }) {
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');
  async function guardar(e) {
    e.preventDefault();
    if (clave.length < 8) { setError('Usa al menos 8 caracteres.'); return; }
    const { error } = await supabase.auth.updateUser({ password: clave });
    if (error) setError(`No se pudo guardar: ${error.message}`); else onListo();
  }
  return (
    <form className="adm-form adm-ingreso" onSubmit={guardar}>
      <h1 className="adm-titulo">Nueva contraseña</h1>
      <div className="adm-campo"><label htmlFor="nueva">Escribe tu nueva contraseña</label>
        <input id="nueva" type="password" autoComplete="new-password" value={clave} onChange={(e) => setClave(e.target.value)} required /></div>
      {error && <p className="adm-error">{error}</p>}
      <button className="adm-boton">Guardar contraseña</button>
    </form>
  );
}

export default function Admin() {
  const [sesion, setSesion] = useState(undefined);
  const [recuperando, setRecuperando] = useState(false);
  const [actual, setActual] = useState(secciones[0].id);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSesion(data.session));
    const { data } = supabase.auth.onAuthStateChange((evento, s) => {
      setSesion(s);
      if (evento === 'PASSWORD_RECOVERY') setRecuperando(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (!supabase) {
    return (
      <Marco>
        <div className="adm-vacio">
          <h1 className="adm-titulo">Falta conectar la base de datos</h1>
          <p>El panel necesita las claves de Supabase en el archivo <code>.env</code>. Revisa la sección "Panel de administración" del README.</p>
        </div>
      </Marco>
    );
  }
  if (sesion === undefined) return <Marco><p>Cargando…</p></Marco>;
  if (recuperando && sesion) return <Marco><NuevaClave onListo={() => setRecuperando(false)} /></Marco>;
  if (!sesion) return <Marco><Ingreso /></Marco>;

  const salir = <>
    <span className="adm-barra__correo">{sesion.user.email}</span>
    <a className="adm-boton adm-boton--chico adm-boton--borde" href="./" target="_blank" rel="noreferrer">Ver sitio</a>
    <button className="adm-boton adm-boton--chico adm-boton--borde" onClick={() => supabase.auth.signOut()}>Salir</button>
  </>;

  return (
    <Marco derecha={salir}>
      <nav className="adm-pestanas" aria-label="Secciones">
        {secciones.map((s) => (
          <button key={s.id} className={s.id === actual ? 'activa' : ''} aria-current={s.id === actual} onClick={() => setActual(s.id)}>
            {s.titulo}
          </button>
        ))}
      </nav>
      <Seccion key={actual} seccion={secciones.find((s) => s.id === actual)} />
    </Marco>
  );
}
