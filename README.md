# Studio INMOV — sitio web (React)

Sitio del estudio de danza, pilates y yoga Studio INMOV, migrado desde el mockup.
Hecho con **React 18 + Vite + React Router**.

## Cómo correrlo

```bash
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run build     # versión final en la carpeta dist/
npm run preview   # revisar la versión final
```

## Dónde se edita el contenido

Todo el texto vive en `src/data/`, separado del diseño:

| Archivo | Qué contiene |
|---|---|
| `sitio.js` | Links de AgendaPro, Instagram y WhatsApp, dirección y menú |
| `contenido.js` | Inicio, biodanza, quiénes somos, horarios, talleres, profesores, eventos, salas y tarifas |
| `reservas.js` | Página "Cómo reservar" (términos y condiciones) |
| `imagenes.js` | Qué imagen usa cada sección |

Los textos entre `[corchetes]` están pendientes.
Para poner fotos reales, reemplaza los archivos de `src/assets/img/` con el mismo nombre.
Para activar el botón de WhatsApp, completa `WHATSAPP_URL` en `sitio.js`.

## Panel de administración (/admin)

Talleres, profesores, horarios, tarifas y eventos se editan desde `/admin`, sin tocar código.
El contenido se guarda en [Supabase](https://supabase.com) (plan gratuito).
Mientras Supabase no esté configurado, el sitio muestra el contenido de `src/data/contenido.js`.

### Configuración (una sola vez)

1. **Crear el proyecto:** entra a supabase.com, crea una cuenta y luego un proyecto nuevo (*New project*). Guarda la contraseña de la base de datos en un lugar seguro.
2. **Crear las tablas:** abre `supabase/configuracion.sql` y cambia `CORREO-DE-LA-ADMIN@ejemplo.com` (última línea) por el correo de quien administrará. En Supabase, ve a **SQL Editor > New query**, pega el archivo completo y presiona **Run**.
3. **Crear el usuario de la admin:** en **Authentication > Users > Add user > Create new user**, usa el mismo correo, una contraseña y marca *Auto Confirm User*.
4. **Cerrar el registro público:** en **Authentication > Sign In / Providers**, desactiva *Allow new users to sign up*. Así nadie más puede crear cuentas.
5. **Configurar la recuperación de contraseña:** en **Authentication > URL Configuration**, pon la dirección del sitio en *Site URL* y agrega `https://TU-SITIO/admin` y `http://localhost:5173/admin` en *Redirect URLs*. Esto hace funcionar "Olvidé mi contraseña".
6. **Copiar las claves:** en **Project Settings > API** están la *Project URL* y la clave *anon public*.
   - **En tu computador:** copia `.env.example` como `.env` y completa ambas.
   - **En Netlify o Vercel:** agrega las mismas dos variables (`VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`) en la configuración del sitio y vuelve a publicar.
7. **Cargar el contenido actual:** entra a `/admin` y, en cada pestaña, presiona **Cargar contenido actual del sitio**.

### Uso diario

- **Agregar:** usa el botón **+ Agregar**.
- **Dar de baja:** usa **Ocultar**. El registro desaparece del sitio pero queda guardado, y con **Mostrar** vuelve a aparecer. **Eliminar** lo borra para siempre.
- **Ordenar:** usa las flechas ↑ ↓.
- **Fotos:** se suben desde el formulario y se achican solas.
- **Ver los cambios:** se ven en el sitio al recargar la página.
- **Sumar otra administradora:** crea su usuario (paso 3) y corre en el SQL Editor:
  `insert into public.admins (email) values ('su-correo@ejemplo.com');`

El plan gratuito de Supabase pausa el proyecto si pasa una semana sin visitas. Si eso pasa, se reactiva con un clic desde supabase.com.

## Páginas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/quienes-somos` | Quiénes somos |
| `/horarios` | Clases y horarios |
| `/talleres` | Talleres |
| `/profesores` | Profesores |
| `/eventos` | Eventos |
| `/salas` | Salas |
| `/tarifas` | Tarifas |
| `/como-reservar` | Cómo reservar y condiciones |
| `/admin` | Panel de administración |

## Publicar

- **Netlify:** sube la carpeta `dist/` (ya incluye `_redirects` para las rutas).
- **Vercel:** importa el proyecto; `vercel.json` ya resuelve las rutas.
- **Hosting sin redirecciones:** compila con `VITE_HASH_ROUTER=1 npm run build` para usar rutas con `#`.

## Estructura

```
src/
  admin/        Panel de administración (/admin)
  components/   Layout (menú y pie), bloques reutilizables, íconos
  lib/          Conexión con Supabase y lectura del contenido
  pages/        Una página por ruta
  data/         Todo el contenido editable
  assets/       Logo, textura de papel, ilustraciones e imágenes
  styles.css    Colores, tipografías (Outfit + Montserrat) y estilos
supabase/
  configuracion.sql   Tablas, permisos y carpeta de fotos
```
