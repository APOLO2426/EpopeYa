import { useMemo, useState } from "react"
import { useChapterByEra } from "./useChapterByEra"
import { useChapterProgress } from "./useChapterProgress"
import { useChapterScenes } from "./useChapterScenes"
import { usePreloadImages } from "./usePreloadImages"
import { useStartChapter } from "./useStartChapter"

type ChapterStatus = "loading" | "error" | "empty" | "intro" | "playing"

// Une capitulo, escenas y progreso para decidir que pantalla mostrar.
export function useChapterSession(eraId: string) {
  const chapter = useChapterByEra(eraId)
  const capitulo = chapter.data ?? undefined
  const scenes = useChapterScenes(capitulo?.id)
  const progress = useChapterProgress(capitulo?.id)
  const start = useStartChapter(capitulo?.id)
  const [isPlaying, setIsPlaying] = useState(false)

  const escenasById = useMemo(
    () => new Map((scenes.data ?? []).map((escena) => [escena.id, escena])),
    [scenes.data]
  )

  usePreloadImages(
    (scenes.data ?? []).flatMap((escena) =>
      escena.asset_url ? [escena.asset_url] : []
    )
  )

  const progreso = progress.data ?? null
  const escenaActual = progreso?.escena_actual_id
    ? escenasById.get(progreso.escena_actual_id)
    : undefined

  let status: ChapterStatus
  if (
    chapter.isPending ||
    (capitulo && (scenes.isPending || progress.isPending))
  ) {
    status = "loading"
  } else if (chapter.isError || scenes.isError || progress.isError) {
    status = "error"
  } else if (!capitulo) {
    status = "empty"
  } else if (isPlaying && escenaActual) {
    status = "playing"
  } else {
    status = "intro"
  }

  const startChapter = () =>
    start.startChapter(undefined, { onSuccess: () => setIsPlaying(true) })

  const retry = () => {
    void chapter.refetch()
    void scenes.refetch()
    void progress.refetch()
  }

  return {
    status,
    capitulo,
    progreso,
    escenaActual,
    startChapter,
    isStarting: start.isPending,
    startErrorMessage: start.errorMessage,
    retry,
  }
}
