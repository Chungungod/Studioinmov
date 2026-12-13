import { lazy, Suspense } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Inicio from './pages/Inicio.jsx';
import QuienesSomos from './pages/QuienesSomos.jsx';
import Horarios from './pages/Horarios.jsx';
import Talleres from './pages/Talleres.jsx';
import Taller from './pages/Taller.jsx';
import Profesores from './pages/Profesores.jsx';
import Eventos from './pages/Eventos.jsx';
import Salas from './pages/Salas.jsx';
import Sala from './pages/Sala.jsx';
import Tarifas from './pages/Tarifas.jsx';
import ComoReservar from './pages/ComoReservar.jsx';
import { IntroPagina } from './components/Bloques.jsx';

// El panel se descarga solo cuando alguien entra a /admin.
const Admin = lazy(() => import('./admin/Admin.jsx'));

function NoEncontrada() {
  return (
    <>
      <IntroPagina kicker="ERROR 404" titulo="página no encontrada" bajada="La página que buscas no existe o cambió de dirección." />
      <div className="contenedor seccion"><Link className="boton boton--teal" to="/">Volver al inicio</Link></div>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="quienes-somos" element={<QuienesSomos />} />
        <Route path="horarios" element={<Horarios />} />
        <Route path="talleres" element={<Talleres />} />
        <Route path="talleres/:nombre" element={<Taller />} />
        <Route path="profesores" element={<Profesores />} />
        <Route path="eventos" element={<Eventos />} />
        <Route path="salas" element={<Salas />} />
        <Route path="salas/:nombre" element={<Sala />} />
        <Route path="tarifas" element={<Tarifas />} />
        <Route path="como-reservar" element={<ComoReservar />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}
