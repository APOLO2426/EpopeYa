export const chapterQueryKeys = {
  byEra: (eraId: string) => ["capitulo", "era", eraId] as const,
  scenes: (capituloId: string) => ["capitulo", capituloId, "escenas"] as const,
  progress: (capituloId: string, userId: string) =>
    ["capitulo", capituloId, "progreso", userId] as const,
}
