import { useState } from "react"
import { CircleAlert, Eye, EyeOff, LoaderCircle, MailCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useEmailAuthForm } from "../hooks/useEmailAuthForm"
import type { EmailAuthMode } from "../types/auth.types"

type FieldProps = {
  id: string
  label: string
  type: string
  autoComplete: string
  value: string
  error?: string
  hint?: string
  disabled: boolean
  onChange: React.ChangeEventHandler<HTMLInputElement>
}

function Field({ id, label, type, error, hint, ...inputProps }: FieldProps) {
  const [isVisible, setIsVisible] = useState(false)
  const isPassword = type === "password"
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          name={id}
          type={isPassword && isVisible ? "text" : type}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={isPassword ? "h-11 pr-12" : "h-11"}
          {...inputProps}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setIsVisible((prev) => !prev)}
            aria-label={isVisible ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-pressed={isVisible}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-md text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {isVisible ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-xs text-muted-foreground">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

export function EmailAuthForm({ mode }: { mode: EmailAuthMode }) {
  const form = useEmailAuthForm(mode)
  const isRegister = mode === "register"

  if (form.needsConfirmation) {
    return (
      <div
        role="status"
        className="flex animate-in flex-col items-center gap-2 rounded-lg bg-secondary p-6 text-center text-secondary-foreground duration-300 fade-in motion-reduce:animate-none"
      >
        <MailCheck className="size-8" />
        <p className="font-semibold">Revisa tu correo</p>
        <p className="text-sm">
          Si el correo es válido, te enviamos un enlace para confirmar tu
          cuenta.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={form.handleSubmit}
      noValidate
      className="flex flex-col gap-4"
    >
      <Field
        id="email"
        label="Correo electrónico"
        type="email"
        autoComplete="email"
        value={form.values.email}
        error={form.fieldErrors.email}
        disabled={form.isPending}
        onChange={form.handleChange}
      />
      <Field
        id="password"
        label="Contraseña"
        type="password"
        autoComplete={isRegister ? "new-password" : "current-password"}
        hint={isRegister ? "Mínimo 8 caracteres" : undefined}
        value={form.values.password}
        error={form.fieldErrors.password}
        disabled={form.isPending}
        onChange={form.handleChange}
      />
      {isRegister && (
        <Field
          id="confirmPassword"
          label="Confirmar contraseña"
          type="password"
          autoComplete="new-password"
          value={form.values.confirmPassword}
          error={form.fieldErrors.confirmPassword}
          disabled={form.isPending}
          onChange={form.handleChange}
        />
      )}

      {form.errorMessage && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-foreground"
        >
          <CircleAlert
            className="mt-0.5 size-4 shrink-0 text-destructive"
            aria-hidden="true"
          />
          {form.errorMessage}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        className="h-12 w-full text-base"
        disabled={form.isPending}
      >
        {form.isPending && <LoaderCircle className="animate-spin" />}
        {form.isPending
          ? isRegister
            ? "Creando cuenta…"
            : "Ingresando…"
          : isRegister
            ? "Crear cuenta"
            : "Iniciar sesión"}
      </Button>
    </form>
  )
}
