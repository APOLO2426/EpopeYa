import { useState } from "react"
import type { Escena, SceneStep } from "../types/capitulo.types"

// Secuencia de lectura de una escena: narrador -> mascota -> accion.
// Se omiten los pasos sin texto. El componente se monta con key={escena.id},
// asi el paso vuelve a cero en cada escena.
export function useScenePlayback(escena: Escena) {
  const steps: SceneStep[] = [
    ...(escena.contenido_narrativo ? (["narrador"] as const) : []),
    ...(escena.dialogo_mascota ? (["mascota"] as const) : []),
    "accion",
  ]
  const [stepIndex, setStepIndex] = useState(0)

  const step = steps[Math.min(stepIndex, steps.length - 1)]

  const advance = () =>
    setStepIndex((prev) => Math.min(prev + 1, steps.length - 1))

  return { step, advance }
}
