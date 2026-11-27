# Design - Modulo Auth

> Diseño por ingenieria inversa del modulo `src/modules/auth`. Documenta como la
> implementacion actual satisface la spec y respeta `docs/constitution.md`.

## Estructura de carpetas (constitution principio 2)

```
src/modules/auth/
├── auth.tsx                 # Pantalla /login
├── forgot-password.tsx      # Pantalla /forgot-password
├── reset-password.tsx       # Pantalla /reset-password
├── types/auth.ts            # Schemas zod + tipos inferidos (fuente de verdad)
├── utils/validators.ts      # Envuelven los schemas con funcionValidateWithSchema
├── hooks/
│   ├── useLoginForm.ts
│   ├── useForgotPasswordForm.ts
│   └── useResetPasswordForm.ts
└── _components/
    ├── LoginForm.tsx
    ├── ForgotPasswordForm.tsx
    ├── ResetPasswordForm.tsx
    └── AuthCardShell.tsx    # Shell visual compartido (logo + card)
```

## Separacion logica / presentacion

- **Presentacion**: `*.tsx` y `_components/*` solo reciben props y renderizan.
- **Logica**: los hooks orquestan estado, validacion y llamadas al AuthContext.
- **Validacion**: schemas zod en `types/`; `utils/validators` los ejecutan via
  el helper compartido `src/lib/validation.ts` (`funcionValidateWithSchema`).
- **Errores**: todos los `catch` usan `handleAppError` (`src/lib/errorhandler.ts`).

## Dependencias externas

- `AuthContext` (via `useAuth`): `login`, `forgotPassword`, `updatePassword`,
  `isAuthenticated`, `isChecking`.
- `react-router-dom`: navegacion y guards.
- `zod` v4: validacion de formularios.

## Enrutado y guards (satisface R1.9, R3.2)

```
PublicRoute    -> /login, /register, /forgot-password   (redirige a /paciente si hay sesion)
(sin guard)    -> /reset-password                        (requiere sesion recovery de Supabase)
ProtectedRoute -> RootLayout -> /paciente                (redirige a /login sin sesion)
```

`PublicRoute`, `ProtectedRoute` y `AuthLoader` viven en `src/components/shared`
porque son infraestructura de routing global, no especificos del modulo.

## Flujos

### Login (R1)
1. `useLoginForm` valida con `loginSchema`.
2. Si pasa, llama `login(email, password)`.
3. Exito -> `navigate("/paciente", { replace: true })`.
4. Error -> `setServerError(handleAppError(error))`.

### Recuperacion (R2)
1. `useForgotPasswordForm` valida con `forgotPasswordSchema`.
2. Llama `forgotPassword(email)` -> `resetPasswordForEmail` con
   `redirectTo = ${origin}/reset-password`.
3. Exito -> `isSent = true` -> pantalla de confirmacion neutra.
4. Reenvio con cooldown de 30s: el hook usa `useCountdown` (`src/hooks`),
   expone `secondsLeft`, `canResend` y `funcionResend`. Cada reenvio exitoso
   reinicia el contador. (R2.8-R2.10)

### Restablecimiento (R3)
1. Supabase crea sesion de recovery al abrir el enlace.
2. `useResetPasswordForm` valida con `resetPasswordSchema` (incluye `.refine`
   para coincidencia de contrasenas).
3. Llama `updatePassword(newPassword)`.
4. Exito -> `navigate("/login")` con mensaje en `location.state`.

## Diseño visual (constitution principio 5 + skill ux-ui)

- `/login`, `/forgot-password`, `/reset-password`: card centrada, mobile-first.
- Tokens de color del sistema (primary azul marino, accent teal).
- Feedback consistente con el componente `AuthFeedback` (error / exito).
- Estados de carga en botones; controles deshabilitados durante el envio.

## Seguridad (constitution principio 3)

- Mensaje de recuperacion neutro (no revela si el correo existe) -> R2.5.
- Sin exposicion de detalles internos: `handleAppError` traduce a mensajes
  genericos en espanol.
- Aviso de tratamiento de datos conforme a normativa de Bolivia en /login.

## Trazabilidad spec -> codigo

| Requisito | Implementacion |
|-----------|----------------|
| R1.1-R1.8 | `auth.tsx`, `LoginForm.tsx`, `useLoginForm.ts`, `loginSchema` |
| R1.9, R1.11 | `PublicRoute`, `location.state` en `auth.tsx` |
| R2.* | `forgot-password.tsx`, `useForgotPasswordForm.ts`, `forgotPasswordSchema` |
| R3.* | `reset-password.tsx`, `useResetPasswordForm.ts`, `resetPasswordSchema`, ruta sin guard |
| R4.* | `src/lib/validation.ts`, `src/lib/errorhandler.ts`, estructura de carpetas |

## Riesgos / deuda tecnica

- `/reset-password` no distingue "sin sesion de recovery" de otros errores
  (ver pregunta abierta 2 de la spec).
- Destino post-login fijo para todos los roles (pregunta abierta 1).
