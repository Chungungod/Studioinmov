import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Con rutas limpias (/talleres/danza-moderna) los archivos deben pedirse desde
// la raíz ('/'); si no, al recargar una página interna no cargarían.
// Con VITE_HASH_ROUTER=1 (rutas con #) se usa './' para que funcione desde
// cualquier carpeta o subdirección.
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env };
  return {
    plugins: [react()],
    base: env.VITE_HASH_ROUTER === '1' ? './' : '/',
  };
});
