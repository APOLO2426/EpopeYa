import type { Session, User } from "@supabase/supabase-js"
import { z } from "zod"

// Refleja la tabla public.info_user
export const infoUserSchema = z.object({
  id: z.uuid(),
  nombre: z.string().nullable(),
  monedas: z.number().int(),
  boletos: z.number().int(),
  racha_actual: z.number().int(),
  racha_maxima: z.number().int(),
  ultima_actividad_at: z.string().nullable(),
  zona_horaria: z.string(),
  hora_recordatorio: z.string().nullable(),
  created_at: z.string(),
})

export type InfoUser = z.infer<typeof infoUserSchema>

export const loginSchema = z.object({
  email: z.email("Ingresa un correo válido"),
  password: z.string().min(1, "Ingresa tu contraseña"),
})

export const registerSchema = z
  .object({
    email: z.email("Ingresa un correo válido"),
    password: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres")
      .max(72, "La contraseña es demasiado larga"),
    confirmPassword: z.string().min(1, "Confirma tu contraseña"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Las contraseñas no coinciden",
  })

export type LoginValues = z.infer<typeof loginSchema>
export type RegisterValues = z.infer<typeof registerSchema>
export type EmailCredentials = Pick<LoginValues, "email" | "password">
export type EmailAuthMode = "login" | "register"

export type AuthContextValue = {
  session: Session | null
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}
