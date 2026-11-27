// Mensajes genericos en español, sin exponer detalles internos de la BD.
export function getChapterErrorMessage(
  error: unknown,
  fallback = "Algo salió mal. Inténtalo de nuevo."
): string {
  const message = error instanceof Error ? error.message.toLowerCase() : ""

  if (message.includes("failed to fetch") || message.includes("network")) {
    return "No se pudo conectar. Revisa tu conexión a internet."
  }
  if (message.includes("no es la escena actual")) {
    return "Tu progreso cambió en otro dispositivo. Recargamos la escena."
  }
  return fallback
}
