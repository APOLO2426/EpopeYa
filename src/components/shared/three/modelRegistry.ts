import { Bell } from "lucide-react"
import { CampanaLibertad } from "./models/CampanaLibertad"
import type { ModelEntry } from "./modelRegistry.types"

// Clave = coleccionable.modelo_3d en la BD.
export const modelRegistry: Record<string, ModelEntry> = {
  "campana-libertad": {
    Component: CampanaLibertad,
    actionLabel: "Repicar campana",
    actionIcon: Bell,
    cameraPosition: [0, 0.6, 5.2],
    target: [0, 0.1, 0],
  },
}
