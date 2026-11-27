import { ScrollText, Squirrel } from "lucide-react"
import { cn } from "@/lib/utils"

type Speaker = "narrador" | "mascota"

const speakers = {
  narrador: { label: "Narrador", icon: ScrollText },
  mascota: { label: "Chinchilla", icon: Squirrel },
} as const

export function SpeakerBadge({ speaker }: { speaker: Speaker }) {
  const { label, icon: Icon } = speakers[speaker]

  return (
    <span
      className={cn(
        "flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        speaker === "mascota"
          ? "bg-secondary text-secondary-foreground"
          : "bg-muted text-muted-foreground"
      )}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {label}
    </span>
  )
}
