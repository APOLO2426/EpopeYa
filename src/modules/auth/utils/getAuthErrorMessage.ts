// Traduce errores de Auth a mensajes genericos en español, sin detalles internos.
export function getAuthErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message.toLowerCase() : ""
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code: unknown }).code)
      : ""

  if (code === "invalid_credentials" || message.includes("invalid login")) {
    return "Correo o contraseña incorrectos."
  }
  if (code === "email_not_confirmed") {
    return "Confirma tu correo antes de iniciar sesión."
  }
  if (code === "weak_password") {
    return "La contraseña es demasiado débil. Usa una más segura."
  }
  if (code.includes("rate_limit") || message.includes("rate limit")) {
    return "Demasiados intentos. Espera unos minutos e inténtalo de nuevo."
  }
  if (message.includes("provider is not enabled")) {
    return "Este método de acceso no está disponible por el momento."
  }
  if (message.includes("failed to fetch") || message.includes("network")) {
    return "No se pudo conectar. Revisa tu conexión a internet."
  }
  return "No se pudo completar la autenticación. Inténtalo de nuevo."
}
