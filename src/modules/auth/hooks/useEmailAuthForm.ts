import { useState, type ChangeEvent, type FormEvent } from "react"
import {
  loginSchema,
  registerSchema,
  type EmailAuthMode,
} from "../types/auth.types"
import { useEmailSignIn } from "./useEmailSignIn"
import { useEmailSignUp } from "./useEmailSignUp"

type FieldName = "email" | "password" | "confirmPassword"
type FieldErrors = Partial<Record<FieldName, string>>

const initialValues = { email: "", password: "", confirmPassword: "" }

// Estado, validacion (zod) y envio del formulario de correo y contraseña.
export function useEmailAuthForm(mode: EmailAuthMode) {
  const [values, setValues] = useState(initialValues)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const signIn = useEmailSignIn()
  const signUp = useEmailSignUp()

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const schema = mode === "login" ? loginSchema : registerSchema
    const result = schema.safeParse({ ...values, email: values.email.trim() })

    if (!result.success) {
      const errors: FieldErrors = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0] as FieldName
        errors[field] ??= issue.message
      }
      setFieldErrors(errors)
      return
    }

    const credentials = {
      email: result.data.email,
      password: result.data.password,
    }
    if (mode === "login") signIn.signIn(credentials)
    else signUp.signUp(credentials)
  }

  const active = mode === "login" ? signIn : signUp

  return {
    values,
    fieldErrors,
    handleChange,
    handleSubmit,
    isPending: active.isPending,
    errorMessage: active.errorMessage,
    needsConfirmation: mode === "register" && signUp.needsConfirmation,
  }
}
