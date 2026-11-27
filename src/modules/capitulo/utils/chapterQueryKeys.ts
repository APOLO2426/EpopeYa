export const chapterQueryKeys = {
  byEra: (eraId: string) => ["capitulo", "era", eraId] as const,
  scenes: (capituloId: string) => ["capitulo", capituloId, "escenas"] as const,
  progress: (capituloId: string, userId: string) =>
    ["capitulo", capituloId, "progreso", userId] as const,
  tests: (capituloId: string) => ["capitulo", capituloId, "tests"] as const,
  completedTests: (capituloId: string, userId: string) =>
    ["capitulo", capituloId, "tests-completados", userId] as const,
  collectible: (coleccionableId: string) =>
    ["coleccionable", coleccionableId] as const,
  ownedCollectible: (coleccionableId: string, userId: string) =>
    ["coleccionable", coleccionableId, "obtenido", userId] as const,
}

// Prefijo de todos los coleccionables: se invalida al ganar un premio.
export const collectibleQueryPrefix = ["coleccionable"] as const

// Prefijo de useProfile (modulo auth): se invalida para refrescar las monedas.
export const profileQueryPrefix = ["auth", "profile"] as const
