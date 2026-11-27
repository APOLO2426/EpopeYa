import { erasCatalog } from "../utils/erasCatalog"
import type { Era } from "../types/eras.types"

// Puente entre el catalogo de eras y la interfaz. Solo expone las eras ordenadas
// y valida que una era sea accesible antes de seleccionarla.
export function useEras(onSelectEra: (era: Era) => void) {
  const eras = [...erasCatalog].sort((a, b) => a.orden - b.orden)

  const selectEra = (era: Era) => {
    if (era.disponible) onSelectEra(era)
  }

  return { eras, selectEra }
}
