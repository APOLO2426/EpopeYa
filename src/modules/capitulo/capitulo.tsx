import { useState } from "react"
import { ArrowLeft, BookOpen, CloudOff } from "lucide-react"
import { AuthLoader } from "@/components/shared/AuthLoader"
import { EmptyState } from "@/components/shared/EmptyState"
import { Button } from "@/components/ui/button"
import { ChapterIntro } from "./_components/ChapterIntro"
import { ScenePlayer } from "./_components/ScenePlayer"
import { TriviaScreen } from "./_components/trivia/TriviaScreen"
import { useChapterSession } from "./hooks/useChapterSession"

type CapituloProps = {
  eraId: string
  eraNombre: string
  onExit: () => void
}

export function Capitulo({ eraId, eraNombre, onExit }: CapituloProps) {
  const session = useChapterSession(eraId)
  const [isTriviaOpen, setIsTriviaOpen] = useState(false)
  const openTrivia = () => setIsTriviaOpen(true)

  if (session.status === "loading") return <AuthLoader />

  // Solo se abre tras completar el capitulo (el servidor tambien lo exige).
  if (
    isTriviaOpen &&
    session.capitulo &&
    session.progreso?.estado === "completado"
  ) {
    return (
      <TriviaScreen
        capituloId={session.capitulo.id}
        capituloNombre={session.capitulo.nombre}
        onExit={onExit}
      />
    )
  }

  if (session.status === "error" || session.status === "empty") {
    const isError = session.status === "error"
    return (
      <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-4 p-4">
        <Button
          variant="ghost"
          className="h-11 self-start px-2"
          onClick={onExit}
        >
          <ArrowLeft />
          Volver a las eras
        </Button>
        <EmptyState
          icon={isError ? CloudOff : BookOpen}
          title={isError ? "No pudimos cargar el capítulo" : eraNombre}
          description={
            isError
              ? "Revisa tu conexión e inténtalo de nuevo."
              : "Estamos preparando el primer capítulo. Vuelve pronto."
          }
          action={
            isError ? (
              <Button
                variant="outline"
                className="h-11"
                onClick={session.retry}
              >
                Reintentar
              </Button>
            ) : undefined
          }
        />
      </main>
    )
  }

  if (
    session.status === "playing" &&
    session.escenaActual &&
    session.capitulo
  ) {
    return (
      <ScenePlayer
        key={session.escenaActual.id}
        escena={session.escenaActual}
        capituloNombre={session.capitulo.nombre}
        onStartTrivia={openTrivia}
        onExit={onExit}
      />
    )
  }

  return (
    <ChapterIntro
      capitulo={session.capitulo!}
      eraNombre={eraNombre}
      estado={session.progreso?.estado ?? null}
      onStart={session.startChapter}
      onOpenTrivia={openTrivia}
      onExit={onExit}
      isPending={session.isStarting}
      errorMessage={session.startErrorMessage}
    />
  )
}
