import { useState } from "react"
import { EmailAuthForm } from "./_components/EmailAuthForm"
import { GoogleSignInButton } from "./_components/GoogleSignInButton"
import { useGoogleSignIn } from "./hooks/useGoogleSignIn"
import type { EmailAuthMode } from "./types/auth.types"

// Pantalla unica de acceso. Google crea la cuenta en el primer ingreso;
// con correo se alterna entre iniciar sesion y crear cuenta.
export function Auth() {
  const [mode, setMode] = useState<EmailAuthMode>("login")
  const { signInWithGoogle, isPending, errorMessage } = useGoogleSignIn()
  const isRegister = mode === "register"

  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <section className="flex w-full max-w-sm flex-col gap-5 rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
        <header className="flex flex-col gap-1 text-center">
          <h1 className="text-2xl font-semibold">EpopeYa</h1>
          <p className="text-sm text-muted-foreground">
            {isRegister
              ? "Crea tu cuenta para empezar"
              : "Crónicas interactivas de Sucre"}
          </p>
        </header>

        <div className="flex flex-col gap-3">
          <GoogleSignInButton
            onClick={() => signInWithGoogle()}
            isPending={isPending}
          />
          {errorMessage && (
            <p role="alert" className="text-center text-sm text-destructive">
              {errorMessage}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          o con tu correo
          <span className="h-px flex-1 bg-border" />
        </div>

        {/* key reinicia el formulario al cambiar de modo */}
        <EmailAuthForm key={mode} mode={mode} />

        <p className="text-center text-sm text-muted-foreground">
          {isRegister ? "¿Ya tienes cuenta?" : "¿Aún no tienes cuenta?"}{" "}
          <button
            type="button"
            className="font-medium text-primary underline-offset-4 hover:underline"
            onClick={() => setMode(isRegister ? "login" : "register")}
          >
            {isRegister ? "Inicia sesión" : "Crea una"}
          </button>
        </p>
      </section>
    </main>
  )
}
