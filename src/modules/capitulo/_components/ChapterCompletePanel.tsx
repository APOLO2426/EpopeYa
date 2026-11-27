import { ListChecks, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScenePanel } from "./ScenePanel"

type ChapterCompletePanelProps = {
  onStartTrivia: () => void
  onExit: () => void
}

export function ChapterCompletePanel({
  onStartTrivia,
  onExit,
}: ChapterCompletePanelProps) {
  return (
    <ScenePanel>
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <Trophy className="size-7" aria-hidden="true" />
        </span>
        <h2 className="text-xl font-bold">¡Capítulo completado!</h2>
        <p className="text-sm text-muted-foreground">
          Demuestra lo que aprendiste en la trivia: gana monedas y una reliquia
          para tu colección.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <Button
          size="lg"
          className="h-12 w-full text-base"
          onClick={onStartTrivia}
        >
          <ListChecks />
          Responder la trivia
        </Button>
        <Button variant="ghost" className="h-11 w-full" onClick={onExit}>
          Más tarde
        </Button>
      </div>
    </ScenePanel>
  )
}
