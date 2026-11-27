import type { ComponentType } from "react"
import type { LucideIcon } from "lucide-react"

// Props comunes a todo modelo 3D de coleccionable.
export type ModelProps = {
  // Contador de la accion interactiva (ej. repicar). Cambia en cada pulsacion.
  actionCount: number
}

export type ModelEntry = {
  Component: ComponentType<ModelProps>
  // Texto del boton de accion; sin accion, el visor no muestra boton.
  actionLabel?: string
  actionIcon?: LucideIcon
  // Posicion inicial de la camara y punto al que mira.
  cameraPosition: [number, number, number]
  target: [number, number, number]
}
