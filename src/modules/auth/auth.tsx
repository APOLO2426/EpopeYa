import { useState } from "react"
import { CircleAlert } from "lucide-react"
import { AuthModeTabs } from "./_components/AuthModeTabs"
import { EmailAuthForm } from "./_components/EmailAuthForm"
import { GoogleSignInButton } from "./_components/GoogleSignInButton"
import { useGoogleSignIn } from "./hooks/useGoogleSignIn"
import type { EmailAuthMode } from "./types/auth.types"

// Pantalla unica de acceso. Google crea la cuenta en el primer ingreso;
// con correo se alterna entre iniciar sesion y crear cuenta.
export function Auth() {
  const [mode, setMode] = useState<EmailAuthMode>("login")
  const { signInWithGoogle, isPending, errorMessage } = useGoogleSignIn()

  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <section className="flex w-full max-w-sm animate-in flex-col gap-6 rounded-2xl border border-border/50 bg-card p-6 text-card-foreground shadow-sm duration-300 fade-in slide-in-from-bottom-2 motion-reduce:animate-none">
        <header className="flex flex-col gap-1 text-center">
          <h1 className="text-3xl font-bold tracking-tight">EpopeYa</h1>
          <p className="text-sm text-muted-foreground">
            Crónicas interactivas de Sucre
          </p>
        </header>

        <div className="flex flex-col gap-3">
          <GoogleSignInButton
            onClick={() => signInWithGoogle()}
            isPending={isPending}
          />
          {errorMessage && (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm"
            >
              <CircleAlert
                className="mt-0.5 size-4 shrink-0 text-destructive"
                aria-hidden="true"
              />
              {errorMessage}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border/60" />
          o con tu correo
          <span className="h-px flex-1 bg-border/60" />
        </div>

        <div className="flex flex-col gap-4">
          <AuthModeTabs mode={mode} onChange={setMode} />
          {/* key reinicia el formulario al cambiar de modo */}
          <EmailAuthForm key={mode} mode={mode} />
        </div>
      </section>
    </main>
  )
}
