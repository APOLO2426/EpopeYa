import { Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScenePanel } from "./ScenePanel"

export function ChapterCompletePanel({ onExit }: { onExit: () => void }) {
  return (
    <ScenePanel>
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <Trophy className="size-7" aria-hidden="true" />
        </span>
        <h2 className="text-xl font-bold">¡Capítulo completado!</h2>
        <p className="text-sm text-muted-foreground">
          Muy pronto podrás responder la trivia y ver la campana en 3D.
        </p>
      </div>
      <Button size="lg" className="h-12 w-full text-base" onClick={onExit}>
        Volver a las eras
      </Button>
    </ScenePanel>
  )
}
