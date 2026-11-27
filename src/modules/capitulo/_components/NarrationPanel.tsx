import { ChevronDown } from "lucide-react"
import { ScenePanel } from "./ScenePanel"
import { SpeakerBadge } from "./SpeakerBadge"

type NarrationPanelProps = {
  speaker: "narrador" | "mascota"
  text: string
  onAdvance: () => void
}

// Texto de narrador o mascota. Todo el panel es tocable para avanzar.
export function NarrationPanel({
  speaker,
  text,
  onAdvance,
}: NarrationPanelProps) {
  return (
    <ScenePanel>
      <button
        type="button"
        onClick={onAdvance}
        className="flex flex-col gap-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <SpeakerBadge speaker={speaker} />
        <p
          className={
            speaker === "mascota"
              ? "text-base leading-relaxed font-medium"
              : "text-base leading-relaxed"
          }
        >
          {speaker === "mascota" ? `“${text}”` : text}
        </p>
        <span className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
          Toca para continuar
          <ChevronDown
            className="size-4 animate-bounce motion-reduce:animate-none"
            aria-hidden="true"
          />
        </span>
      </button>
    </ScenePanel>
  )
}
