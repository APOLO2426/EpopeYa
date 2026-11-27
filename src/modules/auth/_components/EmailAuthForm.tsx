import { LoaderCircle, MailCheck } from "lucide-react"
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
  disabled: boolean
  onChange: React.ChangeEventHandler<HTMLInputElement>
}

function Field({ id, label, error, ...inputProps }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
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
        className="flex flex-col items-center gap-2 rounded-md bg-secondary p-4 text-center text-secondary-foreground"
      >
        <MailCheck className="size-6" />
        <p className="text-sm font-medium">Revisa tu correo</p>
        <p className="text-xs">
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
        <p role="alert" className="text-center text-sm text-destructive">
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
        {isRegister ? "Crear cuenta" : "Iniciar sesión"}
      </Button>
    </form>
  )
}
