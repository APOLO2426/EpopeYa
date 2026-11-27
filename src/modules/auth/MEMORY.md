# MEMORY.md - modulo auth
Spec: `specs/authteticacion/01-screen-login/requirements.md` (Google). Por pedido del usuario tambien correo + password (crear cuenta e iniciar sesion). El `design.md` de esa carpeta es de otro proyecto: no aplica.

## Estructura
- `types/auth.types.ts`: zod `infoUserSchema` (refleja `public.info_user`) y `AuthContextValue`.
- `services/` (solo Supabase): `service_auth_signInWithGoogle`, `service_auth_signOut`, `service_auth_onAuthStateChange`, `service_auth_getProfile`, `service_auth_signInWithEmail`, `service_auth_signUpWithEmail` (devuelve needsConfirmation).
- `hooks/` (uno por service): `useGoogleSignIn`, `useSignOut`, `useAuthSession` (listener de sesion), `useProfile`, `useEmailSignIn`, `useEmailSignUp`, `useEmailAuthForm` (estado + validacion zod del formulario); `useAuth` lee el contexto.
- `context/`: `AuthContext` + `AuthProvider` (persistencia de sesion en toda la app).
- `_components/`: `GoogleSignInButton`, `GoogleIcon`, `EmailAuthForm` (SVG, lucide no trae logo Google).
- `utils/getAuthErrorMessage.ts`: errores en español.
- `auth.tsx`: pantalla unica de acceso (crear cuenta = primer login con Google; el trigger de la BD crea info_user y mascota).

## Decisiones
- Persistencia: cliente `src/lib/supabase.ts` con persistSession, autoRefreshToken, PKCE. El estado llega por `onAuthStateChange` (INITIAL_SESSION).
- Sin router: `App.tsx` muestra `AuthLoader` / `Auth` / `Home` segun sesion. Si se agrega router, mover el guard a rutas.
- Registro por correo: password min 8 (zod); mensaje neutro "Revisa tu correo" si Supabase exige confirmacion (no revela si el correo existe).`n- `useSignOut` limpia el cache de TanStack Query.
- `zod` se importa pero NO esta en package.json (viene transitivo): pendiente `npm install zod` con aprobacion.

## Pendiente (configuracion manual en Supabase/Google)`n- Auth > Providers > Email: decidir si se exige confirmar correo (hoy lo define el dashboard).
- Activar proveedor Google en Auth > Providers (Client ID y Secret de Google Cloud).
- Authorized redirect URI en Google Cloud: `https://fnzmutmetwhpealkocbm.supabase.co/auth/v1/callback`.
- Agregar la URL del front (ej. `http://localhost:5173`) en Auth > URL Configuration > Redirect URLs.
- Desactivar Anonymous sign-ins (recordar al usuario).
